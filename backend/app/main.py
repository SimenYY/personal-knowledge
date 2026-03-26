from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import os

from .database import Base, engine, create_tables
from .api import auth, notes, diary, collections, tags, search, export

# Create database tables on startup
create_tables()

app = FastAPI(title="Personal Information Manager", version="1.0.0")

# CORS configuration
origins = os.getenv("CORS_ORIGINS", "http://localhost:5173,http://localhost:4173").split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include all API routers
app.include_router(auth.router)
app.include_router(notes.router)
app.include_router(diary.router)
app.include_router(collections.router)
app.include_router(tags.router)
app.include_router(search.router)
app.include_router(export.router)

@app.get("/api/health")
def health_check():
    return {"status": "ok", "message": "Personal Information Manager API is running"}
