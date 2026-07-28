# FastAPI Backend

This directory contains the minimal backend used to persist FPGA requirement drafts.

## Local setup

```powershell
python -m venv .venv
.venv\Scripts\activate
pip install -r backend/requirements.txt
uvicorn backend.app.main:app --reload --port 8000
```

## Start frontend and backend together

From the repo root, you can start both services with one command:

```powershell
npm run dev:all
```

The script prefers `.\.venv\Scripts\python.exe` when it exists, otherwise it uses the current `python` on `PATH`. By default it starts:

- frontend: `http://127.0.0.1:5173`
- backend: `http://127.0.0.1:8000`

You can also run the PowerShell script directly and override ports:

```powershell
powershell -ExecutionPolicy Bypass -File .\start-dev.ps1 -FrontendPort 5174 -BackendPort 8001
```

## API surface

- `GET /api/health`
- `POST /api/drafts`
- `GET /api/drafts/{draft_id}`
- `PUT /api/drafts/{draft_id}`
- `POST /api/drafts/{draft_id}/render-spec`
- `GET /api/drafts/{draft_id}/export-spec`
- `POST /api/drafts/{draft_id}/validate`

## Local storage

Drafts are stored as JSON files under `backend/data/drafts/`.
