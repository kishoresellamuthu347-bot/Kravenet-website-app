from datetime import date, timedelta
import os
import unittest

os.environ["STORAGE_MODE"] = "memory"
os.environ["ENQUIRY_RATE_LIMIT"] = "100/minute"

from fastapi.testclient import TestClient

from app.core.config import get_settings
from app.main import app

get_settings.cache_clear()


def _sample_enquiry(**overrides: object) -> dict[str, object]:
    base: dict[str, object] = {
        "full_name": "Aarav Sharma",
        "company_name": "Apex Retail",
        "email": "aarav@gmail.com",
        "phone_number": "9876543210",
        "whatsapp_number": "+91 9876543210",
        "client_type": "Small Business",
        "project_name": "GST Billing Suite",
        "service_type": "Billing Software",
        "project_description": "Need a cloud billing and inventory web app for 3 stores.",
        "project_requirements": "Invoice PDF export, GST reports, daily sales dashboard.",
        "estimated_budget": "₹25,000 – ₹50,000",
        "additional_information": "Prefer dark mode UI.",
        "website_honeypot": "",
    }
    base.update(overrides)
    return base


class KraveNetAPITests(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.client = TestClient(app)
        cls.settings = get_settings()

    def test_01_health_check(self) -> None:
        res = self.client.get("/api/health")
        self.assertEqual(res.status_code, 200)
        self.assertEqual(res.json()["status"], "ok")

    def test_02_enquiry_validation_rejects_bad_phone(self) -> None:
        res = self.client.post("/api/enquiries", json=_sample_enquiry(phone_number="12345"))
        self.assertEqual(res.status_code, 422)
        self.assertFalse(res.json()["success"])

    def test_03_enquiry_validation_rejects_bad_email_and_past_deadline(self) -> None:
        yesterday = (date.today() - timedelta(days=1)).isoformat()
        res_email = self.client.post("/api/enquiries", json=_sample_enquiry(email="not-an-email"))
        self.assertEqual(res_email.status_code, 422)

        res_date = self.client.post(
            "/api/enquiries",
            json=_sample_enquiry(expected_deadline=yesterday),
        )
        self.assertEqual(res_date.status_code, 422)

    def test_04_honeypot_blocks_spam_bots(self) -> None:
        res = self.client.post(
            "/api/enquiries",
            json=_sample_enquiry(website_honeypot="https://spam-bot.example"),
        )
        self.assertEqual(res.status_code, 422)

    def test_05_admin_security_blocks_missing_and_fake_tokens(self) -> None:
        no_auth = self.client.get("/api/admin/enquiries")
        self.assertEqual(no_auth.status_code, 401)

        fake_auth = self.client.get(
            "/api/admin/enquiries",
            headers={"Authorization": "Bearer fake.invalid.jwt"},
        )
        self.assertEqual(fake_auth.status_code, 401)

        bad_login = self.client.post(
            "/api/admin/login",
            json={"email": self.settings.admin_email, "password": "WrongPassword123"},
        )
        self.assertEqual(bad_login.status_code, 401)

    def test_06_cors_allows_trusted_origin_only(self) -> None:
        trusted = self.client.options(
            "/api/enquiries",
            headers={
                "Origin": "http://localhost:5173",
                "Access-Control-Request-Method": "POST",
            },
        )
        self.assertEqual(trusted.status_code, 200)
        self.assertEqual(
            trusted.headers.get("access-control-allow-origin"),
            "http://localhost:5173",
        )

        untrusted = self.client.options(
            "/api/enquiries",
            headers={
                "Origin": "https://untrusted-site.example",
                "Access-Control-Request-Method": "POST",
            },
        )
        self.assertIsNone(untrusted.headers.get("access-control-allow-origin"))

    def test_07_full_enquiry_and_admin_lifecycle(self) -> None:
        create_res = self.client.post(
            "/api/enquiries",
            json=_sample_enquiry(phone_number="09876543210"),
        )
        self.assertEqual(create_res.status_code, 201)
        created = create_res.json()
        enquiry_id = created["enquiry_id"]
        self.assertEqual(created["enquiry_status"], "New")

        login_res = self.client.post(
            "/api/admin/login",
            json={
                "email": self.settings.admin_email,
                "password": self.settings.admin_password,
            },
        )
        self.assertEqual(login_res.status_code, 200)
        token = login_res.json()["access_token"]
        headers = {"Authorization": f"Bearer {token}"}

        # Verify session endpoint
        me_res = self.client.get("/api/admin/me", headers=headers)
        self.assertEqual(me_res.status_code, 200)

        # List & filter
        list_res = self.client.get(
            "/api/admin/enquiries?search=Apex&service_type=Billing%20Software",
            headers=headers,
        )
        self.assertEqual(list_res.status_code, 200)
        list_data = list_res.json()
        self.assertEqual(list_data["total_filtered"], 1)
        self.assertEqual(list_data["items"][0]["phone_number"], "+919876543210")

        # Reject invalid status
        bad_patch = self.client.patch(
            f"/api/admin/enquiries/{enquiry_id}/status",
            json={"enquiry_status": "InvalidStatus"},
            headers=headers,
        )
        self.assertEqual(bad_patch.status_code, 422)

        # Update valid status
        patch_res = self.client.patch(
            f"/api/admin/enquiries/{enquiry_id}/status",
            json={"enquiry_status": "In Progress"},
            headers=headers,
        )
        self.assertEqual(patch_res.status_code, 200)
        self.assertEqual(patch_res.json()["enquiry"]["enquiry_status"], "In Progress")

        # Delete enquiry
        del_res = self.client.delete(
            f"/api/admin/enquiries/{enquiry_id}",
            headers=headers,
        )
        self.assertEqual(del_res.status_code, 200)

        # Confirm deleted returns 404
        get_res = self.client.get(
            f"/api/admin/enquiries/{enquiry_id}",
            headers=headers,
        )
        self.assertEqual(get_res.status_code, 404)


if __name__ == "__main__":
    unittest.main()
