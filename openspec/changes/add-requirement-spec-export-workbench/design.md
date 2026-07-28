## Context

The project already supports saved-draft persistence, preview rendering, validation, and a formal backend export endpoint. The missing piece is the frontend workflow that lets a user export a requirement document directly from the workbench without manually calling backend routes.

This change is frontend-focused. It should reuse the saved-draft model already established in the workbench and consume the backend export endpoint as a stable server-owned download source.

## Goals / Non-Goals

**Goals:**
- Add a workbench export action that downloads a requirement document through the backend export endpoint.
- Preserve the backend-provided export filename and download the returned file locally.
- Surface explicit UI states for save-first, save-latest-first, exporting, success, and failure.
- Keep export behavior aligned with persisted draft state rather than transient unsaved edits.

**Non-Goals:**
- Change backend export format or response semantics.
- Add PDF, DOCX, or multiple export-format choices.
- Add automatic save-before-export behavior in this change.
- Add export history, audit trail, or background job workflows.

## Decisions

### Use the backend export endpoint instead of client-generated files

The frontend should treat backend export as the source of truth for downloadable artifacts. Even though the workbench already has rendered preview content, generating a file from preview text in the browser would bypass the formal server-owned export contract and risk divergence later.

Alternatives considered:
- Generate `.md` files directly from preview text in the frontend: fast, but weaker contract and poor long-term alignment with formal export.
- Build export from raw draft state in the frontend: even more drift risk and inconsistent with the persisted-draft boundary.

### Use fetch plus blob download instead of direct browser navigation

The frontend should call the export endpoint with `fetch`, inspect the response, parse the backend filename, and then trigger download from a blob URL. This preserves control over loading and failure states and lets the workbench show actionable messages when export fails.

Alternatives considered:
- Navigate directly to the export URL: simpler, but poor error handling and weaker UI feedback.

### Require a persisted and clean draft before export

Export should not proceed if the draft has never been saved or if the current editor state contains unsaved changes. Since export creates a formal deliverable, the workbench should make users save first so the downloaded file matches the current intended content.

Alternatives considered:
- Allow export for dirty drafts using the last saved state: easy to implement, but likely to surprise users by exporting stale content.
- Auto-save before export: convenient, but changes persistence behavior and error handling in a way that deserves separate consideration.

### Keep export state separate from preview render state

The workbench already tracks render-preview and validation flows. Export should have its own loading and error state so a failed download does not corrupt preview content or reuse unrelated status messages.

Alternatives considered:
- Reuse render state for export: smaller state surface, but mixes two different user actions and makes failure handling ambiguous.

## Risks / Trade-offs

- [Blocking dirty drafts adds one extra save step] -> Accept the extra step to avoid exporting stale content.
- [Filename parsing can vary across browsers] -> Implement a narrow parser for backend attachment headers and fall back to a deterministic local filename when needed.
- [Export failure handling adds UI complexity] -> Keep the first interaction simple: one button, one loading state, one clear error surface.

## Migration Plan

Implementation should add a frontend export API helper, extend the workbench store with export state and guards, and add a single export action to the workbench toolbar. The existing preview and validation flows remain unchanged.

Rollback is straightforward because the change only adds a new frontend action on top of the existing backend export capability.

## Open Questions

- Should a later version expose export actions only in the toolbar, or also near the preview panel?
- Do we want a dedicated success indicator that includes the exported filename, or is a generic success toast sufficient for the first version?
- Should future export actions remain blocked on dirty state, or eventually offer “save and export” as a combined action?
