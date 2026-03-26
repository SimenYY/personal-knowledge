from typing import List, Optional
from sqlalchemy.orm import Session
from sqlalchemy import extract, and_

from ...models import DiaryEntry, content_tags
from ...schemas import DiaryCreate, DiaryUpdate
from .base import CRUDBase

class CRUDDiary(CRUDBase[DiaryEntry, DiaryCreate, DiaryUpdate]):
    def get_by_month(
        self,
        db: Session,
        *,
        year: int,
        month: int,
        limit: int = 31,
        offset: int = 0,
        tag_id: Optional[int] = None,
    ) -> List[DiaryEntry]:
        query = db.query(self.model).order_by(self.model.created_at.desc())
        query = query.filter(
            extract('year', self.model.created_at) == year,
            extract('month', self.model.created_at) == month,
        )
        
        if tag_id:
            query = query.join(content_tags).filter(content_tags.c.tag_id == tag_id)
        
        return query.offset(offset).limit(limit).all()
    
    def count_by_month(
        self,
        db: Session,
        *,
        year: int,
        month: int,
        tag_id: Optional[int] = None,
    ) -> int:
        query = db.query(self.model).filter(
            extract('year', self.model.created_at) == year,
            extract('month', self.model.created_at) == month,
        )
        
        if tag_id:
            query = query.join(content_tags).filter(content_tags.c.tag_id == tag_id)
        
        return query.count()

diary = CRUDDiary(DiaryEntry)
