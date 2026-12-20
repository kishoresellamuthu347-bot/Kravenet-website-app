from datetime import date, datetime
import re
from typing import Literal
from uuid import UUID

from pydantic import BaseModel, EmailStr, Field, field_validator

ClientType = Literal["Individual", "Startup", "Small Business", "Enterprise"]

ServiceType = Literal[
    "Web Pages",
    "Software Solution",
    "Billing Software",
    "E-Commerce Website",
    "Android Application",
    "iOS Application",
    "Other",
]

BudgetRange = Literal[
    "Below ₹10,000",
    "₹10,000 – ₹25,000",
    "₹25,000 – ₹50,000",
    "₹50,000 – ₹1,00,000",
    "Above ₹1,00,000",
    "Not Decided",
]

EnquiryStatus = Literal["New", "Contacted", "In Progress", "Completed", "Rejected"]

INDIAN_PHONE_REGEX = re.compile(r"^(?:\+91|91|0)?[6-9]\d{9}$")


def normalize_indian_phone(raw_value: str) -> str:
    """Validate an Indian mobile number and normalize it to +91XXXXXXXXXX."""
    cleaned = re.sub(r"[\s\-()]", "", raw_value.strip())
    if not INDIAN_PHONE_REGEX.match(cleaned):
        raise ValueError(
            "Enter a valid 10-digit Indian mobile number (e.g. +91 9876543210)."
        )

    digits_only = cleaned[-10:]
    return f"+91{digits_only}"


class EnquiryCreate(BaseModel):
    """Payload submitted from the KraveNet Project Enquiry Form."""

    full_name: str = Field(..., min_length=2, max_length=120)
    company_name: str | None = Field(default=None, max_length=150)
    email: EmailStr
    phone_number: str = Field(..., min_length=10, max_length=20)
    whatsapp_number: str | None = Field(default=None, max_length=20)
    client_type: ClientType

    project_name: str = Field(..., min_length=3, max_length=160)
    service_type: ServiceType
    project_description: str = Field(..., min_length=20, max_length=3000)
    project_requirements: str = Field(..., min_length=15, max_length=4000)
    estimated_budget: BudgetRange
    expected_deadline: date | None = None
    additional_information: str | None = Field(default=None, max_length=2000)

    # Hidden anti-spam field: real users leave this blank
    website_honeypot: str = Field(default="", max_length=100)

    @field_validator(
        "full_name",
        "company_name",
        "project_name",
        "project_description",
        "project_requirements",
        "additional_information",
        mode="before",
    )
    @classmethod
    def strip_text_fields(cls, value: str | None) -> str | None:
        if value is None:
            return None
        trimmed = value.strip()
        return trimmed if trimmed else None

    @field_validator("phone_number")
    @classmethod
    def validate_phone(cls, value: str) -> str:
        return normalize_indian_phone(value)

    @field_validator("whatsapp_number")
    @classmethod
    def validate_whatsapp(cls, value: str | None) -> str | None:
        if value is None or not value.strip():
            return None
        return normalize_indian_phone(value)

    @field_validator("expected_deadline")
    @classmethod
    def validate_deadline(cls, value: date | None) -> date | None:
        if value is not None and value < date.today():
            raise ValueError("Expected project deadline cannot be in the past.")
        return value

    @field_validator("website_honeypot")
    @classmethod
    def validate_honeypot(cls, value: str) -> str:
        if value.strip():
            raise ValueError("Spam submission detected.")
        return ""


class EnquiryCreateResponse(BaseModel):
    """Public confirmation response after enquiry submission."""

    success: bool = True
    enquiry_id: UUID
    enquiry_status: EnquiryStatus = "New"
    message: str
    created_at: datetime


class EnquiryRecord(BaseModel):
    """Complete enquiry record returned to authenticated admins."""

    id: UUID
    full_name: str
    company_name: str | None = None
    email: EmailStr
    phone_number: str
    whatsapp_number: str | None = None
    client_type: ClientType
    project_name: str
    service_type: ServiceType
    project_description: str
    project_requirements: str
    estimated_budget: BudgetRange
    expected_deadline: date | None = None
    additional_information: str | None = None
    enquiry_status: EnquiryStatus
    created_at: datetime
    updated_at: datetime


class EnquiryStats(BaseModel):
    """Aggregated counts displayed on the Admin Dashboard."""

    total: int
    new: int
    contacted: int
    in_progress: int
    completed: int
    rejected: int


class EnquiryListResponse(BaseModel):
    """Admin list response with summary metrics and filtered enquiries."""

    success: bool = True
    stats: EnquiryStats
    total_filtered: int
    items: list[EnquiryRecord]


class EnquiryStatusUpdate(BaseModel):
    """Payload to update an enquiry workflow status."""

    enquiry_status: EnquiryStatus


class EnquiryActionResponse(BaseModel):
    """Generic admin mutation confirmation response."""

    success: bool = True
    message: str
    enquiry: EnquiryRecord | None = None


class AdminLoginRequest(BaseModel):
    """Admin login credentials payload."""

    email: EmailStr
    password: str = Field(..., min_length=6, max_length=128)


class AdminTokenResponse(BaseModel):
    """JWT Bearer token response for authenticated admins."""

    success: bool = True
    access_token: str
    token_type: str = "bearer"
    expires_in_minutes: int
    admin_email: EmailStr

