from fastapi import APIRouter, Request, status

from app.core.config import get_settings
from app.core.security import limiter
from app.schemas.enquiry import EnquiryCreate, EnquiryCreateResponse
from app.services.email_service import send_new_enquiry_notification
from app.services.enquiry_service import enquiry_service

router = APIRouter(prefix="/enquiries", tags=["Public Enquiries"])
settings = get_settings()


@router.post(
    "",
    response_model=EnquiryCreateResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Submit a Project Enquiry",
)
@limiter.limit(settings.enquiry_rate_limit)
async def submit_project_enquiry(
    request: Request,
    payload: EnquiryCreate,
) -> EnquiryCreateResponse:
    """
    Validate and store a new client project enquiry.

    - Public endpoint protected by Pydantic validation, honeypot check, and rate limiting.
    - Returns a unique UUID enquiry ID and initial status 'New'.
    """
    _ = request  # Required by slowapi rate limiter
    created = enquiry_service.create_enquiry(payload)
    await send_new_enquiry_notification(created)

    return EnquiryCreateResponse(
        enquiry_id=created.id,
        enquiry_status=created.enquiry_status,
        message=(
            "Thank you! Your project enquiry has been received by KraveNet. "
            "Our team will review your requirements and contact you shortly."
        ),
        created_at=created.created_at,
    )

