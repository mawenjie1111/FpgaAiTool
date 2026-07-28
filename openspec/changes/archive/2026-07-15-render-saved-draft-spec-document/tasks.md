## 1. Backend Rendering API

- [x] 1.1 Add backend document rendering schemas and a deterministic Markdown render service that converts a saved FPGA requirement draft into a standardized requirement document.
- [x] 1.2 Add a backend endpoint that loads a saved draft by identifier and returns the rendered Markdown document result with render metadata.
- [x] 1.3 Add backend not-found handling and response verification for render requests that reference unknown draft identifiers.

## 2. Frontend Workbench Integration

- [x] 2.1 Add a frontend API client method for requesting rendered documents from the backend using a persisted draft identifier.
- [x] 2.2 Extend the requirement workbench store with render-preview state, save-first guards, and async render actions.
- [x] 2.3 Update the workbench UI so users can trigger document rendering for a saved draft and inspect the returned Markdown preview.
- [x] 2.4 Surface clear frontend render failure and unsaved-draft states in the workbench preview flow.

## 3. Verification

- [x] 3.1 Verify the end-to-end flow by saving a draft, rendering it through the backend, and confirming the preview reflects the saved content.
- [x] 3.2 Run frontend build verification and backend render endpoint verification to confirm the new rendering flow works locally.
