class CoordinateMapper:
    @staticmethod
    def calculate_bounding_metrics(
        x1: float,
        y1: float,
        x2: float,
        y2: float,
        small_threshold: int,
        medium_threshold: int,
    ):
        width = abs(x2 - x1)
        height = abs(y2 - y1)
        area = width * height
        center_x = (x1 + x2) / 2.0
        center_y = (y1 + y2) / 2.0

        if area < small_threshold:
            size_category = "Small"
        elif area < medium_threshold:
            size_category = "Medium"
        else:
            size_category = "Large"

        return {
            "center_x": round(center_x, 2),
            "center_y": round(center_y, 2),
            "width": round(width, 2),
            "height": round(height, 2),
            "area": round(area, 2),
            "size_category": size_category,
        }
