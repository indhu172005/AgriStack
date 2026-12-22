
import os
import json
import hashlib
import secrets
import hmac
import re
import base64

from pathlib import Path
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from db import get_db_connection
from google import genai


# =========================================
# LOAD ENVIRONMENT VARIABLES
# =========================================

def load_env():

    env_path = Path(__file__).parent / ".env"

    if not env_path.exists():
        return

    for line in env_path.read_text(encoding="utf-8").splitlines():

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
# FASTAPI APPLICATION
# =========================================

app = FastAPI(
    title="AgriStack API",
    description="AI-Powered Smart Agriculture Platform",
    version="1.0.0"
)


# =========================================
# CORS CONFIGURATION
# =========================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "https://agristack-9jxa.netlify.app"
    ],
    allow_credentials=True,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type", "Authorization"]
)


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
# REQUEST JSON HELPER
# =========================================

async def read_json(request, maximum_size=8 * 1024 * 1024):

    body = await request.body()

    if not body or len(body) > maximum_size:
        raise ValueError("Invalid request size")

    try:
        data = json.loads(body.decode("utf-8"))

    except (json.JSONDecodeError, UnicodeDecodeError):
        raise ValueError("Invalid JSON format")

    if not isinstance(data, dict):
        raise ValueError("Invalid request data")

    return data


# =========================================
# HOME API
# =========================================

@app.get("/")
def home():

    return {
        "success": True,
        "message": "AgriStack Server Running",
        "gemini_configured": gemini_client is not None
    }


# =========================================
# HEALTH CHECK
# =========================================

@app.get("/health")
def health():

    return {
        "success": True,
        "message": "AgriStack API is healthy"
    }


# =========================================
# USER REGISTRATION
# =========================================

@app.post("/api/auth/register")
async def register(request: Request):

    connection = None
    cursor = None

    try:

        data = await read_json(request, 10000)

        name = data.get("name", "")
        email = data.get("email", "")

        mobile = data.get(
            "mobile",
            data.get("phone", "")
        )

        password = data.get("password", "")

        if not all(
            isinstance(value, str)
            for value in [name, email, mobile, password]
        ):

            return JSONResponse(
                status_code=400,
                content={
                    "success": False,
                    "message": "Invalid registration details"
                }
            )

        name = name.strip()
        email = email.strip().lower()
        mobile = mobile.strip()

        if not all([name, email, mobile, password]):

            return JSONResponse(
                status_code=400,
                content={
                    "success": False,
                    "message": "All fields are required"
                }
            )

        if len(name) > 100 or len(email) > 150:

            return JSONResponse(
                status_code=400,
                content={
                    "success": False,
                    "message": "Name or email is too long"
                }
            )

        if not re.fullmatch(
            r"[^@\s]+@[^@\s]+\.[^@\s]+",
            email
        ):

            return JSONResponse(
                status_code=400,
                content={
                    "success": False,
                    "message": "Enter a valid email address"
                }
            )

        if not mobile.isdigit() or len(mobile) != 10:

            return JSONResponse(
                status_code=400,
                content={
                    "success": False,
                    "message": "Enter a valid 10-digit mobile number"
                }
            )

        if len(password) < 8 or len(password) > 128:

            return JSONResponse(
                status_code=400,
                content={
                    "success": False,
                    "message": "Password must contain 8 to 128 characters"
                }
            )

        connection = get_db_connection()

        if connection is None:

            return JSONResponse(
                status_code=500,
                content={
                    "success": False,
                    "message": "Database connection failed"
                }
            )

        cursor = connection.cursor()

        cursor.execute(
            "SELECT id FROM users WHERE email = %s",
            (email,)
        )

        if cursor.fetchone():

            return JSONResponse(
                status_code=409,
                content={
                    "success": False,
                    "message": "Email already registered"
                }
            )

        password_hash = hash_password(password)

        cursor.execute(
            """
            INSERT INTO users
            (name, email, mobile, password_hash)
            VALUES (%s, %s, %s, %s)
            """,
            (name, email, mobile, password_hash)
        )

        connection.commit()

        user_id = cursor.lastrowid

        return JSONResponse(
            status_code=201,
            content={
                "success": True,
                "message": "Registration successful",
                "user": {
                    "id": user_id,
                    "name": name,
                    "email": email,
                    "mobile": mobile
                }
            }
        )

    except ValueError as error:

        return JSONResponse(
            status_code=400,
            content={
                "success": False,
                "message": str(error)
            }
        )

    except Exception as error:

        if connection:
            connection.rollback()

        print("Registration Error:", repr(error))

        return JSONResponse(
            status_code=500,
            content={
                "success": False,
                "message": "Registration failed. Please try again."
            }
        )

    finally:

        if cursor:
            cursor.close()

        if connection:
            connection.close()


