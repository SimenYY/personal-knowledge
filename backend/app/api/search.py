from typing import Annotated
from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from sqlalchemy import or_, and_

from ...app.models import Note, DiaryEntry, Collection
from ...app.schemas import ListResponse
from ...app.database import get_db

router = APIRouter(prefix="/api/search", tags=["search"])

@router.get("/", response_model=dict)
def search_all(
    query: Annotated[str, Query(..., min_length=1)],
    content_type: Annotated[str | None, Query()] = None,
    tag_id: Annotated[int | None, Query()] = None,
    limit: int = Query(20, ge=1, le=100),
    offset: int = Query(0, ge=0),
    db: Session = Depends(get_db),
):
    results = {
        "notes": [],
        "diary": [],
        "collections": [],
    }
    total = 0
    
    # Search across all content types that match
    if content_type is None or content_type == "note":
        note_query = db.query(Note)
        note_query = note_query.filter(
            (Note.title.contains(query)) | (Note.content.contains(query))
        )
        if tag_id:
            # TODO: Handle tag filtering across types
            pass
        notes = note_query.order_by(Note.updated_at.desc()).offset(offset).limit(limit).all()
        results["notes"] = [
            {
                "id": n.id,
                "title": n.title,
                "content": n.content[:200] + "..." if len(n.content) > 200 else n.content,
                "updated_at": n.updated_at.isoformat(),
            }
            for n in notes
        ]
        total += len(notes)
    
    if content_type is None or content_type == "diary":
        diary_query = db.query(DiaryEntry)
        diary_query = diary_query.filter(DiaryEntry.content.contains(query))
        if tag_id:
            pass
        diary_entries = diary_query.order_by(DiaryEntry.created_at.desc()).offset(offset).limit(limit).all()
        results["diary"] = [
            {
                "id": d.id,
                "content": d.content[:200] + "..." if len(d.content) > 200 else d.content,
                "created_at": d.created_at.isoformat(),
            }
            for d in diary_entries
        ]
        total += len(diary_entries)
    
    if content_type is None or content_type == "collection":
        collection_query = db.query(Collection)
        collection_query = collection_query.filter(
            (Collection.original_text.contains(query)) | (Collection.personal_note.contains(query))
        )
        if tag_id:
            pass
        collections = collection_query.order_by(Collection.created_at.desc()).offset(offset).limit(limit).all()
        results["collections"] = [
            {
                "id": c.id,
                "original_text": c.original_text[:200] + "..." if len(c.original_text) > 200 else c.original_text,
                "created_at": c.created_at.isoformat(),
            }
            for c in collections
        ]
        total += len(collections)
    
    return {
        "query": query,
        "total": total,
        "count": total,
        "limit": limit,
        "offset": offset,
        "has_more": total > offset + limit,
        "results": results,
    }
