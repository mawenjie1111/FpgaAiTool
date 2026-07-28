## Why

The project already has a reviewed FPGA requirement field inventory and a concrete TypeScript draft/spec model, but it still lacks the configuration layer that tells the frontend how to edit that data. A dedicated `FieldDefinition` model is needed now so future forms can be driven by stable configuration instead of hard-coded page logic.

## What Changes

- Add a first-class `FieldDefinition` design for configuring FPGA requirement form rendering against `FPGARequirementDraft`.
- Define a hierarchical form configuration structure built from form, section, group, and field concepts.
- Define discriminated field types for the first supported UI controls such as text, number, boolean, select, and list.
- Define lightweight field rules for visibility and disabled state without introducing a full validation or low-code engine.
- Establish how list-style field definitions describe repeated sub-forms such as ports, parameters, and verification scenarios.
- Keep full form rendering, document preview, and runtime validation implementation out of scope for this change unless needed to prove the configuration layer compiles and can be imported.

## Capabilities

### New Capabilities
- `field-definition-form-models`: Provide reusable TypeScript models and baseline configuration structure for form definitions that edit FPGA requirement drafts.

### Modified Capabilities

None.

## Impact

- Affects `src/types/` as the main modeling surface and likely adds requirement-form configuration modules under the frontend source tree.
- Creates the bridge between the existing FPGA requirement domain model and later form/store/view implementation.
- Reduces the risk of scattering form structure, labels, control selection, and repeated list behavior across ad hoc page code.
