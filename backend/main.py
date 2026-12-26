"""Am I Cooked? - backend

Receives four numbers from the website, passes them to the trained
model (model.pkl) and sends the predicted score back.
The model is only LOADED here. It is never trained or changed.
"""

import logging
import os
from pathlib import Path

import joblib
import pandas as pd
from fastapi import FastAPI, HTTPException
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel, ConfigDict, Field

logger = logging.getLogger("uvicorn.error")

# ---------- 1. Settings (can be overridden with environment variables) ----------
MODEL_PATH = Path(os.getenv("MODEL_PATH", Path(__file__).parent / "model.pkl"))
ALLOWED_ORIGINS = [
    origin.strip()
    for origin in os.getenv(
        "ALLOWED_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173"
    ).split(",")
    if origin.strip()
]

# The exact column names and order the model was trained with.
FEATURES = ["study_hours", "attendance_percent", "previous_score", "sleep_hours"]


# ---------- 2. Load the trained model once, when the server starts ----------
def load_model():
    try:
        loaded = joblib.load(MODEL_PATH)
        if list(loaded.feature_names_in_) != FEATURES:
            raise ValueError("model.pkl was trained with different columns")
        return loaded
    except Exception:
        # Full details go to the terminal, never to the website visitor.
        logger.exception("Could not load the model")
        return None


model = load_model()


# ---------- 3. Create the app and allow our React site to talk to it ----------
app = FastAPI(title="Am I Cooked? API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)


# ---------- 4. Describe what a valid request looks like ----------
class StudentInput(BaseModel):
    # strict: "6" (text) is rejected instead of being quietly turned into 6
    model_config = ConfigDict(strict=True, extra="forbid")

    # No default values, so all four are required.
    study_hours: float = Field(ge=0, le=24, allow_inf_nan=False)
    attendance_percent: float = Field(ge=0, le=100, allow_inf_nan=False)
    previous_score: float = Field(ge=0, le=100, allow_inf_nan=False)
    sleep_hours: float = Field(ge=0, le=24, allow_inf_nan=False)


class Prediction(BaseModel):
    predicted_score: float


@app.exception_handler(RequestValidationError)
async def invalid_input(request, exc):
    """Turn technical validation errors into one short, readable message."""
    fields = {str(part) for error in exc.errors() for part in error["loc"]}
    return JSONResponse(
        status_code=422,
        content={
            "detail": "Please send all four values as numbers within their allowed range.",
            "fields": [name for name in FEATURES if name in fields],
        },
    )


# ---------- 5. Endpoints ----------
@app.get("/health")
def health():
    """Is the server running, and is the model ready?"""
    if model is None:
        return JSONResponse(
            status_code=503, content={"status": "error", "model_loaded": False}
        )
    return {"status": "ok", "model_loaded": True}


@app.post("/predict", response_model=Prediction)
def predict(student: StudentInput):
    """Return the model's real prediction for one student."""
    if model is None:
        raise HTTPException(503, "The prediction service is unavailable right now.")
    try:
        row = pd.DataFrame([student.model_dump()], columns=FEATURES)
        score = float(model.predict(row)[0])
    except Exception:
        logger.exception("Prediction failed")
        raise HTTPException(500, "Something went wrong while predicting.") from None
    return {"predicted_score": score}
