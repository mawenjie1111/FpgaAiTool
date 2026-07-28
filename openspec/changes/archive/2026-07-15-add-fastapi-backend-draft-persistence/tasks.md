## 1. Backend Scaffold

- [x] 1.1 Create a new `backend/` FastAPI application structure with Python dependency metadata and minimal local run instructions.
- [x] 1.2 Add backend app bootstrap, health endpoint, and development CORS configuration so the frontend can call the API locally.

## 2. Draft Persistence API

- [x] 2.1 Implement a file-based draft repository that stores persisted draft envelopes with backend-managed identifiers and timestamps.
- [x] 2.2 Add `POST`, `GET`, and `PUT` draft endpoints that create, load, and update persisted FPGA requirement drafts.
- [x] 2.3 Add backend request/response schemas and not-found handling for invalid draft identifiers.

## 3. Frontend Integration

- [x] 3.1 Add a real frontend API client layer and Vite development configuration for calling the FastAPI backend.
- [x] 3.2 Extend the requirement draft store with backend draft identity plus async create/save/load actions.
- [x] 3.3 Update the requirement workbench UI to expose save/load controls, persistence status, and clear load/save error feedback.

## 4. Verification

- [x] 4.1 Verify the end-to-end draft flow by creating a draft, saving edits, and reloading the same draft from the backend.
- [x] 4.2 Run the frontend build verification and confirm the FastAPI backend starts and serves the draft persistence endpoints successfully.
