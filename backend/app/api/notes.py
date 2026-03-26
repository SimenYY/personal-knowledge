from typing import Annotated
from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from ...app.crud.notes import note
from ...app.schemas import NoteInDB, NoteCreate, NoteUpdate, ListResponse
from ...app.database import get_db

router = APIRouter(prefix="/api/notes", tags=["notes"])

@router.get("/", response_model=ListResponse[NoteInDB])
def list_notes(
    db: Session = Depends(get_db),
    limit: int = Query(20, ge=1, le=100),
    offset: int = Query(0, ge=0),
    search: Annotated[str | None, Query()] = None,
    tag_id: Annotated[int | None, Query()] = None,
):
    items = note.get_multi_with_filter(db, limit=limit, offset=offset, search=search, tag_id=tag_id)
    total = note.count_with_filter(db, search=search, tag_id=tag_id)
    return {
        "total": total,
        "count": len(items),
        "limit": limit,
        "offset": offset,
        "has_more": total > offset + len(items),
        "items": items,
    }

@router.get("/{note_id}", response_model=NoteInDB)
def get_note(note_id: int, db: Session = Depends(get_db)):
    db_note = note.get(db, note_id)
    if not db_note:
        raise HTTPException(status_code=404, detail="Note not found")
    return db_note

@router.post("/", response_model=NoteInDB)
def create_note(*, note_in: NoteCreate, db: Session = Depends(get_db)):
    return note.create(db, obj_in=note_in)

@router.put("/{note_id}", response_model=NoteInDB)
def update_note(*, note_id: int, note_in: NoteUpdate, db: Session = Depends(get_db)):
    db_note = note.get(db, note_id)
    if not db_note:
        raise HTTPException(status_code=404, detail="Note not found")
    return note.update(db, db_obj=db_note, obj_in=note_in)

@router.delete("/{note_id}")
def delete_note(note_id: int, db: Session = Depends(get_db)):
    note.delete(db, id=note_id)
    return {"success": True, "message": "Note deleted"}
