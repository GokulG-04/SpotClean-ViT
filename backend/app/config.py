import os
from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    PROJECT_NAME: str = "Smart Stain Detection System"
    MOCK_MODE: bool = True
    YOLO_MODEL_PATH: str = "models/stain_yolo.pt"
    CONFIDENCE_THRESHOLD: float = 0.5

    SIZE_SMALL_MAX: int = 5000
    SIZE_MEDIUM_MAX: int = 15000

    UPLOAD_DIR: str = "uploads"
    RESULT_DIR: str = "results"
    DATABASE_URL: str = "sqlite:///./stain_detection.db"

    class Config:
        env_file = ".env"


settings = Settings()

os.makedirs(settings.UPLOAD_DIR, exist_ok=True)
os.makedirs(settings.RESULT_DIR, exist_ok=True)
os.makedirs(os.path.dirname(settings.YOLO_MODEL_PATH), exist_ok=True)
