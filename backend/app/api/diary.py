from typing import Annotated
from fastapi import APIRouter, Depends, Query, HTTPException
from sqlalchemy.orm import Session
from datetime import datetime

from ...app.crud.diary import diary
from ...app.schemas import DiaryInDB, DiaryCreate, DiaryUpdate, ListResponse
from ...app.database import get_db

router = APIRouter(prefix="/api/diary", tags=["diary"])

@router.get("/", response_model=ListResponse[DiaryInDB])
def list_diary(
    db: Session = Depends(get_db),
    year: Annotated[int | None, Query()] = None,
    month: Annotated[int | None, Query()] = None,
    limit: int = Query(31, ge=1, le=31),
    offset: int = Query(0, ge=0),
    tag_id: Annotated[int | None, Query()] = None,
):
    if year is None:
        now = datetime.now()
        year = now.year
        month = now.month
    
    if month is None:
        month = datetime.now().month
    
    items = diary.get_by_month(db, year=year, month=month, limit=limit, offset=offset, tag_id=tag_id)
    total = diary.count_by_month(db, year=year, month=month, tag_id=tag_id)
    return {
        "total": total,
        "count": len(items),
        "limit": limit,
        "offset": offset,
        "has_more": total > offset + len(items),
        "items": items,
    }

@router.get("/{diary_id}", response_model=DiaryInDB)
def get_diary(diary_id: int, db: Session = Depends(get_db)):
    db_diary = diary.get(db, diary_id)
    if not db_diary:
        raise HTTPException(status_code=404, detail="Diary entry not found")
    return db_diary

@router.post("/", response_model=DiaryInDB)
def create_diary(*, diary_in: DiaryCreate, db: Session = Depends(get_db)):
    return diary.create(db, obj_in=diary_in)

@router.put("/{diary_id}", response_model=DiaryInDB)
def update_diary(*, diary_id: int, diary_in: DiaryUpdate, db: Session = Depends(get_db)):
    db_diary = diary.get(db, diary_id)
    if not db_diary:
        raise HTTPException(status_code=404, detail="Diary entry not found")
    return diary.update(db, db_obj=db_diary, obj_in=diary_in)

@router.delete("/{diary_id}")
def delete_diary(diary_id: int, db: Session = Depends(get_db)):
    diary.delete(db, id=diary_id)
    return {"success": True, "message": "Diary entry deleted"}
