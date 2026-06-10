from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.config import get_settings
from backend.database import Base, engine
from backend.routers import auth, tasks

settings = get_settings()

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="TaskFlow API",
    description="JWT-protected TaskFlow backend built with FastAPI, SQLAlchemy, and Supabase PostgreSQL.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(tasks.router)


@app.get("/health", tags=["Health"])
def health_check():
    return {"status": "ok"}
