from fastapi import APIRouter

from app.config import settings
from app.routes.detection import detector

router = APIRouter(tags=["Health"])


@router.get("/health")
def health_check():
    return {
        "status": "online",
        "mock_mode": settings.MOCK_MODE,
        "inference_mode": detector.mode,
        "model_loaded": detector.model is not None,
        "model_path": settings.YOLO_MODEL_PATH,
    }
