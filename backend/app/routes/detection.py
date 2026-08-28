import os
import uuid

from fastapi import APIRouter, Depends, File, HTTPException, UploadFile
from PIL import Image
from sqlalchemy.orm import Session

from app.config import settings
from app.database.database import get_db
from app.database.models import DetectionRecord
from app.schemas import DetectionResponse, DetectionResult
from app.services.detector import StainDetector

router = APIRouter(prefix="/api", tags=["Detection"])
detector = StainDetector()


@router.post("/detect", response_model=DetectionResponse)
async def detect_stain(file: UploadFile = File(...), db: Session = Depends(get_db)):
    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="Invalid file type. Upload an image.")

    file_id = str(uuid.uuid4())[:8]
    filename = f"{file_id}_{file.filename}"
    filepath = os.path.join(settings.UPLOAD_DIR, filename)

    contents = await file.read()
    with open(filepath, "wb") as uploaded_file:
        uploaded_file.write(contents)

    try:
        with Image.open(filepath) as img:
            img_width, img_height = img.size
    except Exception as exc:
        raise HTTPException(status_code=400, detail="Corrupted image file.") from exc

    raw_detections = detector.run_inference(filepath, img_width, img_height)

    parsed_detections = []
    for detection in raw_detections:
        record = DetectionRecord(
            image_name=filename,
            stain_class=detection["class_name"],
            confidence=detection["confidence"],
            x1=detection["bbox"]["x1"],
            y1=detection["bbox"]["y1"],
            x2=detection["bbox"]["x2"],
            y2=detection["bbox"]["y2"],
            center_x=detection["center"]["x"],
            center_y=detection["center"]["y"],
            width=detection["width"],
            height=detection["height"],
            area=detection["area"],
            size_category=detection["size_category"],
            treatment=detection["treatment"],
            spray_duration=detection["spray_duration"],
        )
        db.add(record)
        db.commit()
        db.refresh(record)

        detection["id"] = record.id
        parsed_detections.append(DetectionResult(**detection))

    return DetectionResponse(
        detected=len(parsed_detections) > 0,
        count=len(parsed_detections),
        image_width=img_width,
        image_height=img_height,
        image_url=f"/uploads/{filename}",
        detections=parsed_detections,
    )
