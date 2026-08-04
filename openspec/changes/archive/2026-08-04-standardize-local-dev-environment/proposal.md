## Why

The project currently depends on local machine state for Python selection, and generated Python cache files have leaked into the Git working tree. This makes a fresh checkout on another computer harder than it should be and can reintroduce broken interpreter paths such as stale Conda or virtualenv locations.

## What Changes

- Standardize the local development setup around declared dependency files and reproducible commands.
- Make the combined frontend/backend startup script choose a valid Python interpreter predictably, preferring a project virtual environment when it is healthy and falling back to the active system or Conda Python.
- Add a setup path for fresh Windows machines so developers can install frontend and backend dependencies before running the app.
- Clean ignore rules so generated Python caches, virtual environments, local logs, and local environment overrides do not pollute source control.
- Update developer documentation to match the actual setup and startup behavior.

## Capabilities

### New Capabilities
- `local-dev-environment`: Defines how the project declares, prepares, starts, and validates its local development environment on a fresh checkout.

### Modified Capabilities

## Impact

- Affected scripts: `start-dev.ps1` and optionally a new setup script.
- Affected documentation: backend or project README setup instructions.
- Affected repository hygiene: `.gitignore` and removal of tracked generated Python cache files.
- Affected dependencies: no new runtime dependency is required; existing frontend and backend dependency manifests remain the source of truth.
