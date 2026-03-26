# Personal Knowledge - Personal Information Management System

A full-stack personal information management system for notes, diary entries, and collected excerpts.

## Features

- 📝 **Notes & Articles** - Rich text editing with tagging
- 📔 **Diary & Life Journal** - Daily journaling with mood/weather tracking
- 📚 **Collections** - Save excerpts, quotes, and bookmarks from the web
- 🏷️ **Flexible Tagging** - Organize content across all types
- 🔍 **Full-text Search** - Search across all content types
- 🔐 **Single-user Authentication** - Password protection for personal use
- 📤 **Export All** - Full JSON export of your data
- 🌓 **Dark/Light Mode** - Auto dark mode support
- 🐳 **Docker Compose Deployment** - One-click deployment

## Tech Stack

- **Backend**: Python FastAPI + SQLAlchemy + SQLite
- **Frontend**: React 18 + TypeScript + Tailwind CSS + TipTap (rich text editor)
- **Database**: SQLite (single file, zero dependency)

## Quick Start with Docker Compose

```bash
# Clone the repo
git clone <your-repo-url>
cd personal-knowledge

# Copy env example
cp backend/.env.example backend/.env
# Edit backend/.env to set your SECRET_KEY

# Start everything
docker-compose up -d
```

## First Run

After starting, open `http://localhost` (or your domain). You'll need to create the first user:

1. Connect to the SQLite database:
```bash
cd backend/data
sqlite3 pim.db
```

2. Insert your first user (replace username and password hash):
```sql
INSERT INTO users (username, password_hash) VALUES ('your-username', '$bcrypt$your-password-hash');
```

To generate a password hash, you can do:
```python
python -c "from passlib.context import CryptContext; ctx = CryptContext(schemes=['bcrypt'], deprecated='auto'); print(ctx.hash(input('Enter password: ')))"
```

## Development

**Backend**:
```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload
```

**Frontend**:
```bash
cd frontend
npm install
npm run dev
```

## Project Structure

```
backend/
├── app/
│   ├── api/           # API route handlers
│   ├── crud/          # CRUD operations
│   ├── __init__.py
│   ├── auth.py        # Authentication
│   ├── database.py    # Database connection
│   ├── main.py        # FastAPI entry point
│   ├── models.py      # SQLAlchemy models
│   └── schemas.py     # Pydantic schemas
frontend/
├── src/
│   ├── components/    # React components
│   ├── pages/         # Page components
│   ├── hooks/         # React hooks
│   ├── services/      # API service methods
│   ├── types/         # TypeScript type definitions
│   ├── utils/         # Utility functions
│   ├── App.tsx        # Root component
│   └── main.tsx       # Entry point
```

## License

MIT
