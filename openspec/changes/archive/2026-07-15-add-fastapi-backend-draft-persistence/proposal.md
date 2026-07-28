## Why

The current repository is still a frontend-only prototype: FPGA requirement drafts live only in the browser store and are lost on refresh, which blocks any serious end-to-end workflow. Adding a minimal FastAPI backend now establishes the first real frontend-backend contract and creates a stable foundation for later document rendering and code generation.

## What Changes

- Add a new `backend/` service implemented with FastAPI and Python for local development.
- Introduce minimal draft persistence endpoints so FPGA requirement drafts can be created, read, and updated outside the browser runtime.
- Use a lightweight server-side persistence mechanism suitable for an MVP, without introducing database infrastructure in this change.
- Update the frontend API layer, Vite development configuration, and requirement draft store so the workbench can save and reload drafts through the backend.
- Add basic frontend save/load UI state and error handling around backend-backed draft persistence.
- Keep authentication, multi-user collaboration, document generation, and HDL generation out of scope for this change.

## Capabilities

### New Capabilities
- `requirement-draft-persistence-api`: Provide a runnable FastAPI backend with endpoints for creating, loading, and updating FPGA requirement drafts.

### Modified Capabilities
- `requirement-form-workbench`: Extend the workbench so users can save the current draft and load an existing draft through the backend persistence API.

## Impact

- Affects new backend code under `backend/` plus frontend files under `src/api/`, `src/stores/`, `src/views/`, and Vite configuration.
- Introduces Python backend dependencies and local backend run instructions.
- Preserves the existing `FPGARequirementDraft` frontend data model while adding a persistence contract around it.
