## Context

The current draft schema and form configuration were designed for the first end-to-end workflow, but they now need to absorb a clearer FPGA-oriented authoring model from `opt.md`. The requested changes are not just label tweaks: they alter interface semantics, add new conditional sections, and remove at least one previously editable field from the main flow.

Because the project already supports persistence, preview rendering, validation planning, and export, this schema revision must be designed as a coordinated evolution rather than a purely visual adjustment.

## Goals / Non-Goals

**Goals:**
- Simplify module identity by removing module-title authoring from the main workflow.
- Enrich interface modeling with reference clock, primary-clock logic constraint, and gated-signal fields.
- Add the reset-style choice for “synchronous reset, asynchronous release”.
- Shift user-facing terminology from “port” to “signal”.
- Add top-level IP-usage modeling with conditional details.
- Keep old saved drafts readable during the transition.

**Non-Goals:**
- Redesign the entire workbench layout or replace the configuration-driven field system.
- Add HDL code generation in this change.
- Introduce a generic schema-migration engine.
- Add advanced IP catalog integration or vendor-library lookup.

## Decisions

### Treat this as a schema evolution, not only a UI text update

Several requested changes affect persisted meaning, not just labels. Reference clocks, gated signals, and IP usage need dedicated fields in the draft model, and downstream rendering must understand them. The change should therefore revise the shared requirement schema, not only the displayed labels.

Alternatives considered:
- Only change user-facing labels and keep the old underlying schema untouched: smaller implementation cost, but it would leave the saved data structure misleading and harder to extend.

### Keep module name as the primary authoring identifier and deprecate module title

The workbench should stop requiring or editing a separate module-title field in the main flow. Module name becomes the primary module identity field, while existing older drafts that still contain `basic.title` should remain readable during transition.

Alternatives considered:
- Keep both module name and module title: more flexible, but it preserves the redundancy the user explicitly asked to remove.

### Introduce signal-oriented interface modeling with compatibility for legacy `ports`

The revised schema should use signal-oriented terminology in user-facing flows and downstream outputs. However, older saved drafts may still use `interfaces.ports`, so implementation should read legacy data and normalize it into the revised signal-oriented structure when drafts are loaded or re-saved.

Alternatives considered:
- Preserve `ports` everywhere and only relabel the UI: easier initially, but weaker long-term model quality.
- Hard-break old drafts immediately: cleaner schema, but too disruptive for an already persisted system.

### Model gated signal as an explicit interface concern

The gated-signal field should not be buried inside free-form behavior text. It needs a dedicated structure with at least signal name, active level, and intent so later rendering, validation, and generation stages can reason about it.

Alternatives considered:
- Ask users to describe gating in prose only: insufficiently structured for later downstream use.

### Add IP usage as a top-level conditional section

IP-core usage should be represented at the same workflow level as other major authoring areas. The first version should include an enable/disable decision plus a repeatable list of IP entries with name and purpose.

Alternatives considered:
- Put IP usage inside behavior notes: too buried and weakly structured.
- Support only a single IP field: too restrictive for practical FPGA modules.

### Extend render/export expectations with the revised schema

Rendered requirement documents should use the revised field vocabulary and expose the new structured content where available. Otherwise the form schema and exported/previewed document would diverge.

Alternatives considered:
- Defer rendering changes to a later change: lower immediate scope, but it would knowingly create output drift after the schema update.

## Risks / Trade-offs

- [Existing saved drafts use older fields such as `basic.title` and `interfaces.ports`] -> Preserve backward-read compatibility and normalize during load/save flows.
- [Schema evolution touches both frontend and backend] -> Keep the new fields explicit and localized instead of attempting a broad redesign.
- [Changing terminology from port to signal can create partial migration confusion] -> Apply the new terminology consistently in the workbench and rendered document.
- [IP usage may grow beyond the first simple model] -> Start with enable flag plus repeatable items, which is structured without overcommitting to a vendor catalog.

## Migration Plan

Implementation should revise the shared TypeScript models, form configuration, and relevant render/export logic together. Existing drafts should remain loadable even if they use the old field layout. Where practical, legacy data should be normalized into the revised structure when re-saved.

Rollback is possible but would require restoring the old field assumptions in both form and render layers, so implementation should keep compatibility logic explicit and isolated.

## Open Questions

- Should the revised signal-oriented schema use a new persisted field name immediately, or should the first implementation keep a compatibility alias for one release cycle?
- Do we want IP usage to capture vendor/category metadata in addition to name and purpose, or is name-plus-purpose enough for the first revision?
- Should the primary-clock logic-constraint field remain free-form text, or do we eventually want a constrained structure for timing assumptions?
