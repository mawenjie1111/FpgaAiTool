## Why

The system can already render a saved FPGA requirement draft into Markdown for in-page preview, but it still does not provide a formal backend export contract for producing a downloadable deliverable. As long as document export remains only a preview-side concern, downstream review, archival, and delivery workflows lack a stable server-owned output path.

## What Changes

- Add a backend export endpoint that loads a previously saved FPGA requirement draft by identifier and returns a downloadable requirement specification file.
- Reuse the deterministic Markdown rendering flow as the first export payload so preview and export stay aligned.
- Define a formal export response contract for attachment headers, content type, and deterministic filename generation.
- Keep frontend download buttons, PDF/DOCX generation, export history, and validation-gated export behavior out of scope for this change.

## Capabilities

### New Capabilities
- `requirement-spec-export-api`: Provide a backend API that exports a standardized requirement specification file from a saved FPGA requirement draft.

## Impact

- Affects backend API and service code under `backend/`.
- Builds on the existing saved-draft persistence contract and the Markdown rendering capability already used for preview.
- Establishes a formal file-oriented output contract that later frontend download UX and multi-format export flows can reuse.
