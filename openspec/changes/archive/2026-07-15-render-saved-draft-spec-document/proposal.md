## Why

The backend can now persist and reload FPGA requirement drafts, but saved drafts are still inert data with no downstream product value. The next step is to let the backend consume a saved draft by identifier and render a standardized requirement document so the project moves from data capture into specification output.

## What Changes

- Add a backend rendering endpoint that loads an already-saved FPGA requirement draft and generates a normalized requirement specification document result.
- Define a deterministic document rendering contract for the first output format, using Markdown as the initial target.
- Extend the frontend workbench so users can request document rendering for a persisted draft and view the generated result.
- Surface clear frontend state for “draft must be saved first”, render success, and render failure.
- Keep file export, downloadable attachments, and HDL code generation out of scope for this change.

## Capabilities

### New Capabilities
- `requirement-spec-rendering-api`: Provide a backend API that renders a standardized requirement specification document from a saved FPGA requirement draft.

### Modified Capabilities
- `requirement-form-workbench`: Extend the workbench so users can trigger backend rendering for a persisted draft and inspect the generated document result.

## Impact

- Affects backend API and service code under `backend/` plus frontend files under `src/api/`, `src/stores/`, and `src/views/`.
- Builds directly on the saved-draft persistence contract and draft identifiers established by the current backend integration work.
- Establishes the first output-stage contract that later export and HDL generation flows can build on.
