from pathlib import Path

from ultralytics import YOLO


def run_training():
    project_root = Path(__file__).resolve().parents[1]
    model = YOLO(str(project_root / 'yolov8n.pt'))

    model.train(
        data=str(project_root / 'dataset' / 'data.yaml'),
        epochs=10,
        imgsz=640,
        batch=4,
        workers=0,
        name='stain_detection_v1',
        project=str(project_root / 'backend' / 'models'),
    )


if __name__ == '__main__':
    run_training()
