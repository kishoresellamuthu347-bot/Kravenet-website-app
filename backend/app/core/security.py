from datetime import datetime, timedelta, timezone
import hashlib
import hmac
import secrets
from typing import Any

import jwt
from slowapi import Limiter
from slowapi.util import get_remote_address

from app.core.config import get_settings

limiter = Limiter(key_func=get_remote_address)


def hash_password(password: str, salt: str | None = None) -> str:
    """Hash a password using PBKDF2-HMAC-SHA256 with a random 16-byte salt."""
    used_salt = salt or secrets.token_hex(16)
    derived = hashlib.pbkdf2_hmac(
        "sha256",
        password.encode("utf-8"),
        used_salt.encode("utf-8"),
        150_000,
    )
    return f"pbkdf2_sha256${used_salt}${derived.hex()}"


def verify_password(plain_password: str, stored_hash: str) -> bool:
    """Verify a password against a PBKDF2-HMAC-SHA256 hash in constant time."""
    try:
        algorithm, salt, expected_hex = stored_hash.split("$", 2)
    except ValueError:
        return False

    if algorithm != "pbkdf2_sha256":
        return False

    candidate_hash = hash_password(plain_password, salt=salt)
    return hmac.compare_digest(candidate_hash, f"{algorithm}${salt}${expected_hex}")


def get_admin_password_hash() -> str:
    """Return configured password hash or hash the startup password in memory."""
    settings = get_settings()
    if settings.admin_password_hash:
        return settings.admin_password_hash
    return _DEFAULT_STARTUP_HASH


_DEFAULT_STARTUP_HASH = hash_password(get_settings().admin_password)


def create_admin_access_token(email: str) -> str:
    """Create a signed JWT token for an authenticated admin session."""
    settings = get_settings()
    now = datetime.now(timezone.utc)
    expire = now + timedelta(minutes=settings.jwt_expire_minutes)
    payload: dict[str, Any] = {
        "sub": email,
        "role": "admin",
        "iat": int(now.timestamp()),
        "exp": int(expire.timestamp()),
    }
    return jwt.encode(payload, settings.jwt_secret_key, algorithm=settings.jwt_algorithm)


def decode_admin_access_token(token: str) -> dict[str, Any]:
    """Decode and validate an admin JWT token, raising jwt.PyJWTError on failure."""
    settings = get_settings()
    payload = jwt.decode(
        token,
        settings.jwt_secret_key,
        algorithms=[settings.jwt_algorithm],
    )
    if payload.get("role") != "admin" or not payload.get("sub"):
        raise jwt.InvalidTokenError("Missing admin role claim.")
    return payload

