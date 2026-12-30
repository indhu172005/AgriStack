
import os
import json
import hashlib
import secrets
import hmac
import re
import base64
import traceback

from pathlib import Path

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from google import genai
from google.genai import types

from db import get_db_connection


# =========================================
# ENVIRONMENT VARIABLES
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
# GEMINI CONFIGURATION
# =========================================

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

GEMINI_MODEL = os.getenv(
    "GEMINI_MODEL",
    "gemini-2.5-flash"
)

gemini_client = None

if GEMINI_API_KEY:
    try:
        gemini_client = genai.Client(
            api_key=GEMINI_API_KEY
        )

        print("Gemini client initialized.", flush=True)

    except Exception:
        print("Gemini client initialization failed.", flush=True)
        traceback.print_exc()


# =========================================
# FASTAPI APPLICATION
# =========================================

app = FastAPI(
    title="AgriStack API",
    description="AI-Powered Smart Agriculture Platform",
    version="1.1.0"
)


# =========================================
# CORS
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

    except (ValueError, TypeError, AttributeError):

        return False


# =========================================
# JSON REQUEST HELPER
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
# GEMINI ERROR HANDLING
# =========================================

def get_gemini_error_status(error):

    # Check common status attributes exposed by SDK errors.
    for attribute in ("status_code", "code"):

        value = getattr(error, attribute, None)

        if isinstance(value, int) and 400 <= value <= 599:
            return value

    # Some SDK errors expose the HTTP response separately.
    response = getattr(error, "response", None)

    if response is not None:

        value = getattr(response, "status_code", None)

        if isinstance(value, int) and 400 <= value <= 599:
            return value

    return 502


def gemini_error_response(error, feature_name):

    status_code = get_gemini_error_status(error)

    print(
        f"{feature_name} Gemini error. "
        f"HTTP status: {status_code}",
        flush=True
    )

    traceback.print_exc()

    if status_code == 503:

        message = (
            "Gemini AI is temporarily busy. "
            "Please wait a moment and try again."
        )

    elif status_code == 429:

        message = (
            "Gemini request limit reached. "
            "Please wait before trying again."
        )

    elif status_code == 504:

        message = (
            "Gemini took too long to respond. "
            "Please try again."
        )

    elif status_code == 401 or status_code == 403:

        message = (
            "Gemini authentication failed. "
            "Please check the backend API configuration."
        )

    elif status_code == 400:

        message = (
            "Gemini could not process this request. "
            "Please check your input and try again."
        )

    else:

        status_code = 502

        message = (
            "The AI service is temporarily unavailable. "
            "Please try again later."
        )

    return JSONResponse(
        status_code=status_code,
        content={
            "success": False,
            "message": message,
            "error_type": "gemini_service_error"
        }
    )


# =========================================
# GEMINI RESPONSE HELPER
# =========================================

def generate_ai_response(prompt, system_instruction):

    if gemini_client is None:
        raise RuntimeError(
            "Gemini API key is not configured"
        )

    response = gemini_client.models.generate_content(
        model=GEMINI_MODEL,
        contents=prompt,
        config=types.GenerateContentConfig(
            system_instruction=system_instruction,
            temperature=0.7,
            max_output_tokens=2048
        )
    )

    answer = response.text

    if not answer or not answer.strip():
        raise RuntimeError(
            "Gemini returned an empty response"
        )

    return answer.strip()


# =========================================
# HOME
# =========================================

@app.get("/")
def home():

    return {
        "success": True,
        "message": "AgriStack Server Running",
        "gemini_configured": gemini_client is not None,
        "model": GEMINI_MODEL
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
# REGISTER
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

        return JSONResponse(
            status_code=201,
            content={
                "success": True,
                "message": "Registration successful",
                "user": {
                    "id": cursor.lastrowid,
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

    except Exception:

        if connection:
            connection.rollback()

        print("Registration Error:", flush=True)
        traceback.print_exc()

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
# LOGIN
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

    except Exception:

        print("Login Error:", flush=True)
        traceback.print_exc()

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
# AGRISTACK AI CHAT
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

Your purpose is to help farmers with practical and reliable
agricultural information.

Your knowledge areas include:

1. Crop cultivation and management.
2. Soil health and fertility.
3. Fertilizers and irrigation.
4. Crop pests and diseases.
5. Weather-related farming guidance.
6. Seed selection and harvesting.
7. Government agriculture schemes.
8. Agricultural market awareness.
9. Sericulture and mulberry cultivation.
10. Silkworm rearing and silk production.

Response instructions:

- Support both Tamil and English.
- Reply in the same language as the farmer.
- Use simple, understandable language.
- Give practical step-by-step guidance.
- Use headings and bullet points when useful.
- Never invent government scheme details or subsidy amounts.
- Explain uncertainty when information is limited.
- Recommend local agricultural experts for serious crop problems.
- Stay focused on agriculture and farming.
"""

        answer = generate_ai_response(
            message,
            system_instruction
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

        return gemini_error_response(
            error,
            "GEMINI CHAT"
        )


# =========================================
# CROP DISEASE IDENTIFICATION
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

        data = await read_json(
            request,
            8 * 1024 * 1024
        )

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
Analyze the uploaded crop image as an agricultural expert.

Identify:

1. Crop name.
2. Possible disease or pest damage.
3. Confidence level: High, Moderate, Low or Unable to assess.
4. Visible symptoms.
5. Suggested treatment and management.
6. Prevention methods.

Important:

- Analyze the actual uploaded image.
- Consider nutrient deficiencies and environmental stress.
- Do not invent pesticide dosages.
- If the image is unclear, explain that.
- If no plant is visible, say so.
- Recommend local expert inspection when necessary.
- Reply in Tamil or English based on the user's language.

Return only valid JSON with these fields:
crop, disease, confidence, symptoms, treatment, prevention.
"""

        image_part = types.Part.from_bytes(
            data=image_bytes,
            mime_type=mime_type
        )

        response = gemini_client.models.generate_content(
            model=GEMINI_MODEL,
            contents=[
                image_part,
                prompt
            ],
            config=types.GenerateContentConfig(
                temperature=0.3,
                max_output_tokens=2048,
                response_mime_type="application/json"
            )
        )

        answer = response.text

        if not answer:
            raise RuntimeError(
                "Gemini returned an empty image analysis"
            )

        result = json.loads(answer)

        if not isinstance(result, dict):
            raise ValueError(
                "Invalid AI analysis response"
            )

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

            value = result.get(
                field,
                "Unable to determine"
            )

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

        return gemini_error_response(
            error,
            "CROP DISEASE"
        )

