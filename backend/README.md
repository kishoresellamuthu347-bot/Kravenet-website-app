# KraveNet FastAPI Backend

Standalone Python FastAPI REST API for the KraveNet IT Company Website.

## Quick Start (Windows PowerShell)

```powershell
cd C:\Users\kishore\OneDrive\Documents\Desktop\KN\backend
.\.venv\Scripts\Activate.ps1
uvicorn app.main:app --reload
```

- **Interactive Swagger UI:** http://127.0.0.1:8000/docs
- **Health Check:** http://127.0.0.1:8000/api/health

## Running Automated API Tests

```powershell
.\.venv\Scripts\python.exe -m unittest discover -s tests -v
```

