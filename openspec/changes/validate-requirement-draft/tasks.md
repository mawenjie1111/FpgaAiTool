## 1. Backend Validation API

- [ ] 1.1 Add backend validation schemas for validation summaries, issue entries, and draft validation responses.
- [ ] 1.2 Implement a deterministic draft validation service that checks required content and first-pass cross-field consistency rules against a saved FPGA requirement draft.
- [ ] 1.3 Add a backend endpoint that validates a saved draft by identifier and returns a not-found response for unknown draft IDs.

## 2. Frontend Workbench Integration

- [ ] 2.1 Add a frontend API client method for requesting draft validation results from the backend using a persisted draft identifier.
- [ ] 2.2 Extend the requirement draft store with validation state, save-first guards, and an async validate action.
- [ ] 2.3 Update the workbench UI so users can trigger validation, see overall status, and inspect returned warnings and errors.
- [ ] 2.4 Surface clear frontend states for unsaved drafts and backend validation failures.

## 3. Verification

- [ ] 3.1 Verify validation behavior for a valid saved draft, an invalid saved draft with missing required content, and an unknown draft identifier.
- [ ] 3.2 Run frontend build verification and backend validation endpoint checks to confirm the validation flow works locally.
