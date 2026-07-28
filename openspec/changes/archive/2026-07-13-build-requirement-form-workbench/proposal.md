## Why

The project already has the FPGA requirement domain model and the field-definition configuration layer, but users still cannot edit a real requirement draft in the frontend. Building a minimal requirement form workbench is the next critical step because it turns the current type/configuration assets into an actual interactive workflow.

## What Changes

- Add a dedicated FPGA requirement draft store for editable workbench state.
- Add a configuration-driven requirement workbench view that renders sections, groups, and fields from the existing FPGA requirement form definition.
- Add field rendering support for the first required field kinds: text, number, boolean, select, and list.
- Add repeated item editing support for list-backed draft structures such as ports and verification scenarios.
- Add navigation and routing so the requirement workbench is reachable from the frontend application.
- Keep document preview, export, and downstream code generation out of scope for this change so the editing loop can be validated first.

## Capabilities

### New Capabilities
- `requirement-form-workbench`: Provide an interactive FPGA requirement editing workbench backed by draft state and driven by field-definition configuration.

### Modified Capabilities

None.

## Impact

- Affects `src/stores/`, `src/views/`, `src/components/`, `src/utils/`, and router wiring.
- Depends on the existing FPGA requirement type model and field-definition configuration layer already present in the codebase.
- Establishes the first end-to-end editable workflow that later document preview, validation, and generation changes will build upon.
