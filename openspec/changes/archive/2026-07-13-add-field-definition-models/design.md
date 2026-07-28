## Context

The project now has two important pieces in place: a reviewed FPGA requirement field inventory in `fpga-requirement-spec-v1.md` and a concrete TypeScript domain model for `FPGARequirementSpec` and `FPGARequirementDraft`. What is still missing is the configuration layer that tells the frontend how to render and organize draft editing without hard-coding labels, control selection, repeated list behavior, and section structure directly into page components.

This change is architectural because it introduces a reusable form-definition model that future stores, views, and preview workflows will depend on. If the project skips this layer, the form UI will likely grow as ad hoc page-specific logic and become harder to evolve as FPGA requirement sections expand.

## Goals / Non-Goals

**Goals:**
- Define a reusable `FieldDefinition` type system that binds to `FPGARequirementDraft`.
- Define a hierarchical form-definition structure based on form, section, group, and field concepts.
- Support the first required field kinds for the FPGA requirement workflow: text, number, boolean, select, and list.
- Support repeated sub-form configuration for structures such as ports, parameters, corner cases, and verification scenarios.
- Provide a lightweight rule model for visibility and disabled state without coupling it to full validation logic.

**Non-Goals:**
- Implement the full requirement form UI or document preview in this change.
- Build a general-purpose low-code engine or JSON-schema replacement.
- Encode all business validation rules into the field-definition layer.
- Provide advanced field kinds such as code editors, file uploads, or arbitrary expression builders in the first pass.

## Decisions

### Bind form definitions to the draft model, not the normalized specification

Field definitions should target `FPGARequirementDraft` because forms must be able to represent incomplete user input. The normalized `FPGARequirementSpec` remains the post-processing target, while the configuration layer describes how to edit draft state.

Alternatives considered:
- Binding directly to `FPGARequirementSpec`: cleaner at first glance, but too strict for partial form input.
- Making the configuration layer data-model agnostic: more generic, but less useful for the concrete workflow already being designed.

### Model form configuration as a hierarchy of form -> section -> group -> field

The page flow already maps naturally to requirement sections such as basic info, interfaces, behavior, and verification. A tree-shaped configuration matches how the frontend will likely render steps and logical blocks, while still allowing repeated list fields inside groups.

Alternatives considered:
- Flat global field registry: simpler storage, but weak for page grouping and repeated structures.
- Configuration generated directly from the requirement type file: less duplication, but too implicit and harder to review during early product design.

### Use discriminated unions for field kinds

Each supported control type should have a dedicated shape with a shared base and kind-specific properties. This keeps the configuration explicit and prevents oversized, weakly-typed field objects that try to describe every possible input kind at once.

Alternatives considered:
- One broad interface with many optional properties: easier to start, but harder to validate mentally and easier to misuse.
- Separate non-overlapping config files with no shared base: more isolated, but loses consistency for shared metadata such as labels, paths, descriptions, and rule hooks.

### Treat repeated structures as list fields with nested field definitions

Repeated FPGA structures such as `interfaces.ports` and `verification.scenarios` should be modeled as `list` field definitions that own nested item field definitions. This reflects the actual editing experience more accurately than assuming everything is a table column and allows future rendering flexibility.

Alternatives considered:
- Table-only configuration: too rigid for richer repeated inputs such as multiline descriptions or grouped sub-fields.
- Separate dedicated per-list model types unrelated to field definitions: more explicit, but duplicates too much of the same configuration language.

### Keep rule support intentionally lightweight in the first version

The first pass only needs visibility and disabled conditions for straightforward interactions such as revealing scenario fields when testbench generation is enabled. A small condition model is enough for this stage and avoids turning the change into a rule engine project.

Alternatives considered:
- No rule support at all: simpler, but likely too limiting even for the first requirement workflow.
- Full expression evaluation language: flexible, but disproportionate to the current product stage.

## Risks / Trade-offs

- [Field definitions duplicate some knowledge already present in the requirement type model] -> Accept the duplication because the UI configuration layer and business model serve different purposes.
- [Relative versus absolute field paths may become confusing in repeated list items] -> Document the rule clearly: top-level fields use absolute draft paths and list item sub-fields use paths relative to the list item.
- [A lightweight rule model may not cover future dynamic UX needs] -> Start small and evolve with actual workflows instead of speculating up front.
- [Keeping rendering out of scope may delay feedback on ergonomics] -> Include a minimal implementation target that proves the models compile and can be imported by later UI work.

## Migration Plan

Implementation should add dedicated field-definition types under `src/types/` and, if needed, add a small starter configuration module for the FPGA requirement workflow. Existing starter/demo content can remain intact, and no existing UI logic needs to migrate immediately because the form workflow has not yet been built.

Later changes can layer stores, rendering helpers, and views on top of the same configuration contract. Rollback risk is low because the new field-definition layer is additive and does not replace the existing domain model.

## Open Questions

- Should list item definitions eventually support UI-only row identifiers, or should that remain a store concern?
- Should field paths remain plain strings in the first version, or is there value in adding stronger path typing later?
- Should the first implementation include a baseline FPGA requirement form configuration file, or only the reusable configuration types?
