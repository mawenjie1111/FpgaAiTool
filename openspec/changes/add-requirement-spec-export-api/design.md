## Context

The project already supports rendering a saved FPGA requirement draft into Markdown for preview, but preview is not the same thing as export. A formal export flow should be server-owned, reproducible from persisted data, and explicitly shaped as a downloadable artifact rather than an in-page JSON rendering response.

This change is intentionally backend-scoped. The immediate goal is to formalize the export contract first, so later frontend UX can call a stable endpoint instead of inventing its own client-side file-generation behavior.

## Goals / Non-Goals

**Goals:**
- Add a dedicated backend export endpoint for a persisted FPGA requirement draft.
- Return the first exported artifact as a downloadable Markdown attachment.
- Reuse the existing deterministic render logic so preview and export content stay aligned.
- Define deterministic filename generation and standard attachment headers.

**Non-Goals:**
- Add frontend download buttons or workbench export UI in this change.
- Add PDF, DOCX, ZIP, or batch export support.
- Persist exported files on the server as long-lived artifacts.
- Block export when validation warnings or errors exist.

## Decisions

### Provide a dedicated export endpoint instead of reusing the preview render response

Preview rendering and formal export serve different purposes. The existing render endpoint returns structured JSON for UI preview, while export should return a downloadable file response with attachment headers. Keeping them separate avoids overloading the preview contract and makes the export path clearer for later consumers.

Alternatives considered:
- Reuse the existing render endpoint and let the frontend convert JSON into a file: fast, but not a formal backend-owned export capability.
- Add a mode flag to the render endpoint: possible, but it couples preview and download semantics into one route and makes behavior less explicit.

### Reuse the existing Markdown render service as the export content source

The export path should call into the same deterministic Markdown rendering logic already used for preview. That avoids template drift and keeps preview output and exported file content consistent.

Alternatives considered:
- Create a second export-only Markdown template: increases duplication and drift risk.
- Export raw draft JSON instead of rendered Markdown: useful for debugging, but not the requirement-document deliverable this change targets.

### Use GET for the export endpoint

Exporting a saved draft is a retrieval operation over an existing persisted resource, so `GET` is the clearest first contract. It also aligns well with browser download flows and simple client integrations.

Alternatives considered:
- Use `POST` for export: consistent with the existing render endpoint style, but less natural for downloading a representation of an already-saved resource.

### Derive a deterministic sanitized filename from saved draft content with fallback to draft ID

The backend should attempt to build a human-readable filename from stable saved fields such as module name or document title, sanitized for filesystem and header safety. If neither is usable, it should fall back to a draft-ID-based filename so every successful export still has a predictable attachment name.

Alternatives considered:
- Always use draft ID only: stable, but less useful for review and delivery.
- Let the frontend choose the filename: shifts output identity away from the formal backend export contract.

### Do not block export on validation status in the first version

Export should remain available as a formal output endpoint even if a draft has warnings or validation errors. Validation gating can be introduced later once the project defines the exact policy for blocking versus advisory checks.

Alternatives considered:
- Hard-block export when validation fails: potentially useful later, but it couples this backend export contract to a policy that has not yet been finalized.

## Risks / Trade-offs

- [Preview and export may drift if rendering logic forks later] -> Reuse the same render service and keep export as a thin file-response layer.
- [Filename derivation can become inconsistent across future formats] -> Centralize filename generation so later PDF/DOCX exports can reuse the same naming rules.
- [Users may expect frontend download UX immediately] -> Keep UI out of scope now and expose a clean backend contract first.
- [Exporting invalid drafts may surprise users] -> Preserve validation as a separate quality signal and decide blocking policy in a later change.

## Migration Plan

Implementation should add a new backend endpoint and supporting export helper logic without breaking the existing render-preview flow. Existing clients of `/render-spec` continue to work unchanged, while new consumers can opt into `/export-spec`.

Rollback is straightforward because export adds a new read-only capability without modifying persistence behavior or the current preview contract.

## Open Questions

- Should a later frontend change call the export endpoint directly through browser navigation or through a fetch-and-download flow?
- Do we want the eventual export API to expose multiple formats through query parameters, content negotiation, or separate routes?
- Should a future version attach validation summary metadata alongside the exported document or keep export purely file-oriented?
