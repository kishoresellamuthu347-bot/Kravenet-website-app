from datetime import datetime, timezone
from fastapi import APIRouter
from app.core.config import get_settings

router = APIRouter(tags=["Health"])


@router.get("/health", summary="API Health Check")
async def health_check() -> dict[str, str]:
    """Verify that the KraveNet FastAPI server is alive and configured."""
    settings = get_settings()
    return {
        "status": "ok",
        "service": settings.app_name,
        "environment": settings.environment,
        "storage_mode": settings.storage_mode,
        "timestamp": datetime.now(timezone.utc).isoformat(),
    }
