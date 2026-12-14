from pathlib import Path
import joblib
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

BASE_DIR = Path(__file__).resolve().parent
MODEL_PATH = BASE_DIR / "AeroGuard_final_model.joblib"

if not MODEL_PATH.exists():
    raise FileNotFoundError(
        f"Model file not found: {MODEL_PATH}. Keep AeroGuard_final_model.joblib beside main.py."
    )

artifact = joblib.load(MODEL_PATH)
model = artifact["model"]
vectorizer = artifact["vectorizer"]
label_encoder = artifact["label_encoder"]

app = FastAPI(
    title="AeroGuard API",
    description="AI-powered aviation incident primary-problem classification API.",
    version="1.0.0",
)

# For local development. Restrict this to your frontend's origin before production.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

class PredictionRequest(BaseModel):
    narrative: str = Field(
        ...,
        min_length=10,
        description="Aviation incident narrative to classify.",
        examples=["The aircraft experienced a loss of communication with air traffic control during approach."]
    )

class PredictionResponse(BaseModel):
    predicted_category: str
    model: str

@app.get("/")
def root():
    return {"message": "AeroGuard API is running", "docs": "/docs"}

@app.get("/health")
def health():
    return {
        "status": "healthy",
        "model_loaded": True,
        "model_name": artifact.get("model_name", "Unknown"),
        "number_of_classes": len(artifact.get("classes", [])),
    }

@app.post("/predict", response_model=PredictionResponse)
def predict(request: PredictionRequest):
    narrative = request.narrative.strip()
    if not narrative:
        raise HTTPException(status_code=400, detail="Narrative cannot be empty.")

    try:
        features = vectorizer.transform([narrative])
        predicted_encoded = model.predict(features)
        predicted_category = label_encoder.inverse_transform(predicted_encoded)[0]
        return {
            "predicted_category": str(predicted_category),
            "model": str(artifact.get("model_name", "Logistic Regression")),
        }
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Prediction failed: {str(exc)}")
