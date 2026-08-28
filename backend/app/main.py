from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from app.config import settings
from app.database.database import Base, engine
from app.routes import detection, health, history


# ---------------------------------------------------------
# Create required directories before mounting StaticFiles
# ---------------------------------------------------------
Path(settings.UPLOAD_DIR).mkdir(parents=True, exist_ok=True)

if hasattr(settings, "RESULTS_DIR"):
    Path(settings.RESULTS_DIR).mkdir(parents=True, exist_ok=True)


# ---------------------------------------------------------
# Create database tables
# ---------------------------------------------------------
Base.metadata.create_all(bind=engine)


# ---------------------------------------------------------
# Create FastAPI application
# ---------------------------------------------------------
app = FastAPI(
    title=settings.PROJECT_NAME,
    description="AI-Based Targeted Stain Detection and Spray Simulation System",
    version="1.0.0",
)


# ---------------------------------------------------------
# CORS Configuration
# ---------------------------------------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ---------------------------------------------------------
# Static files
# ---------------------------------------------------------
app.mount(
    "/uploads",
    StaticFiles(directory=settings.UPLOAD_DIR),
    name="uploads",
)


# ---------------------------------------------------------
# API Routers
# ---------------------------------------------------------
app.include_router(detection.router)
app.include_router(history.router)
app.include_router(health.router)


# ---------------------------------------------------------
# Root endpoint
# ---------------------------------------------------------
@app.get("/")
def read_root():
    return {
        "project": settings.PROJECT_NAME,
        "status": "Ready",
    }