## Context

The system can already persist FPGA requirement drafts and render them into Markdown specifications, but there is still no explicit quality gate between draft authoring and downstream output. Without validation, incomplete or inconsistent draft content can be saved, rendered, and eventually used for later generation stages without clear user feedback.

This change spans backend and frontend layers. The backend needs deterministic validation logic and a structured result contract, while the frontend workbench needs a way to request validation and present actionable issues to users in context.

## Goals / Non-Goals

**Goals:**
- Add a backend API that validates a saved draft and returns structured issues.
- Distinguish between blocking errors and non-blocking warnings.
- Surface validation results in the workbench so users can understand what must be fixed before continuing.
- Keep validation deterministic and based on persisted draft content.

**Non-Goals:**
- Introduce automatic field correction or one-click fixes.
- Add advanced HDL semantic analysis or toolchain-aware checks.
- Validate unsaved transient frontend state directly in the backend.
- Build a generic rule authoring engine in this change.

## Decisions

### Validate saved drafts by draft identifier

Validation should operate on persisted drafts rather than raw transient frontend state so the result is reproducible and can be used consistently by later export or generation workflows.

Alternatives considered:
- Validate raw frontend payload directly: faster loop, but weaker traceability and inconsistent with the persistence boundary already established.
- Support both raw payload and saved IDs immediately: broader API surface without a clear first-iteration need.

### Return structured issues with severity, path, and message

The backend should return a validation envelope that includes an overall summary plus individual issues containing severity, field path, and human-readable text. This is the minimum structure needed for the frontend to present meaningful results and later support richer UI mapping.

Alternatives considered:
- Return only a boolean valid/invalid flag: too little detail for users to correct drafts.
- Return only plain text paragraphs: human-readable, but harder for the frontend to organize or target specific fields.

### Start with deterministic rule-based validation in backend code

The first validation layer should be implemented as explicit backend checks for required sections, required fields, and a few basic consistency relationships such as “testbench required implies scenarios should exist.” This keeps the behavior testable and stable.

Alternatives considered:
- Reuse frontend field definitions directly as the sole validation source: useful for some checks, but insufficient for cross-field and business-level rules.
- Introduce a generalized validation DSL: excessive complexity for the current project stage.

### Present validation results inline in the workbench workflow

Users should be able to run validation from the current workbench and inspect results without leaving the editing screen. A compact summary plus issue list is sufficient for the first version.

Alternatives considered:
- Separate validation page: more navigation overhead for a core iterative action.
- Backend-only validation with no frontend visualization: technically useful, but it would not improve the user editing loop enough.

## Risks / Trade-offs

- [Validation rules may drift from the evolving draft schema] -> Keep the first ruleset small and explicit, and update it alongside draft schema changes.
- [Too many warnings can reduce signal] -> Start with a limited set of high-value checks and reserve warnings for meaningful guidance.
- [Validation on saved drafts requires an extra save step] -> Make the save-first requirement explicit in the UI and reuse the existing draft ID model.
- [Users may expect field-level highlighting immediately] -> Return field paths now, and defer richer field highlighting UX to a follow-up change if needed.

## Migration Plan

Implementation should extend the backend with a validation service and one validation endpoint, without changing current persistence or rendering endpoints. The frontend can add validation actions and result panels while preserving the existing editing, save, and render flows.

Rollback is straightforward because validation adds a new advisory capability rather than replacing existing workflows.

## Open Questions

- Should the first version block document rendering when blocking validation errors exist, or only display the issues?
- Which rules should be classified as warnings rather than errors in the first iteration?
- Do we want field-path-aware highlighting in the editor immediately after the first validation version lands?
