from pathlib import Path

from ultralytics import YOLO


def run_validation(weights_path=None):
    project_root = Path(__file__).resolve().parents[1]
    if weights_path is None:
        weights_path = project_root / 'backend' / 'models' / 'stain_yolo.pt'
    model = YOLO(weights_path)
    return model.val(data=str(project_root / 'dataset' / 'data.yaml'))


if __name__ == '__main__':
    run_validation()
