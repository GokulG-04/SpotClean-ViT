# Smart Stain Detection System

A full-stack prototype for detecting fabric stains, recommending treatments, and visualizing a spray simulation.

## Project Layout

- `backend/` FastAPI backend with detection, history, and health endpoints.
- `frontend/` React + Vite dashboard.
- `dataset/` YOLO dataset structure and configuration.
- `training/` Training and validation scripts for YOLO.

## Backend Setup

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

## Frontend Setup

```powershell
cd frontend
npm install
npm run dev
```

## Model Accuracy

- The backend currently defaults to mock detections through `MOCK_MODE=true` in `.env`. Mock detections are random and must not be used to evaluate accuracy.
- The dataset directories are empty in this workspace, so there is currently no trained model to evaluate.
- Add paired images and YOLO label files under `dataset/images/{train,val}` and `dataset/labels/{train,val}`.
- Run `python training/train.py` from the project root, then copy the resulting best weights to `backend/models/stain_yolo.pt`.
- Set `MOCK_MODE=false` and restart the backend to use the trained YOLO model. The backend will now fail clearly if those weights are missing instead of silently using random detections.
