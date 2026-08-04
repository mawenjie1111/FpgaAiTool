# local-dev-environment Specification

## Purpose
Defines how the project declares, prepares, starts, verifies, and keeps clean its local development environment on a fresh Windows checkout.

## Requirements
### Requirement: Fresh checkout setup
The project SHALL provide a documented Windows setup path that prepares frontend and backend dependencies from committed dependency manifests.

#### Scenario: Developer prepares a new machine
- **WHEN** a developer clones the repository on a Windows machine with supported Node.js, npm, and Python installed
- **THEN** the documented setup path installs frontend dependencies from `package-lock.json` and backend dependencies from `backend/requirements.txt`

#### Scenario: Setup avoids machine-specific interpreter paths
- **WHEN** the setup path creates or refreshes the backend Python environment
- **THEN** it MUST avoid storing or requiring a hard-coded interpreter path from another machine

### Requirement: Combined local startup
The project SHALL provide a single command that starts the FastAPI backend and Vite frontend for local development.

#### Scenario: Developer starts both services
- **WHEN** a developer runs the documented combined startup command after dependencies are installed
- **THEN** the backend is started on the documented backend port and the frontend is started on the documented frontend port

#### Scenario: Backend health check fails
- **WHEN** the backend does not pass its health check during combined startup
- **THEN** the startup command MUST stop the backend process and print the backend stdout and stderr log locations with recent error output

### Requirement: Python interpreter resolution
The combined startup command SHALL choose a backend Python interpreter using a deterministic, validated order.

#### Scenario: Project virtual environment is healthy
- **WHEN** `.venv\Scripts\python.exe` exists and can execute a simple Python command
- **THEN** the combined startup command uses that interpreter for the backend

#### Scenario: Project virtual environment is missing or unhealthy
- **WHEN** `.venv\Scripts\python.exe` is missing or cannot execute a simple Python command
- **THEN** the combined startup command falls back to the active `python.exe` or `python` on `PATH`

#### Scenario: No usable Python exists
- **WHEN** neither the project virtual environment nor PATH provides a usable Python interpreter
- **THEN** the combined startup command fails with an actionable message explaining how to create `.venv` or activate a Python environment

### Requirement: Local environment hygiene
The repository SHALL exclude generated development artifacts and local machine state from source control.

#### Scenario: Python bytecode is generated
- **WHEN** Python creates `__pycache__` directories or `.pyc` files during backend execution
- **THEN** those files are ignored by Git and are not required for the application to run

#### Scenario: Local-only environment files are present
- **WHEN** a developer creates virtual environments, local `.env` overrides, logs, build outputs, or installed package directories
- **THEN** those files are ignored by Git unless they are explicitly intended source files

### Requirement: Developer documentation accuracy
The project SHALL document the supported local development commands and ports consistently with the implemented scripts.

#### Scenario: Developer reads setup documentation
- **WHEN** a developer follows the documented local setup and startup instructions
- **THEN** the commands match the behavior implemented by the setup and startup scripts

#### Scenario: Developer verifies the running app
- **WHEN** a developer starts the app locally
- **THEN** the documentation identifies the frontend URL, backend URL, and backend health endpoint to verify the environment
