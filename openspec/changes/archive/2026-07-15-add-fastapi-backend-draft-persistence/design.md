## Context

The repository currently contains a Vue 3 workbench that can edit `FPGARequirementDraft` data, but all draft state exists only in the browser. There is no backend service, no persistence boundary, no API contract, and no way to reload the same draft after a browser refresh or share it across later document/code-generation steps.

This change is cross-cutting because it introduces a second runtime into a previously frontend-only repository. It affects repository layout, local development workflow, frontend API calls, store responsibilities, and the contract used to persist requirement drafts.

## Goals / Non-Goals

**Goals:**
- Add a minimal FastAPI backend under `backend/` that can run locally alongside the Vite frontend.
- Define a small persistence API for creating, reading, and updating FPGA requirement drafts.
- Connect the requirement workbench to the backend so users can save the current draft and load an existing one.
- Preserve the existing frontend draft shape and avoid unnecessary schema churn in this change.

**Non-Goals:**
- Add authentication, user accounts, or role-based access control.
- Introduce document rendering, export, HDL generation, or asynchronous job execution.
- Introduce production-grade database infrastructure in this first backend milestone.
- Rebuild the frontend around a generalized backend SDK or state-sync framework.

## Decisions

### Use FastAPI in a new `backend/` directory

FastAPI is a pragmatic fit for this project direction because later stages are likely to include document rendering, text processing, file generation, and integration with external tooling or AI services. A dedicated `backend/` directory also keeps the Python runtime clearly separated from the existing Vite frontend.

Alternatives considered:
- Node/NestJS backend: good TypeScript consistency, but less aligned with the likely Python-heavy generation pipeline.
- Keeping everything frontend-only for longer: simpler in the short term, but it delays the API contract that downstream features will depend on.

### Use file-based JSON persistence for the MVP

The backend should persist drafts on disk without adding database setup or migration complexity. A file-based repository storing draft envelopes as JSON under a backend data directory is sufficient for a local MVP and keeps implementation small.

Alternatives considered:
- SQLite: stronger querying and concurrency characteristics, but adds migration and schema decisions that are unnecessary for the first persistence milestone.
- In-memory storage: faster to implement, but fails the core requirement of surviving refreshes and restarts.

### Persist a backend draft envelope around the existing draft payload

The backend should store metadata such as `draftId`, `createdAt`, and `updatedAt` alongside the current `FPGARequirementDraft` payload. This creates a stable contract for the frontend without forcing the Python backend to fully re-model every nested TypeScript type on day one.

Alternatives considered:
- Recreate the entire FPGA requirement domain model in Python immediately: stronger validation, but higher duplication cost and more friction while the schema is still evolving.
- Store only the raw payload without metadata: smaller, but it makes update tracking and future list/history features harder.

### Keep the frontend integration store-centric

The existing `requirement-draft` Pinia store already owns editable draft state, so backend save/load logic should be added there rather than distributed across individual components. The workbench view should call store actions such as create, save, and load, while API specifics remain in `src/api/`.

Alternatives considered:
- Perform direct fetch calls inside the view: quicker, but it spreads persistence logic into UI code.
- Add a more elaborate query/cache library first: unnecessary for the current scale.

### Use a simple REST contract with create, read, and update endpoints

The MVP backend contract should include a health endpoint plus draft `POST`, `GET`, and `PUT` operations. This is the minimum needed to establish persistence semantics and keep future document-generation endpoints composable around a saved draft ID.

Alternatives considered:
- Add delete/list endpoints now: useful later, but not required to prove backend integration.
- Use a single upsert endpoint: simpler surface area, but less explicit lifecycle semantics for new versus existing drafts.

## Risks / Trade-offs

- [File-based persistence is not ideal for concurrent multi-user usage] -> Keep the scope local and single-user for now; move to SQLite or another datastore when collaboration or scale is introduced.
- [Backend accepts a draft payload with limited domain validation] -> Keep the envelope contract explicit and add stricter backend validation later when the draft schema stabilizes further.
- [Introducing a second runtime increases local setup complexity] -> Keep dependencies minimal, document backend startup clearly, and use a Vite proxy for local frontend-backend integration.
- [Frontend persistence UX can become awkward if draft identity is unclear] -> Store the backend draft ID in Pinia and surface minimal save/load controls in the workbench header.

## Migration Plan

Implementation should add the backend without breaking the current frontend-only editing flow. The frontend workbench can continue to initialize an empty draft locally, then create or save it through the backend when requested.

Local development will require running both services: the FastAPI backend and the Vite frontend. If backend integration fails, rollback is straightforward because the current local draft editing model remains available during development.

## Open Questions

- Should the first load workflow use a visible draft ID input, a route query parameter, or both?
- Do we want the backend to return the full persisted draft envelope on every write, or only metadata plus success state?
- Should list and delete endpoints be deferred entirely, or added immediately after save/load once the MVP is stable?
