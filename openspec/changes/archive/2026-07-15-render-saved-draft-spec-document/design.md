## Context

The project can now capture FPGA requirement drafts in the frontend and persist them through the backend, but persisted drafts are still only stored data. The next missing layer is an output-stage backend workflow that turns a saved draft into a standardized requirement document result the frontend can preview and later export.

This change crosses backend and frontend boundaries. The backend needs a rendering service and API contract built on draft identifiers, while the frontend needs a way to trigger rendering and display the generated document without breaking the current editing workflow.

## Goals / Non-Goals

**Goals:**
- Let the backend load a previously saved draft by identifier and render a requirement specification result.
- Use Markdown as the first output format for the rendered document.
- Expose the rendered document through a backend API and a frontend preview entry point.
- Keep the rendering deterministic and based on the persisted draft contract.

**Non-Goals:**
- Add downloadable file export in this change.
- Generate Verilog, SystemVerilog, or VHDL code in this change.
- Introduce LLM-based document generation or non-deterministic rendering.
- Add multi-format output beyond the first Markdown rendering result.

## Decisions

### Render from a saved draft identifier instead of raw unsaved payload

The backend should operate on persisted drafts, not ad hoc frontend state, so rendering uses a stable saved input and the document result can later be traced back to a known draft record.

Alternatives considered:
- Render directly from the current frontend payload: faster initially, but it bypasses the persistence boundary and weakens reproducibility.
- Support both raw payload and draft ID immediately: broader surface area without a clear need in the first version.

### Use a deterministic template-based Markdown renderer

The first rendering step should map draft sections and known fields into a fixed Markdown structure. This keeps the output predictable, testable, and easy to revise as the requirement schema evolves.

Alternatives considered:
- LLM-based rendering: more flexible prose, but weaker determinism and harder verification for an early-stage system.
- HTML-first rendering: possible later, but Markdown is the more useful base artifact for specs, review, and future export.

### Return a rendering envelope that includes metadata plus Markdown content

The render endpoint should return the draft identifier, output format, rendered timestamp, and Markdown body. This keeps the response usable for frontend preview now and later export/download actions without changing the basic contract.

Alternatives considered:
- Return plain text only: smaller payload, but lacks response context for UI state and future workflows.
- Store rendered documents immediately on the backend: potentially useful later, but unnecessary for the first preview-oriented stage.

### Keep preview integration in the workbench rather than adding a separate route first

Users should be able to save, render, and inspect the document from the same workbench they already use to author the draft. That keeps the interaction loop short and avoids introducing a second route before the preview behavior is proven.

Alternatives considered:
- New dedicated preview route: cleaner separation, but more navigation complexity for the MVP.
- Backend-only rendering with no frontend integration: technically sufficient, but it delays real validation of the rendered output.

## Risks / Trade-offs

- [The first Markdown template may feel rigid] -> Keep the structure simple and deterministic now; refine wording and section composition in later iterations.
- [Rendering from saved drafts requires users to save before previewing] -> Make the frontend state explicit and surface a clear “save first” message.
- [Draft schema changes can force renderer maintenance] -> Centralize rendering logic in one backend service and keep it aligned with the main draft model.
- [Previewing large Markdown in the same workbench may crowd the UI] -> Start with a bounded preview panel and defer full export/download UX to a follow-up change.

## Migration Plan

Implementation should extend the existing backend with a render service and one new endpoint, without changing the current draft persistence endpoints. The frontend can add rendering controls and preview state while preserving the current editing flow.

Because the change adds a new output capability rather than replacing an existing one, rollback is straightforward: the draft save/load workflow remains intact even if document rendering is removed.

## Open Questions

- Should the first render response include section-level structured metadata in addition to the Markdown body?
- Should the preview auto-refresh after every save, or remain a manual action in the first version?
- Do we want the eventual export flow to reuse the same render endpoint response or a separate download-oriented endpoint?
