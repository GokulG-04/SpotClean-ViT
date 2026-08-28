import os

from ultralytics import YOLO

from app.config import settings
from app.services.coordinate_mapper import CoordinateMapper
from app.services.mock_detector import MockDetector
from app.services.treatment_engine import TreatmentEngine


class StainDetector:
    def __init__(self):
        self.model = None
        if not settings.MOCK_MODE:
            if os.path.exists(settings.YOLO_MODEL_PATH):
                self.model = YOLO(settings.YOLO_MODEL_PATH)
            else:
                raise FileNotFoundError(
                    f"YOLO model not found at {settings.YOLO_MODEL_PATH}. "
                    "Train a model or set MOCK_MODE=true for development."
                )

    @property
    def mode(self) -> str:
        return "mock" if settings.MOCK_MODE else "yolo"

    def run_inference(self, image_path: str, img_width: int, img_height: int):
        if settings.MOCK_MODE or self.model is None:
            return MockDetector.detect(img_width, img_height)

        results = self.model(image_path, conf=settings.CONFIDENCE_THRESHOLD)[0]
        detections = []

        for box in results.boxes:
            x1, y1, x2, y2 = box.xyxy[0].tolist()
            conf = float(box.conf[0])
            cls_id = int(box.cls[0])
            class_name = self.model.names[cls_id]

            metrics = CoordinateMapper.calculate_bounding_metrics(
                x1, y1, x2, y2, settings.SIZE_SMALL_MAX, settings.SIZE_MEDIUM_MAX
            )
            treatment_info = TreatmentEngine.get_recommendation(class_name, metrics["size_category"])

            detections.append(
                {
                    "class_name": class_name,
                    "confidence": round(conf, 3),
                    "bbox": {
                        "x1": round(x1, 1),
                        "y1": round(y1, 1),
                        "x2": round(x2, 1),
                        "y2": round(y2, 1),
                    },
                    "center": {"x": metrics["center_x"], "y": metrics["center_y"]},
                    "width": metrics["width"],
                    "height": metrics["height"],
                    "area": metrics["area"],
                    "size_category": metrics["size_category"],
                    "treatment": treatment_info["treatment"],
                    "spray_duration": treatment_info["spray_duration"],
                }
            )

        return detections