# =========================================
# USER LOGIN
# =========================================

@app.post("/api/auth/login")
async def login(request: Request):

    connection = None
    cursor = None

    try:

        data = await read_json(request, 10000)

        email = data.get("email", "")
        password = data.get("password", "")

        if not isinstance(email, str) or not isinstance(password, str):

            return JSONResponse(
                status_code=400,
                content={
                    "success": False,
                    "message": "Invalid login details"
                }
            )

        email = email.strip().lower()

        if not email or not password:

            return JSONResponse(
                status_code=400,
                content={
                    "success": False,
                    "message": "Email and password are required"
                }
            )

        connection = get_db_connection()

        if connection is None:

            return JSONResponse(
                status_code=500,
                content={
                    "success": False,
                    "message": "Database connection failed"
                }
            )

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

            return JSONResponse(
                status_code=401,
                content={
                    "success": False,
                    "message": "Invalid email or password"
                }
            )

        return {
            "success": True,
            "message": "Login successful",
            "user": {
                "id": user["id"],
                "name": user["name"],
                "email": user["email"],
                "mobile": user["mobile"]
            }
        }

    except ValueError as error:

        return JSONResponse(
            status_code=400,
            content={
                "success": False,
                "message": str(error)
            }
        )

    except Exception as error:

        print("Login Error:", repr(error))

        return JSONResponse(
            status_code=500,
            content={
                "success": False,
                "message": "Login failed. Please try again."
            }
        )

    finally:

        if cursor:
            cursor.close()

        if connection:
            connection.close()


# =========================================
# GEMINI AI ASSISTANT
# =========================================

@app.post("/api/chat")
async def chat(request: Request):

    try:

        if gemini_client is None:

            return JSONResponse(
                status_code=500,
                content={
                    "success": False,
                    "message": "Gemini API key is not configured"
                }
            )

        data = await read_json(request, 50000)

        message = data.get("message", "")

        if not isinstance(message, str):

            return JSONResponse(
                status_code=400,
                content={
                    "success": False,
                    "message": "Invalid question"
                }
            )

        message = message.strip()

        if not message:

            return JSONResponse(
                status_code=400,
                content={
                    "success": False,
                    "message": "Please enter your question"
                }
            )

        if len(message) > 10000:

            return JSONResponse(
                status_code=400,
                content={
                    "success": False,
                    "message": "Your question is too long"
                }
            )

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

            return JSONResponse(
                status_code=502,
                content={
                    "success": False,
                    "message": "Gemini returned an empty response"
                }
            )

        return {
            "success": True,
            "answer": answer
        }

    except ValueError as error:

        return JSONResponse(
            status_code=400,
            content={
                "success": False,
                "message": str(error)
            }
        )

    except Exception as error:

        print("Gemini Chat Error:", repr(error))

        return JSONResponse(
            status_code=500,
            content={
                "success": False,
                "message": "Unable to generate an AI response. Please try again."
            }
        )


