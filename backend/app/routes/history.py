from typing import List

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.database.models import DetectionRecord
from app.schemas import HistoryItem

router = APIRouter(prefix="/api/history", tags=["History"])


@router.get("", response_model=List[HistoryItem])
def get_history(db: Session = Depends(get_db)):
    records = db.query(DetectionRecord).order_by(DetectionRecord.timestamp.desc()).all()
    return records


@router.delete("/{record_id}")
def delete_history_item(record_id: int, db: Session = Depends(get_db)):
    record = db.query(DetectionRecord).filter(DetectionRecord.id == record_id).first()
    if not record:
        raise HTTPException(status_code=404, detail="Record not found")
    db.delete(record)
    db.commit()
    return {"message": "Record deleted successfully"}
