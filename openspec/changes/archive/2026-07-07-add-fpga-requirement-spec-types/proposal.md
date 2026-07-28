## Why

The frontend scaffold currently only contains starter display types and does not yet have a stable domain model for FPGA requirement authoring. Converting `fpga-requirement-spec-v1.md` into concrete TypeScript types is the right next step because stores, forms, validation, preview rendering, and later generation logic all need a shared contract.

## What Changes

- Add a first-class TypeScript type design for `FPGARequirementSpec v1` based on the documented field inventory in `fpga-requirement-spec-v1.md`.
- Define the normalized specification model, supporting sub-models, and constrained union types/enums for common FPGA requirement concepts.
- Define a draft-oriented editing model so incomplete form state can be represented separately from the normalized specification.
- Establish type organization conventions in `src/types/` so future stores, views, and utilities can import a stable domain contract instead of using starter placeholders.
- Keep validation logic, document rendering, and form implementation out of scope for this change so the type system can be reviewed independently.

## Capabilities

### New Capabilities
- `fpga-requirement-type-models`: Provide concrete TypeScript domain models for FPGA requirement drafts and normalized FPGA requirement specifications.

### Modified Capabilities

None.

## Impact

- Affects `src/types/` as the primary implementation area.
- Creates the type contract that later requirement stores, form configurations, preview generators, and code/document pipelines will depend on.
- Reduces ambiguity around required vs optional FPGA requirement fields before UI and business logic implementation begins.
