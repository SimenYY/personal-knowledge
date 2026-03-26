from typing import Annotated
from fastapi import APIRouter, Depends, Query, HTTPException
from sqlalchemy.orm import Session

from ...app.crud.collections import collection
from ...app.schemas import CollectionInDB, CollectionCreate, CollectionUpdate, ListResponse
from ...app.database import get_db

router = APIRouter(prefix="/api/collections", tags=["collections"])

@router.get("/", response_model=ListResponse[CollectionInDB])
def list_collections(
    db: Session = Depends(get_db),
    limit: int = Query(20, ge=1, le=100),
    offset: int = Query(0, ge=0),
    search: Annotated[str | None, Query()] = None,
    tag_id: Annotated[int | None, Query()] = None,
):
    items = collection.get_multi_with_filter(db, limit=limit, offset=offset, search=search, tag_id=tag_id)
    total = collection.count_with_filter(db, search=search, tag_id=tag_id)
    return {
        "total": total,
        "count": len(items),
        "limit": limit,
        "offset": offset,
        "has_more": total > offset + len(items),
        "items": items,
    }

@router.get("/{collection_id}", response_model=CollectionInDB)
def get_collection(collection_id: int, db: Session = Depends(get_db)):
    db_collection = collection.get(db, collection_id)
    if not db_collection:
        raise HTTPException(status_code=404, detail="Collection entry not found")
    return db_collection

@router.post("/", response_model=CollectionInDB)
def create_collection(*, collection_in: CollectionCreate, db: Session = Depends(get_db)):
    return collection.create(db, obj_in=collection_in)

@router.put("/{collection_id}", response_model=CollectionInDB)
def update_collection(*, collection_id: int, collection_in: CollectionUpdate, db: Session = Depends(get_db)):
    db_collection = collection.get(db, collection_id)
    if not db_collection:
        raise HTTPException(status_code=404, detail="Collection entry not found")
    return collection.update(db, db_obj=db_collection, obj_in=collection_in)

@router.delete("/{collection_id}")
def delete_collection(collection_id: int, db: Session = Depends(get_db)):
    collection.delete(db, id=collection_id)
    return {"success": True, "message": "Collection entry deleted"}
