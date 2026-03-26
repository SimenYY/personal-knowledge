from typing import Optional
from sqlalchemy.orm import Session
from passlib.context import CryptContext
from ...models import User
from ...schemas import LoginRequest
from .base import CRUDBase

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

class CRUDUser(CRUDBase[User, LoginRequest, LoginRequest]):
    def get_by_username(self, db: Session, username: str) -> Optional[User]:
        return db.query(User).filter(User.username == username).first()
    
    def create(self, db: Session, *, username: str, password: str) -> User:
        hashed_password = pwd_context.hash(password)
        db_obj = User(username=username, password_hash=hashed_password)
        db.add(db_obj)
        db.commit()
        db.refresh(db_obj)
        return db_obj

user = CRUDUser(User)
