import logging

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes import admin, enquiries, health
from app.core.config import get_settings
from app.core.exceptions import register_exception_handlers
from app.core.security import limiter

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)s | %(name)s | %(message)s",
)

settings = get_settings()

app = FastAPI(
    title=settings.app_name,
    description=(
        "REST API for KraveNet — Project Enquiry submission, Pydantic validation, "
        "rate limiting, and JWT-protected Admin management."
    ),
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
)

# Attach rate limiter state and global exception handlers
app.state.limiter = limiter
register_exception_handlers(app)

# Configure CORS strictly for trusted frontend origins
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_list,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
    allow_headers=["Authorization", "Content-Type"],
)

# Register API routes under /api prefix
app.include_router(health.router, prefix="/api")
app.include_router(enquiries.router, prefix="/api")
app.include_router(admin.router, prefix="/api")


@app.get("/", include_in_schema=False)
async def root() -> dict[str, str]:
    """Friendly root endpoint pointing developers to interactive Swagger docs."""
    return {
        "message": "KraveNet Backend API is running.",
        "docs": "/docs",
        "health": "/api/health",
    }

