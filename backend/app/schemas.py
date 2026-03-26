from pydantic import BaseModel, Field
from datetime import datetime, date
from typing import Optional, List

# Shared
class TagBase(BaseModel):
    name: str
    color: Optional[str] = "#6b7280"

class Tag(TagBase):
    id: int
    created_at: datetime
    
    class Config:
        from_attributes = True

# Auth
class LoginRequest(BaseModel):
    username: str
    password: str

class LoginResponse(BaseModel):
    success: bool
    message: Optional[str] = None

# Notes
class NoteBase(BaseModel):
    title: str
    content: str
    is_public: Optional[bool] = False
    tag_ids: Optional[List[int]] = Field(default_factory=list)

class NoteCreate(NoteBase):
    pass

class NoteUpdate(NoteBase):
    title: Optional[str] = None
    content: Optional[str] = None

class NoteInDB(NoteBase):
    id: int
    created_at: datetime
    updated_at: datetime
    tags: List[Tag] = Field(default_factory=list)
    
    class Config:
        from_attributes = True

# Diary Entries
class DiaryBase(BaseModel):
    content: str
    mood: Optional[str] = None
    weather: Optional[str] = None
    tag_ids: Optional[List[int]] = Field(default_factory=list)

class DiaryCreate(DiaryBase):
    pass

class DiaryUpdate(DiaryBase):
    content: Optional[str] = None

class DiaryInDB(DiaryBase):
    id: int
    created_at: date
    updated_at: datetime
    tags: List[Tag] = Field(default_factory=list)
    
    class Config:
        from_attributes = True

# Collections (excerpts)
class CollectionBase(BaseModel):
    original_text: str
    source_url: Optional[str] = None
    source_author: Optional[str] = None
    personal_note: Optional[str] = None
    tag_ids: Optional[List[int]] = Field(default_factory=list)

class CollectionCreate(CollectionBase):
    pass

class CollectionUpdate(CollectionBase):
    original_text: Optional[str] = None

class CollectionInDB(CollectionBase):
    id: int
    created_at: datetime
    updated_at: datetime
    tags: List[Tag] = Field(default_factory=list)
    
    class Config:
        from_attributes = True

# Search
class SearchRequest(BaseModel):
    query: str
    content_type: Optional[str] = None  # None = all types
    tag_id: Optional[int] = None
    limit: int = 20
    offset: int = 0

# Generic list response
from typing import Generic, TypeVar
T = TypeVar('T')

class ListResponse(BaseModel, Generic[T]):
    total: int
    count: int
    limit: int
    offset: int
    has_more: bool
    items: list[T]

# Export
class ExportResponse(BaseModel):
    notes: list[NoteInDB]
    diary: list[DiaryInDB]
    collections: list[CollectionInDB]
    tags: list[Tag]
