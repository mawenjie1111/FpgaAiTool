## Why

The backend can now export a saved FPGA requirement draft as a downloadable Markdown attachment, but the workbench still has no user-facing way to trigger that capability. Without frontend export integration, users can preview rendered content in the page yet still cannot complete the actual delivery step from the primary editing workflow.

## What Changes

- Extend the frontend workbench so users can trigger requirement document export from the current draft workflow.
- Add frontend download handling that calls the backend export endpoint, preserves backend-provided filenames, and saves the returned document file locally.
- Surface clear workbench states for unsaved drafts, drafts with unsaved edits, export-in-progress, export success, and export failure.
- Keep multi-format export, export history, batch download, and backend export policy changes out of scope for this change.

## Capabilities

### Modified Capabilities
- `requirement-form-workbench`: Extend the workbench so users can export a requirement specification file from a saved FPGA requirement draft.

## Impact

- Affects frontend files under `src/api/`, `src/stores/`, and `src/views/`.
- Builds directly on the backend export endpoint introduced by `add-requirement-spec-export-api`.
- Completes the first end-user document delivery loop from draft editing to downloadable artifact.
