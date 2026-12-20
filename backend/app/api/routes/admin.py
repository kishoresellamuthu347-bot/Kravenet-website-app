import hmac
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, Query, Request, status

from app.api.deps import get_current_admin
from app.core.config import get_settings
from app.core.security import (
    create_admin_access_token,
    get_admin_password_hash,
    limiter,
    verify_password,
)
from app.database.supabase_client import create_supabase_auth_client
from app.schemas.enquiry import (
    AdminLoginRequest,
    AdminTokenResponse,
    ClientType,
    EnquiryActionResponse,
    EnquiryListResponse,
    EnquiryRecord,
    EnquiryStatus,
    EnquiryStatusUpdate,
    ServiceType,
)
from app.services.enquiry_service import enquiry_service

router = APIRouter(prefix="/admin", tags=["Admin Operations"])


@router.post(
    "/login",
    response_model=AdminTokenResponse,
    summary="Admin Login (Returns Bearer JWT)",
)
@limiter.limit("10/minute")
async def admin_login(
    request: Request,
    credentials: AdminLoginRequest,
) -> AdminTokenResponse:
    """
    Authenticate an administrator and return a signed JWT Bearer token.
    Public admin registration is intentionally disabled.
    """
    _ = request
    settings = get_settings()

    if settings.storage_mode.lower() == "supabase":
        try:
            auth_client = create_supabase_auth_client()
            auth_res = auth_client.auth.sign_in_with_password(
                {"email": credentials.email, "password": credentials.password}
            )
            if not auth_res.session or not auth_res.user or not auth_res.user.email:
                raise HTTPException(
                    status_code=status.HTTP_401_UNAUTHORIZED,
                    detail="Invalid admin email or password.",
                )
            return AdminTokenResponse(
                access_token=auth_res.session.access_token,
                expires_in_minutes=max(
                    1, int((auth_res.session.expires_in or 3600) // 60)
                ),
                admin_email=auth_res.user.email,
            )
        except HTTPException:
            raise
        except Exception as exc:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid admin email or password.",
            ) from exc

    email_matches = hmac.compare_digest(
        credentials.email.strip().lower(),
        settings.admin_email.strip().lower(),
    )
    password_matches = verify_password(
        credentials.password,
        get_admin_password_hash(),
    )

    if not (email_matches and password_matches):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid admin email or password.",
        )

    token = create_admin_access_token(settings.admin_email)
    return AdminTokenResponse(
        access_token=token,
        expires_in_minutes=settings.jwt_expire_minutes,
        admin_email=settings.admin_email,
    )


@router.get("/me", summary="Verify Current Admin Session")
async def get_admin_profile(
    admin_email: str = Depends(get_current_admin),
) -> dict[str, str]:
    """Verify the Bearer token and return the signed-in admin identity."""
    return {"email": admin_email, "role": "admin"}


@router.get(
    "/enquiries",
    response_model=EnquiryListResponse,
    summary="List & Filter All Project Enquiries (Admin Only)",
)
async def list_enquiries(
    search: str | None = Query(
        default=None,
        description="Search by client name, company, email, project name, or enquiry ID",
    ),
    service_type: ServiceType | None = Query(default=None),
    client_type: ClientType | None = Query(default=None),
    enquiry_status: EnquiryStatus | None = Query(default=None),
    _admin_email: str = Depends(get_current_admin),
) -> EnquiryListResponse:
    """Return enquiry summary stats and filtered project enquiries."""
    return enquiry_service.list_enquiries(
        search=search,
        service_type=service_type,
        client_type=client_type,
        enquiry_status=enquiry_status,
    )


@router.get(
    "/enquiries/{enquiry_id}",
    response_model=EnquiryRecord,
    summary="Get Single Enquiry Details (Admin Only)",
)
async def get_enquiry_by_id(
    enquiry_id: UUID,
    _admin_email: str = Depends(get_current_admin),
) -> EnquiryRecord:
    """Fetch complete client and project details for a single enquiry."""
    record = enquiry_service.get_enquiry(enquiry_id)
    if not record:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Enquiry '{enquiry_id}' was not found.",
        )
    return record


@router.patch(
    "/enquiries/{enquiry_id}/status",
    response_model=EnquiryActionResponse,
    summary="Update Enquiry Status (Admin Only)",
)
async def update_enquiry_status(
    enquiry_id: UUID,
    payload: EnquiryStatusUpdate,
    _admin_email: str = Depends(get_current_admin),
) -> EnquiryActionResponse:
    """Update an enquiry status (New, Contacted, In Progress, Completed, Rejected)."""
    updated = enquiry_service.update_status(enquiry_id, payload.enquiry_status)
    if not updated:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Enquiry '{enquiry_id}' was not found.",
        )
    return EnquiryActionResponse(
        message=f"Enquiry status updated to '{updated.enquiry_status}'.",
        enquiry=updated,
    )


@router.delete(
    "/enquiries/{enquiry_id}",
    response_model=EnquiryActionResponse,
    summary="Delete an Enquiry (Admin Only)",
)
async def delete_enquiry(
    enquiry_id: UUID,
    _admin_email: str = Depends(get_current_admin),
) -> EnquiryActionResponse:
    """Delete an enquiry record by UUID."""
    deleted = enquiry_service.delete_enquiry(enquiry_id)
    if not deleted:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Enquiry '{enquiry_id}' was not found.",
        )
    return EnquiryActionResponse(
        message=f"Enquiry '{enquiry_id}' deleted successfully.",
    )
