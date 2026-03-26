from sqlalchemy import Column, Integer, String, Text, DateTime, Date, Boolean, ForeignKey, Table
from sqlalchemy.orm import relationship
from datetime import datetime, date

from .database import Base

# Association table for content-tag many-to-many relationship
content_tags = Table(
    "content_tags",
    Base.metadata,
    Column("content_id", Integer, nullable=False),
    Column("content_type", String, nullable=False),  # 'note', 'diary', 'collection'
    Column("tag_id", Integer, ForeignKey("tags.id"), nullable=False),
)

class User(Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True, nullable=False)
    password_hash = Column(String, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)

class Tag(Base):
    __tablename__ = "tags"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, unique=True, index=True, nullable=False)
    color = Column(String, default="#6b7280", nullable=False)  # CSS color
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)

class Note(Base):
    __tablename__ = "notes"
    
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True, nullable=False)
    content = Column(Text, nullable=False)
    is_public = Column(Boolean, default=False, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    
    tags = relationship("Tag", secondary=content_tags, lazy="joined")

class DiaryEntry(Base):
    __tablename__ = "diary_entries"
    
    id = Column(Integer, primary_key=True, index=True)
    content = Column(Text, nullable=False)
    mood = Column(String, nullable=True)  # happy/neutral/sad/stressed
    weather = Column(String, nullable=True)  # sunny/rainy/cloudy/etc
    created_at = Column(Date, default=date.today, nullable=False)
    updated_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    
    tags = relationship("Tag", secondary=content_tags, lazy="joined")

class Collection(Base):
    __tablename__ = "collections"
    
    id = Column(Integer, primary_key=True, index=True)
    original_text = Column(Text, nullable=False)
    source_url = Column(String, nullable=True)
    source_author = Column(String, nullable=True)
    personal_note = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    
    tags = relationship("Tag", secondary=content_tags, lazy="joined")

class Attachment(Base):
    __tablename__ = "attachments"
    
    id = Column(Integer, primary_key=True, index=True)
    content_type = Column(String, nullable=False)  # 'note', 'diary', 'collection'
    content_id = Column(Integer, nullable=False)
    file_path = Column(String, nullable=False)
    file_name = Column(String, nullable=False)
    mime_type = Column(String, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
