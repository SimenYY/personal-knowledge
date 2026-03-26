from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from ...app.models import Note, DiaryEntry, Collection, Tag
from ...app.schemas import ExportResponse, NoteInDB, DiaryInDB, CollectionInDB, Tag
from ...app.database import get_db

router = APIRouter(prefix="/api/export", tags=["export"])

@router.get("/json", response_model=ExportResponse)
def export_all_json(db: Session = Depends(get_db)):
    notes = db.query(Note).order_by(Note.created_at.desc()).all()
    diary = db.query(DiaryEntry).order_by(DiaryEntry.created_at.desc()).all()
    collections = db.query(Collection).order_by(Collection.created_at.desc()).all()
    tags = db.query(Tag).order_by(Tag.name.asc()).all()
    
    return {
        "notes": notes,
        "diary": diary,
        "collections": collections,
        "tags": tags,
    }
