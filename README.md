# FPGA Requirement Workspace

This project contains a Vue/Vite frontend and a FastAPI backend for FPGA requirement drafting, validation, rendering, and export.

## Prerequisites

- Windows PowerShell
- Node.js 20.19+ or 22.12+
- npm
- Python 3.11+

Conda is supported as a fallback through the active `python` on `PATH`, but the recommended repeatable setup is a project-local `.venv`.

## Fresh Checkout Setup

From a new machine:

```powershell
git clone <repo-url>
cd fpga_2
npm run setup
```

The setup command:

- installs frontend dependencies with `npm ci`
- creates `.venv` when it is missing
- upgrades pip inside `.venv`
- installs backend dependencies from `backend\requirements.txt`

If `.venv` exists but points to a stale machine-specific Python path, recreate it:

```powershell
powershell -ExecutionPolicy Bypass -File .\setup-dev.ps1 -RecreateVenv
```

## Start The App

```powershell
npm run dev:all
```

Default local URLs:

- frontend: `http://127.0.0.1:5173`
- backend: `http://127.0.0.1:8000`
- backend health: `http://127.0.0.1:8000/api/health`

The combined startup command uses this Python resolution order:

1. healthy `.\.venv\Scripts\python.exe`
2. active `python.exe` or `python` on `PATH`

This means an activated Conda base environment still works when `.venv` is missing or invalid, but fresh checkouts should use `npm run setup` to create a clean `.venv`.

## Useful Commands

```powershell
npm run setup
npm run dev:all
npm run build
```

To override dev ports:

```powershell
powershell -ExecutionPolicy Bypass -File .\start-dev.ps1 -FrontendPort 5174 -BackendPort 8001
```

## Local Runtime Data

Draft JSON files under `backend\data\drafts\` are local runtime data. They are ignored by Git and are recreated by the backend as drafts are saved.
