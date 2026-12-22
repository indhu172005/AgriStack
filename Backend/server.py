import os
import json
import hashlib
import secrets
import hmac
import re
import base64

from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from db import get_db_connection
from google import genai


# =========================================
# LOAD ENVIRONMENT VARIABLES
# =========================================

def load_env():

    env_path = os.path.join(
        os.path.dirname(os.path.abspath(__file__)),
        ".env"
    )

    if not os.path.exists(env_path):
        return

    with open(env_path, "r", encoding="utf-8") as file:

        for line in file:

            line = line.strip()

            if not line or line.startswith("#") or "=" not in line:
                continue

            key, value = line.split("=", 1)

            os.environ.setdefault(
                key.strip(),
                value.strip().strip('"').strip("'")
            )


load_env()


# =========================================
# GEMINI AI CONFIGURATION
# =========================================

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

gemini_client = (
    genai.Client(api_key=GEMINI_API_KEY)
    if GEMINI_API_KEY else None
)

GEMINI_MODEL = "gemini-3.5-flash-lite"


# =========================================
# PASSWORD HASHING
# =========================================

def hash_password(password):

    salt = secrets.token_bytes(16)

    password_hash = hashlib.pbkdf2_hmac(
        "sha256",
        password.encode("utf-8"),
        salt,
        600000
    )

    return salt.hex() + ":" + password_hash.hex()


# =========================================
# PASSWORD VERIFICATION
# =========================================

def verify_password(password, stored_hash):

    try:

        salt_hex, original_hash = stored_hash.split(":")

        salt = bytes.fromhex(salt_hex)

        new_hash = hashlib.pbkdf2_hmac(
            "sha256",
            password.encode("utf-8"),
            salt,
            600000
        )

        return hmac.compare_digest(
            new_hash.hex(),
            original_hash
        )

    except (ValueError, TypeError):

        return False


# =========================================
# HTTP SERVER
# =========================================

