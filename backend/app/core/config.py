from functools import lru_cache
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Application settings loaded from environment variables (.env)."""

    app_name: str = "KraveNet API"
    environment: str = "development"
    debug: bool = True

    allowed_origins: str = "http://localhost:5173,http://127.0.0.1:5173"

    storage_mode: str = "memory"  # Set to "supabase" in .env
    supabase_url: str | None = None
    supabase_anon_key: str | None = None
    supabase_service_role_key: str | None = None

    jwt_secret_key: str = "dev-only-change-in-production-at-least-32-characters"
    jwt_algorithm: str = "HS256"
    jwt_expire_minutes: int = 120

    admin_email: str = "admin@kravenet.com"
    admin_password: str = "KraveNet@Admin2026!"
    admin_password_hash: str | None = None

    enquiry_rate_limit: str = "5/minute"

    smtp_enabled: bool = False
    admin_notification_email: str = "kravenet.official@gmail.com"

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    @property
    def cors_origins_list(self) -> list[str]:
        """Parse comma-separated CORS origins cleanly."""
        return [
            origin.strip()
            for origin in self.allowed_origins.split(",")
            if origin.strip()
        ]


@lru_cache
def get_settings() -> Settings:
    """Return cached application settings instance."""
    return Settings()
