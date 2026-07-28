# requirement-draft-persistence-api Specification

## Purpose
TBD - created by archiving change add-fastapi-backend-draft-persistence. Update Purpose after archive.
## Requirements
### Requirement: FastAPI backend service is available for local development
The system SHALL provide a runnable FastAPI backend under the current repository so the frontend can persist FPGA requirement drafts through HTTP.

#### Scenario: Backend health endpoint responds
- **WHEN** a developer starts the backend service and calls its health endpoint
- **THEN** the service responds successfully and indicates that the API is available

### Requirement: Draft creation endpoint persists a new requirement draft
The system SHALL provide an API endpoint that accepts an FPGA requirement draft payload, persists it on the backend, and returns a backend-managed draft identifier.

#### Scenario: New draft is created
- **WHEN** a client sends a draft creation request with a valid draft payload
- **THEN** the backend stores the draft and returns a response containing at least the draft identifier, stored draft payload, and persistence timestamps

### Requirement: Draft retrieval endpoint returns a persisted draft
The system SHALL provide an API endpoint that loads a previously persisted requirement draft by identifier.

#### Scenario: Existing draft is loaded
- **WHEN** a client requests a draft using an existing draft identifier
- **THEN** the backend returns the persisted draft envelope for that identifier

#### Scenario: Unknown draft identifier is requested
- **WHEN** a client requests a draft using an identifier that does not exist
- **THEN** the backend returns a not-found response

### Requirement: Draft update endpoint persists later changes
The system SHALL provide an API endpoint that replaces the stored draft payload for an existing draft identifier.

#### Scenario: Existing draft is updated
- **WHEN** a client sends an update request for an existing draft identifier with a valid draft payload
- **THEN** the backend persists the new payload and returns the updated draft envelope with a refreshed update timestamp

#### Scenario: Update targets unknown draft identifier
- **WHEN** a client sends an update request for a draft identifier that does not exist
- **THEN** the backend returns a not-found response

