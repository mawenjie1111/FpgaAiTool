## Context

The frontend currently mixes two different identities: a starter-template overview page that explains stack readiness and source layout, and a growing FPGA requirement workbench that users are expected to interact with. Most of the visible copy is still English, including shell navigation, home-page messaging, and the requirement form definition that powers section titles, field labels, placeholders, option labels, and repeated-item actions.

This change is cross-cutting because the visible UI copy is sourced from several places: route views, app-level store content, starter API fixtures, and the configuration-driven FPGA requirement form definition. At the same time, the underlying requirement draft model and field binding paths must remain stable so current editing behavior is preserved.

## Goals / Non-Goals

**Goals:**
- Remove starter-facing project-structure and stack-validation content from the visible frontend UI.
- Reframe the shell and route content so the product reads as an FPGA requirement authoring tool.
- Convert visible English UI copy in the shell, pages, and requirement form configuration into Chinese.
- Preserve the existing routing structure, field binding paths, and `FPGARequirementDraft` data model.

**Non-Goals:**
- Introduce a full internationalization framework or runtime language switching.
- Change the underlying FPGA requirement schema, field IDs, or TypeScript domain types.
- Implement new workflow stages such as document preview, export, or code generation in this change.
- Redesign the workbench interaction model beyond the copy and structural simplifications needed for this iteration.

## Decisions

### Use direct Chinese display copy instead of adding i18n infrastructure

The current product direction is single-locale and internal-facing, so adding an i18n framework would increase complexity without solving an immediate problem. We should translate the existing visible copy in-place across views, stores, fixture data, and form configuration.

Alternatives considered:
- Add Vue i18n now: flexible later, but unnecessary overhead for the current single-language scope.
- Keep English config and translate only the outer shell: faster, but would leave the workbench inconsistent and incomplete.

### Keep the requirement data model and field paths unchanged

The workbench already depends on configuration-driven field paths such as `meta.documentTitle` and `interfaces.ports`. These bindings should remain stable so localization only changes labels, descriptions, placeholders, and option text rather than touching the draft data shape.

Alternatives considered:
- Rename field keys into Chinese: visually appealing in code, but it would create avoidable migration work and risk regressions across the draft store and utilities.
- Add a parallel label-mapping layer: workable, but redundant because the form definition already owns the display metadata.

### Simplify the home route into product guidance instead of starter diagnostics

The current home page contains source layout and starter workflow messaging that was useful during scaffolding but distracts from the actual FPGA requirement workflow. The home route should remain, but its content should become a concise Chinese landing page that explains the product purpose and routes users toward the workbench.

Alternatives considered:
- Remove the home route entirely and redirect to the workbench: simpler, but less flexible for future dashboard or recent-project content.
- Keep the starter content and only translate it: accurate translation, but still exposes implementation-oriented details to end users.

### Centralize localization updates in the existing content sources

The shell copy belongs in `src/App.vue` and `src/stores/app.ts`, the home-page messaging belongs in `src/views/HomeView.vue` and `src/api/starter.ts`, and form-specific copy belongs in `src/config/forms/fpga-requirement-form.ts`. Updating the existing sources keeps responsibility boundaries clear and avoids scattering presentation overrides across multiple rendering components.

Alternatives considered:
- Hard-code translated text inside render components: quick, but harder to maintain and reuse.
- Add a new translation helper layer for each field: more abstraction than the current project needs.

## Risks / Trade-offs

- [Direct string replacement may miss isolated English labels] -> Review shell, home view, workbench view, form definition, and repeated-item controls together as one acceptance pass.
- [Removing starter-facing content may also remove useful developer context] -> Keep developer-oriented structure in code and docs, but stop showing it in the user-facing UI.
- [Chinese localization may create copy-length and layout pressure] -> Favor concise wording and verify group headers, buttons, tags, and sidebar labels in the workbench layout.
- [Single-locale implementation may need refactoring later if multilingual support is required] -> Keep translations colocated with their current content source so future extraction remains straightforward.

## Migration Plan

Implementation can be delivered as a frontend-only change without data migration because the requirement draft structure and binding paths remain unchanged. The rollout consists of updating visible copy, simplifying the home page content, and lightly polishing layout where Chinese text requires better spacing.

If the new UI wording proves insufficient, rollback is straightforward because the change is presentation-layer only and does not alter stored draft semantics.

## Open Questions

- Should the home route become a lightweight product dashboard later, or remain only as a landing/introduction page?
- Do we want domain option values such as `input` and `output` to stay English in stored data while showing only Chinese labels in the UI?
- Should a later change introduce a document-preview page as the default “next step” call to action after the workbench is localized?