# =========================================
# GEMINI CROP DISEASE IDENTIFICATION
# =========================================

@app.post("/api/crop-disease")
async def crop_disease(request: Request):

    try:

        if gemini_client is None:

            return JSONResponse(
                status_code=500,
                content={
                    "success": False,
                    "message": "Gemini API key is not configured"
                }
            )

        data = await read_json(request, 8 * 1024 * 1024)

        image_base64 = data.get("image", "")
        mime_type = data.get("mime_type", "")

        if not isinstance(image_base64, str) or not image_base64:

            return JSONResponse(
                status_code=400,
                content={
                    "success": False,
                    "message": "Please upload a crop image"
                }
            )

        allowed_types = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ]

        if mime_type not in allowed_types:

            return JSONResponse(
                status_code=400,
                content={
                    "success": False,
                    "message": "Only JPG, PNG and WEBP images are supported"
                }
            )

        try:

            image_bytes = base64.b64decode(
                image_base64,
                validate=True
            )

        except Exception:

            return JSONResponse(
                status_code=400,
                content={
                    "success": False,
                    "message": "Invalid image data"
                }
            )

        if not image_bytes:

            return JSONResponse(
                status_code=400,
                content={
                    "success": False,
                    "message": "Uploaded image is empty"
                }
            )

        if len(image_bytes) > 5 * 1024 * 1024:

            return JSONResponse(
                status_code=400,
                content={
                    "success": False,
                    "message": "Image size should not exceed 5 MB"
                }
            )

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

            return JSONResponse(
                status_code=400,
                content={
                    "success": False,
                    "message": "Image content does not match its file format"
                }
            )

        prompt = """
        You are AgriStack AI, an agricultural crop disease
        identification assistant.

        Carefully examine the uploaded crop image.

        IDENTIFICATION TASKS:

        1. Crop Name:
           Identify the crop or plant visible in the image.

        2. Possible Disease:
           Identify the possible disease based on visible symptoms.

        3. Confidence:
           Give a qualitative assessment:
           High, Moderate, Low or Unable to assess.

        4. Symptoms:
           Describe the visible symptoms in simple language.

        5. Treatment:
           Suggest practical and responsible disease-management methods.

        6. Prevention:
           Explain how the farmer can prevent further damage.

        IMPORTANT RULES:

        - Analyze the actual uploaded image.
        - Do not assume every damaged leaf has a disease.
        - Consider pest damage, nutrient deficiencies and
          environmental stress as alternatives.
        - If the image does not show a plant, say so.
        - If the image is unclear, request a clearer image.
        - Never invent pesticide dosages.
        - Recommend expert inspection when required.
        - Support Tamil and English.

        Return ONLY valid JSON in this format:

        {
            "crop": "Crop name or Unknown",
            "disease": "Possible disease or Unable to identify",
            "confidence": "High, Moderate, Low or Unable to assess",
            "symptoms": "Visible symptoms",
            "treatment": "Suggested management",
            "prevention": "Prevention methods"
        }
        """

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

            return JSONResponse(
                status_code=502,
                content={
                    "success": False,
                    "message": "Gemini returned an empty response"
                }
            )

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

        start = answer.find("{")
        end = answer.rfind("}")

        if start == -1 or end == -1 or end < start:

            raise ValueError(
                "Gemini did not return a valid analysis format"
            )

        result = json.loads(answer[start:end + 1])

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

            final_result[field] = (
                value if isinstance(value, str) else str(value)
            )

        return {
            "success": True,
            "message": "Crop image analyzed successfully",
            "result": final_result
        }

    except ValueError as error:

        return JSONResponse(
            status_code=400,
            content={
                "success": False,
                "message": str(error)
            }
        )

    except Exception as error:

        print("Crop Disease Analysis Error:", repr(error))

        return JSONResponse(
            status_code=500,
            content={
                "success": False,
                "message": "Unable to analyze the crop image. Please try again."
            }
        )