class AgriStackHandler(BaseHTTPRequestHandler):

    # =====================================
    # JSON RESPONSE
    # =====================================

    def send_json(self, status, data):

        response = json.dumps(
            data,
            ensure_ascii=False
        ).encode("utf-8")

        self.send_response(status)

        self.send_header(
            "Content-Type",
            "application/json; charset=utf-8"
        )

        self.send_header(
            "Access-Control-Allow-Origin",
            "http://localhost:5173"
        )

        self.send_header(
            "Access-Control-Allow-Methods",
            "GET, POST, OPTIONS"
        )

        self.send_header(
            "Access-Control-Allow-Headers",
            "Content-Type"
        )

        self.send_header(
            "Content-Length",
            str(len(response))
        )

        self.end_headers()

        self.wfile.write(response)

    # =====================================
    # READ JSON REQUEST
    # =====================================

    def read_json(self, maximum_size=8 * 1024 * 1024):

        content_length = int(
            self.headers.get("Content-Length", 0)
        )

        if content_length <= 0 or content_length > maximum_size:
            raise ValueError("Invalid request size")

        body = self.rfile.read(content_length)

        return json.loads(body.decode("utf-8"))

    # =====================================
    # CORS
    # =====================================

    def do_OPTIONS(self):

        self.send_response(204)

        self.send_header(
            "Access-Control-Allow-Origin",
            "http://localhost:5173"
        )

        self.send_header(
            "Access-Control-Allow-Methods",
            "GET, POST, OPTIONS"
        )

        self.send_header(
            "Access-Control-Allow-Headers",
            "Content-Type"
        )

        self.end_headers()

    # =====================================
    # HOME API
    # =====================================

    def do_GET(self):

        path = self.path.split("?")[0].rstrip("/")

        if path == "":

            self.send_json(200, {
                "success": True,
                "message": "AgriStack Server Running",
                "gemini_configured": gemini_client is not None
            })

        else:

            self.send_json(404, {
                "success": False,
                "message": "Endpoint not found"
            })

    # =====================================
    # REGISTRATION
    # =====================================

    def handle_register(self):

        connection = None
        cursor = None

        try:

            data = self.read_json(10000)

            name = data.get("name", "").strip()
            email = data.get("email", "").strip().lower()

            mobile = data.get(
                "mobile",
                data.get("phone", "")
            ).strip()

            password = data.get("password", "")

            if not all([name, email, mobile, password]):

                self.send_json(400, {
                    "success": False,
                    "message": "All fields are required"
                })

                return

            if len(name) > 100 or len(email) > 150:

                self.send_json(400, {
                    "success": False,
                    "message": "Name or email is too long"
                })

                return

            if not re.fullmatch(
                r"[^@\s]+@[^@\s]+\.[^@\s]+",
                email
            ):

                self.send_json(400, {
                    "success": False,
                    "message": "Enter a valid email address"
                })

                return

            if not mobile.isdigit() or len(mobile) != 10:

                self.send_json(400, {
                    "success": False,
                    "message": "Enter a valid 10-digit mobile number"
                })

                return

            if len(password) < 8:

                self.send_json(400, {
                    "success": False,
                    "message": "Password must contain at least 8 characters"
                })

                return

            if len(password) > 128:

                self.send_json(400, {
                    "success": False,
                    "message": "Password is too long"
                })

                return

            connection = get_db_connection()

            if connection is None:

                self.send_json(500, {
                    "success": False,
                    "message": "Database connection failed"
                })

                return

            cursor = connection.cursor()

            cursor.execute(
                "SELECT id FROM users WHERE email = %s",
                (email,)
            )

            if cursor.fetchone():

                self.send_json(409, {
                    "success": False,
                    "message": "Email already registered"
                })

                return

            password_hash = hash_password(password)

            query = """
                INSERT INTO users
                (name, email, mobile, password_hash)
                VALUES (%s, %s, %s, %s)
            """

            cursor.execute(
                query,
                (name, email, mobile, password_hash)
            )

            connection.commit()

            user_id = cursor.lastrowid

            self.send_json(201, {
                "success": True,
                "message": "Registration successful",
                "user": {
                    "id": user_id,
                    "name": name,
                    "email": email,
                    "mobile": mobile
                }
            })

        except json.JSONDecodeError:

            self.send_json(400, {
                "success": False,
                "message": "Invalid JSON format"
            })

        except ValueError as error:

            self.send_json(400, {
                "success": False,
                "message": str(error)
            })

        except Exception as error:

            if connection:
                connection.rollback()

            print("Registration Error:", error)

            self.send_json(500, {
                "success": False,
                "message": "Registration failed. Please try again."
            })

        finally:

            if cursor:
                cursor.close()

            if connection and connection.is_connected():
                connection.close()

    # =====================================
    # LOGIN
    # =====================================

    def handle_login(self):

        connection = None
        cursor = None

        try:

            data = self.read_json(10000)

            email = data.get("email", "").strip().lower()
            password = data.get("password", "")

            if not email or not password:

                self.send_json(400, {
                    "success": False,
                    "message": "Email and password are required"
                })

                return

            connection = get_db_connection()

            if connection is None:

                self.send_json(500, {
                    "success": False,
                    "message": "Database connection failed"
                })

                return

            cursor = connection.cursor(dictionary=True)

            cursor.execute(
                """
                SELECT id, name, email, mobile, password_hash
                FROM users
                WHERE email = %s
                """,
                (email,)
            )

            user = cursor.fetchone()

            if not user or not verify_password(
                password,
                user["password_hash"]
            ):

                self.send_json(401, {
                    "success": False,
                    "message": "Invalid email or password"
                })

                return

            self.send_json(200, {
                "success": True,
                "message": "Login successful",
                "user": {
                    "id": user["id"],
                    "name": user["name"],
                    "email": user["email"],
                    "mobile": user["mobile"]
                }
            })

        except json.JSONDecodeError:

            self.send_json(400, {
                "success": False,
                "message": "Invalid JSON format"
            })

        except ValueError as error:

            self.send_json(400, {
                "success": False,
                "message": str(error)
            })

        except Exception as error:

            print("Login Error:", error)

            self.send_json(500, {
                "success": False,
                "message": "Login failed. Please try again."
            })

        finally:

            if cursor:
                cursor.close()

            if connection and connection.is_connected():
                connection.close()

    # =====================================
    # GEMINI AI ASSISTANT
    # =====================================

    def handle_chat(self):

        try:

            if gemini_client is None:

                self.send_json(500, {
                    "success": False,
                    "message": "Gemini API key is not configured"
                })

                return

            data = self.read_json(50000)

            message = data.get("message", "")

            if not isinstance(message, str):
                message = ""

            message = message.strip()

            if not message:

                self.send_json(400, {
                    "success": False,
                    "message": "Please enter your question"
                })

                return

            if len(message) > 10000:

                self.send_json(400, {
                    "success": False,
                    "message": "Your question is too long"
                })

                return

            system_instruction = """
            You are AgriStack AI, an intelligent agriculture assistant.

            Your main purpose is to help farmers with reliable,
            practical and understandable agricultural information.

            YOUR KNOWLEDGE AREAS:

            1. Crop cultivation and crop management.
            2. Soil health and soil fertility.
            3. Fertilizers and irrigation.
            4. Crop pests and diseases.
            5. Weather-related farming guidance.
            6. Seed selection and harvesting.
            7. Agricultural government schemes.
            8. Market awareness and agricultural prices.
            9. Sericulture and mulberry cultivation.
            10. Mulberry silkworm rearing and silk production.

            RESPONSE INSTRUCTIONS:

            - Support Tamil and English.
            - Reply in the same language used by the farmer.
            - Use simple language.
            - Give practical step-by-step guidance.
            - Use headings and bullet points where appropriate.
            - Explain technical agricultural terms simply.
            - Never invent government scheme details or subsidy amounts.
            - Clearly mention uncertainty when information is limited.
            - For serious crop disease problems, recommend local
              agricultural experts for physical inspection.
            - Stay focused on agriculture and farming questions.
            """

            interaction = gemini_client.interactions.create(
                model=GEMINI_MODEL,
                input=message,
                system_instruction=system_instruction,
                store=False
            )

            answer = interaction.output_text

            if not answer:

                self.send_json(502, {
                    "success": False,
                    "message": "Gemini returned an empty response"
                })

                return

            self.send_json(200, {
                "success": True,
                "answer": answer
            })

        except json.JSONDecodeError:

            self.send_json(400, {
                "success": False,
                "message": "Invalid JSON format"
            })

        except ValueError as error:

            self.send_json(400, {
                "success": False,
                "message": str(error)
            })

        except Exception as error:

            print("Gemini Chat Error:", repr(error))

            self.send_json(500, {
                "success": False,
                "message": "Unable to generate an AI response. Please try again."
            })

    # =====================================
    # GEMINI CROP DISEASE IDENTIFICATION
    # =====================================

    def handle_crop_disease(self):

        try:

            if gemini_client is None:

                self.send_json(500, {
                    "success": False,
                    "message": "Gemini API key is not configured"
                })

                return

            # Read image request

            data = self.read_json(8 * 1024 * 1024)

            if not isinstance(data, dict):

                self.send_json(400, {
                    "success": False,
                    "message": "Invalid request data"
                })

                return

            image_base64 = data.get("image", "")
            mime_type = data.get("mime_type", "")

            # Validate image

            if not isinstance(image_base64, str) or not image_base64:

                self.send_json(400, {
                    "success": False,
                    "message": "Please upload a crop image"
                })

                return

            allowed_types = [
                "image/jpeg",
                "image/png",
                "image/webp"
            ]

            if mime_type not in allowed_types:

                self.send_json(400, {
                    "success": False,
                    "message": "Only JPG, PNG and WEBP images are supported"
                })

                return

            # Decode Base64

            try:

                image_bytes = base64.b64decode(
                    image_base64,
                    validate=True
                )

            except Exception:

                self.send_json(400, {
                    "success": False,
                    "message": "Invalid image data"
                })

                return

            if not image_bytes:

                self.send_json(400, {
                    "success": False,
                    "message": "Uploaded image is empty"
                })

                return

            if len(image_bytes) > 5 * 1024 * 1024:

                self.send_json(400, {
                    "success": False,
                    "message": "Image size should not exceed 5 MB"
                })

                return

            # Verify actual image format

            image_signatures = {
                "image/jpeg": image_bytes.startswith(b"\xff\xd8\xff"),
                "image/png": image_bytes.startswith(b"\x89PNG\r\n\x1a\n"),
                "image/webp": (
                    len(image_bytes) >= 12
                    and image_bytes.startswith(b"RIFF")
                    and image_bytes[8:12] == b"WEBP"
                )
            }

            if not image_signatures.get(mime_type, False):

                self.send_json(400, {
                    "success": False,
                    "message": "Image content does not match its file format"
                })

                return

            # =================================
            # GEMINI IMAGE ANALYSIS PROMPT
            # =================================

            prompt = """
            You are AgriStack AI, an agricultural crop disease
            identification assistant.

            Your task is to carefully examine the uploaded crop image.

            IDENTIFICATION TASKS:

            1. Crop Name:
               Identify the crop or plant visible in the image.

            2. Possible Disease:
               Identify the possible disease based on visible symptoms.

            3. Confidence:
               Give a qualitative assessment:
               High, Moderate, Low or Unable to assess.

               Do not invent numerical confidence percentages.

            4. Symptoms:
               Describe the visible symptoms in simple language.

            5. Treatment:
               Suggest practical and responsible disease-management
               methods.

            6. Prevention:
               Explain how the farmer can prevent further damage.

            IMPORTANT RULES:

            - Analyze the actual uploaded image.
            - Do not assume that every damaged leaf has a disease.
            - Consider pest damage, nutrient deficiencies and
              environmental stress as alternative explanations.
            - If the image does not show a plant or crop,
              clearly state that it is not a crop image.
            - If the image is blurry or unclear, request a clearer image.
            - Never invent disease identification.
            - Never invent pesticide dosages or chemical recommendations.
            - Mention when laboratory testing or expert inspection
              is required.
            - Recommend consulting an agricultural expert before
              applying pesticides or other chemical treatments.
            - Support Tamil and English.
            - Use simple language that farmers can understand.

            Return ONLY valid JSON in this exact format:

            {
                "crop": "Crop name or Unknown",
                "disease": "Possible disease or Unable to identify",
                "confidence": "High, Moderate, Low or Unable to assess",
                "symptoms": "Visible symptoms",
                "treatment": "Suggested management",
                "prevention": "Prevention methods"
            }
            """

            # =================================
            # SEND IMAGE TO GEMINI
            # =================================

            interaction = gemini_client.interactions.create(

                model=GEMINI_MODEL,

                input=[
                    {
                        "type": "image",
                        "data": image_base64,
                        "mime_type": mime_type
                    },
                    {
                        "type": "text",
                        "text": prompt
                    }
                ],

                store=False

            )

            answer = interaction.output_text

            if not answer:

                self.send_json(502, {
                    "success": False,
                    "message": "Gemini returned an empty response"
                })

                return

            # =================================
            # CLEAN GEMINI RESPONSE
            # =================================

            answer = answer.strip()

            if answer.startswith("```"):

                answer = re.sub(
                    r"^```(?:json)?\s*",
                    "",
                    answer,
                    flags=re.IGNORECASE
                )

                answer = re.sub(
                    r"\s*```$",
                    "",
                    answer
                )

            # Extract JSON object if extra text exists

            start = answer.find("{")
            end = answer.rfind("}")

            if start == -1 or end == -1 or end < start:

                raise ValueError(
                    "Gemini did not return a valid analysis format"
                )

            answer = answer[start:end + 1]

            result = json.loads(answer)

            if not isinstance(result, dict):

                raise ValueError("Invalid AI analysis response")

            required_fields = [
                "crop",
                "disease",
                "confidence",
                "symptoms",
                "treatment",
                "prevention"
            ]

            final_result = {}

            for field in required_fields:

                value = result.get(field, "Unable to determine")

                if not isinstance(value, str):
                    value = str(value)

                final_result[field] = value

            # =================================
            # SEND ANALYSIS RESULT
            # =================================

            self.send_json(200, {

                "success": True,

                "message": "Crop image analyzed successfully",

                "result": final_result

            })

        except json.JSONDecodeError:

            print("Crop Disease Error: Invalid AI JSON response")

            self.send_json(502, {
                "success": False,
                "message": "Unable to process the AI analysis. Please try again."
            })

        except ValueError as error:

            print("Crop Disease Error:", error)

            self.send_json(400, {
                "success": False,
                "message": str(error)
            })

        except Exception as error:

            print("Crop Disease Analysis Error:", repr(error))

            self.send_json(500, {
                "success": False,
                "message": "Unable to analyze the crop image. Please try again."
            })

    # =====================================
    # POST ROUTING
    # =====================================

    def do_POST(self):

        path = self.path.split("?")[0].rstrip("/")

        print("Requested API:", path)

        if path == "/api/auth/register":

            self.handle_register()

        elif path == "/api/auth/login":

            self.handle_login()

        elif path == "/api/chat":

            self.handle_chat()

        elif path == "/api/crop-disease":

            self.handle_crop_disease()

        else:

            self.send_json(404, {
                "success": False,
                "message": "Endpoint not found"
            })


# =========================================
# START SERVER
# =========================================

if __name__ == "__main__":

    PORT = 8000

    server = ThreadingHTTPServer(
        ("localhost", PORT),
        AgriStackHandler
    )

    print("===================================")
    print("       AGRISTACK SERVER")
    print("===================================")

    print(f"Server running at http://localhost:{PORT}")

    print("Registration: /api/auth/register")
    print("Login:        /api/auth/login")
    print("Gemini Chat:  /api/chat")
    print("Crop Disease: /api/crop-disease")

    print(
        "Gemini Status:",
        "Configured" if gemini_client else "API key missing"
    )

    print("===================================")

    try:

        server.serve_forever()

    except KeyboardInterrupt:

        print("\nAgriStack Server Stopped")

    finally:

        server.server_close()