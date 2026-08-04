## 1. Repository Hygiene

- [x] 1.1 Update `.gitignore` to exclude Python bytecode, `__pycache__/`, `.venv/`, local logs, and local environment overrides.
- [x] 1.2 Remove tracked generated Python bytecode files from Git without deleting source files.
- [x] 1.3 Decide and document whether `backend/data/drafts/` contains committed fixtures or local runtime data; ignore local draft JSON files if they are runtime data.

## 2. Setup And Startup Scripts

- [x] 2.1 Update `start-dev.ps1` to prefer a healthy `.venv\Scripts\python.exe` and fall back to the active PATH Python only when `.venv` is missing or invalid.
- [x] 2.2 Ensure `start-dev.ps1` reports actionable errors when no usable Python or npm executable is available.
- [x] 2.3 Add a first-run PowerShell setup path that runs `npm ci`, creates `.venv` when needed, upgrades pip, and installs `backend/requirements.txt`.
- [x] 2.4 Add package script wiring for the setup path if appropriate for the existing npm workflow.

## 3. Documentation

- [x] 3.1 Update developer setup documentation with prerequisites, fresh checkout commands, default URLs, and health check endpoint.
- [x] 3.2 Align documentation with the final Python interpreter resolution order and Conda/base fallback behavior.
- [x] 3.3 Document how to recreate a broken `.venv` without relying on stale machine-specific paths.

## 4. Verification

- [x] 4.1 Run the setup path or equivalent dependency checks on the local machine.
- [x] 4.2 Run `npm run dev:all` and verify `GET /api/health` returns `ok`.
- [x] 4.3 Run `npm run build`.
- [x] 4.4 Run `openspec validate --all`.
