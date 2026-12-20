import logging

from app.core.config import get_settings
from app.schemas.enquiry import EnquiryRecord

logger = logging.getLogger("kravenet.email")


async def send_new_enquiry_notification(enquiry: EnquiryRecord) -> bool:
    """
    Extensible notification hook triggered when a new project enquiry arrives.

    Returns False when SMTP is not configured so we never falsely report
    that an email was delivered.
    """
    settings = get_settings()
    if not settings.smtp_enabled:
        logger.info(
            "Email notification skipped (SMTP_ENABLED=false) for enquiry_id=%s -> target=%s",
            enquiry.id,
            settings.admin_notification_email,
        )
        return False

    # Future SMTP / transactional email provider integration goes here.
    return False


from datetime import datetime, timezone
from threading import Lock
from uuid import UUID, uuid4

from app.core.config import get_settings
from app.database.supabase_client import get_supabase_service_client
from app.schemas.enquiry import (
    ClientType,
    EnquiryCreate,
    EnquiryListResponse,
    EnquiryRecord,
    EnquiryStats,
    EnquiryStatus,
    ServiceType,
)

TABLE_NAME = "project_enquiries"


class EnquiryService:
    """Manages project enquiries across memory (Phase 4) or Supabase PostgreSQL (Phase 5)."""

    def __init__(self) -> None:
        self._lock = Lock()
        self._store: dict[UUID, EnquiryRecord] = {}

    def _use_supabase(self) -> bool:
        return get_settings().storage_mode.lower() == "supabase"

    def create_enquiry(self, payload: EnquiryCreate) -> EnquiryRecord:
        if self._use_supabase():
            client = get_supabase_service_client()
            row = {
                "full_name": payload.full_name,
                "company_name": payload.company_name,
                "email": str(payload.email),
                "phone_number": payload.phone_number,
                "whatsapp_number": payload.whatsapp_number,
                "client_type": payload.client_type,
                "project_name": payload.project_name,
                "service_type": payload.service_type,
                "project_description": payload.project_description,
                "project_requirements": payload.project_requirements,
                "estimated_budget": payload.estimated_budget,
                "expected_deadline": (
                    payload.expected_deadline.isoformat()
                    if payload.expected_deadline
                    else None
                ),
                "additional_information": payload.additional_information,
                "enquiry_status": "New",
            }
            res = client.table(TABLE_NAME).insert(row).execute()
            return EnquiryRecord(**res.data[0])

        now = datetime.now(timezone.utc)
        record = EnquiryRecord(
            id=uuid4(),
            full_name=payload.full_name,
            company_name=payload.company_name,
            email=payload.email,
            phone_number=payload.phone_number,
            whatsapp_number=payload.whatsapp_number,
            client_type=payload.client_type,
            project_name=payload.project_name,
            service_type=payload.service_type,
            project_description=payload.project_description,
            project_requirements=payload.project_requirements,
            estimated_budget=payload.estimated_budget,
            expected_deadline=payload.expected_deadline,
            additional_information=payload.additional_information,
            enquiry_status="New",
            created_at=now,
            updated_at=now,
        )
        with self._lock:
            self._store[record.id] = record
        return record

    def _compute_stats(self, records: list[EnquiryRecord]) -> EnquiryStats:
        return EnquiryStats(
            total=len(records),
            new=sum(1 for r in records if r.enquiry_status == "New"),
            contacted=sum(1 for r in records if r.enquiry_status == "Contacted"),
            in_progress=sum(1 for r in records if r.enquiry_status == "In Progress"),
            completed=sum(1 for r in records if r.enquiry_status == "Completed"),
            rejected=sum(1 for r in records if r.enquiry_status == "Rejected"),
        )

    def list_enquiries(
        self,
        *,
        search: str | None = None,
        service_type: ServiceType | None = None,
        client_type: ClientType | None = None,
        enquiry_status: EnquiryStatus | None = None,
    ) -> EnquiryListResponse:
        if self._use_supabase():
            client = get_supabase_service_client()
            res = (
                client.table(TABLE_NAME)
                .select("*")
                .order("created_at", desc=True)
                .execute()
            )
            all_records = [EnquiryRecord(**item) for item in (res.data or [])]
        else:
            with self._lock:
                all_records = sorted(
                    self._store.values(),
                    key=lambda item: item.created_at,
                    reverse=True,
                )

        stats = self._compute_stats(all_records)
        filtered = all_records

        if service_type:
            filtered = [r for r in filtered if r.service_type == service_type]
        if client_type:
            filtered = [r for r in filtered if r.client_type == client_type]
        if enquiry_status:
            filtered = [r for r in filtered if r.enquiry_status == enquiry_status]
        if search and search.strip():
            term = search.strip().lower()
            filtered = [
                r
                for r in filtered
                if term in r.full_name.lower()
                or term in (r.company_name or "").lower()
                or term in str(r.email).lower()
                or term in r.project_name.lower()
                or term in str(r.id).lower()
            ]

        return EnquiryListResponse(
            stats=stats,
            total_filtered=len(filtered),
            items=filtered,
        )

    def get_enquiry(self, enquiry_id: UUID) -> EnquiryRecord | None:
        if self._use_supabase():
            client = get_supabase_service_client()
            res = (
                client.table(TABLE_NAME)
                .select("*")
                .eq("id", str(enquiry_id))
                .execute()
            )
            return EnquiryRecord(**res.data[0]) if res.data else None

        with self._lock:
            return self._store.get(enquiry_id)

    def update_status(
        self, enquiry_id: UUID, new_status: EnquiryStatus
    ) -> EnquiryRecord | None:
        if self._use_supabase():
            client = get_supabase_service_client()
            res = (
                client.table(TABLE_NAME)
                .update({"enquiry_status": new_status})
                .eq("id", str(enquiry_id))
                .execute()
            )
            return EnquiryRecord(**res.data[0]) if res.data else None

        with self._lock:
            existing = self._store.get(enquiry_id)
            if not existing:
                return None
            updated = existing.model_copy(
                update={
                    "enquiry_status": new_status,
                    "updated_at": datetime.now(timezone.utc),
                }
            )
            self._store[enquiry_id] = updated
            return updated

    def delete_enquiry(self, enquiry_id: UUID) -> bool:
        if self._use_supabase():
            client = get_supabase_service_client()
            res = (
                client.table(TABLE_NAME)
                .delete()
                .eq("id", str(enquiry_id))
                .execute()
            )
            return bool(res.data)

        with self._lock:
            return self._store.pop(enquiry_id, None) is not None


enquiry_service = EnquiryService()