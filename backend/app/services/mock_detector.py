import random

from app.config import settings
from app.services.coordinate_mapper import CoordinateMapper
from app.services.treatment_engine import TreatmentEngine


class MockDetector:
    CLASSES = ["Coffee", "Oil", "Mud", "Sauce", "Ink", "Turmeric", "Paint"]

    @classmethod
    def detect(cls, image_width: int, image_height: int):
        stain_class = random.choice(cls.CLASSES)
        confidence = round(random.uniform(0.85, 0.98), 3)

        bw = random.randint(80, 160)
        bh = random.randint(80, 160)
        x1 = random.randint(int(image_width * 0.2), int(image_width * 0.6))
        y1 = random.randint(int(image_height * 0.2), int(image_height * 0.6))
        x2 = x1 + bw
        y2 = y1 + bh

        metrics = CoordinateMapper.calculate_bounding_metrics(
            x1, y1, x2, y2, settings.SIZE_SMALL_MAX, settings.SIZE_MEDIUM_MAX
        )
        treatment_info = TreatmentEngine.get_recommendation(stain_class, metrics["size_category"])

        return [
            {
                "class_name": stain_class,
                "confidence": confidence,
                "bbox": {"x1": x1, "y1": y1, "x2": x2, "y2": y2},
                "center": {"x": metrics["center_x"], "y": metrics["center_y"]},
                "width": metrics["width"],
                "height": metrics["height"],
                "area": metrics["area"],
                "size_category": metrics["size_category"],
                "treatment": treatment_info["treatment"],
                "spray_duration": treatment_info["spray_duration"],
            }
        ]
