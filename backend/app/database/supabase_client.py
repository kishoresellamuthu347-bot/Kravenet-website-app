from functools import lru_cache
from supabase import Client, create_client

from app.core.config import get_settings


def _assert_supabase_config() -> tuple[str, str, str]:
    settings = get_settings()
    if (
        not settings.supabase_url
        or not settings.supabase_anon_key
        or not settings.supabase_service_role_key
    ):
        raise RuntimeError(
            "Supabase credentials are missing. Set SUPABASE_URL, "
            "SUPABASE_ANON_KEY, and SUPABASE_SERVICE_ROLE_KEY in backend/.env."
        )
    return (
        settings.supabase_url,
        settings.supabase_anon_key,
        settings.supabase_service_role_key,
    )


@lru_cache
def get_supabase_service_client() -> Client:
    """Server-only client using service_role key for database operations."""
    url, _, service_key = _assert_supabase_config()
    return create_client(url, service_key)


def create_supabase_auth_client() -> Client:
    """Per-request anon client for Auth login/token checks without mutating shared headers."""
    url, anon_key, _ = _assert_supabase_config()
    return create_client(url, anon_key)