from typing import List, Optional
from sqlalchemy.orm import Session
from sqlalchemy import and_

from ...models import Collection, content_tags
from ...schemas import CollectionCreate, CollectionUpdate
from .base import CRUDBase

class CRUDCollection(CRUDBase[Collection, CollectionCreate, CollectionUpdate]):
    def get_multi_with_filter(
        self,
        db: Session,
        *,
        limit: int = 20,
        offset: int = 0,
        search: Optional[str] = None,
        tag_id: Optional[int] = None,
    ) -> List[Collection]:
        query = db.query(self.model).order_by(self.model.created_at.desc())
        
        if search:
            query = query.filter(
                (self.model.original_text.contains(search)) | (self.model.personal_note.contains(search))
            )
        
        if tag_id:
            query = query.join(content_tags).filter(content_tags.c.tag_id == tag_id)
        
        return query.offset(offset).limit(limit).all()
    
    def count_with_filter(
        self,
        db: Session,
        *,
        search: Optional[str] = None,
        tag_id: Optional[int] = None,
    ) -> int:
        query = db.query(self.model)
        
        if search:
            query = query.filter(
                (self.model.original_text.contains(search)) | (self.model.personal_note.contains(search))
            )
        
        if tag_id:
            query = query.join(content_tags).filter(content_tags.c.tag_id == tag_id)
        
        return query.count()

collection = CRUDCollection(Collection)
