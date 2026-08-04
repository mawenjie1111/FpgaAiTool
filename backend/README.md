# FastAPI Backend

This directory contains the minimal backend used to persist FPGA requirement drafts.

## Local setup

From the repository root, prepare a fresh Windows checkout with:

```powershell
npm run setup
```

This installs frontend packages with `npm ci`, creates `.\.venv` when needed, and installs backend packages from `backend\requirements.txt`.

If you only want to run the backend manually:

```powershell
python -m venv .venv
.\.venv\Scripts\activate
python -m pip install --upgrade pip
python -m pip install -r backend/requirements.txt
uvicorn backend.app.main:app --reload --port 8000
```

## Start frontend and backend together

From the repo root, you can start both services with one command:

```powershell
npm run dev:all
```

The script prefers a healthy `.\.venv\Scripts\python.exe`. If `.venv` is missing or invalid, it falls back to the active `python.exe` or `python` on `PATH`, so an activated Conda/base environment can still be used. By default it starts:

- frontend: `http://127.0.0.1:5173`
- backend: `http://127.0.0.1:8000`
- backend health: `http://127.0.0.1:8000/api/health`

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

Drafts are stored as JSON files under `backend/data/drafts/`. These files are local runtime data and are ignored by Git; the backend creates the directory when needed.

If `.venv` points to a stale Python path from another machine, recreate it from the repository root:

```powershell
powershell -ExecutionPolicy Bypass -File .\setup-dev.ps1 -RecreateVenv
```
