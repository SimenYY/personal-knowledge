from fastapi import APIRouter, Depends, Query, HTTPException
from sqlalchemy.orm import Session

from ...app.crud.tags import tag
from ...app.schemas import Tag, TagBase
from ...app.database import get_db

router = APIRouter(prefix="/api/tags", tags=["tags"])

@router.get("/", response_model=list[Tag])
def list_tags(db: Session = Depends(get_db)):
    return tag.get_all(db)

@router.post("/", response_model=Tag)
def create_tag(*, tag_in: TagBase, db: Session = Depends(get_db)):
    existing = tag.get_by_name(db, tag_in.name)
    if existing:
        raise HTTPException(status_code=400, detail="Tag with this name already exists")
    return tag.create(db, obj_in=tag_in)

@router.put("/{tag_id}", response_model=Tag)
def update_tag(*, tag_id: int, tag_in: TagBase, db: Session = Depends(get_db)):
    db_tag = tag.get(db, tag_id)
    if not db_tag:
        raise HTTPException(status_code=404, detail="Tag not found")
    return tag.update(db, db_obj=db_tag, obj_in=tag_in)

@router.delete("/{tag_id}")
def delete_tag(tag_id: int, db: Session = Depends(get_db)):
    tag.delete(db, id=tag_id)
    return {"success": True, "message": "Tag deleted"}
