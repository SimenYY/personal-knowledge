from typing import List, Optional
from sqlalchemy.orm import Session

from ...models import Tag
from ...schemasmas import TagBase
from .base import CRUDBase

class CRUDTag(CRUDBase[Tag, TagBase, TagBase]):
    def get_by_name(self, db: Session, name: str) -> Optional[Tag]:
        return db.query(Tag).filter(Tag.name == name).first()
    
    def get_all(self, db: Session) -> List[Tag]:
        return db.query(Tag).order_by(Tag.name.asc()).all()

tag = CRUDTag(Tag)
