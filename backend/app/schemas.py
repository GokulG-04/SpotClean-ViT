from datetime import datetime
from typing import List, Optional

from pydantic import BaseModel


class BoundingBox(BaseModel):
    x1: float
    y1: float
    x2: float
    y2: float


class CenterCoordinate(BaseModel):
    x: float
    y: float


class DetectionResult(BaseModel):
    id: Optional[int] = None
    class_name: str
    confidence: float
    bbox: BoundingBox
    center: CenterCoordinate
    width: float
    height: float
    area: float
    size_category: str
    treatment: str
    spray_duration: float


class DetectionResponse(BaseModel):
    detected: bool
    count: int
    image_width: int
    image_height: int
    image_url: str
    annotated_image_url: Optional[str] = None
    detections: List[DetectionResult]


class HistoryItem(BaseModel):
    id: int
    timestamp: datetime
    image_name: str
    stain_class: str
    confidence: float
    center_x: float
    center_y: float
    area: float
    size_category: str
    treatment: str
    spray_duration: float

    class Config:
        from_attributes = True
