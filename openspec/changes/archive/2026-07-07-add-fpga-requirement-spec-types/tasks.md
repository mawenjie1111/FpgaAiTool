## 1. Type Module Setup

- [x] 1.1 Create dedicated FPGA requirement type file(s) under `src/types/` without folding the new model into `starter.ts`.
- [x] 1.2 Define shared constrained choice types for reviewed domain values such as HDL target, vendor, reset style, direction, optimization goal, and verification priority.

## 2. Domain Model Implementation

- [x] 2.1 Implement the normalized `FPGARequirementSpec` top-level sections and required sub-models based on `fpga-requirement-spec-v1.md`.
- [x] 2.2 Implement draft-oriented type models for incomplete editing state that remain distinct from the normalized specification.
- [x] 2.3 Add named exports for the requirement domain types so future stores, views, and utilities can import a shared contract from `src/types/`.

## 3. Alignment and Verification

- [x] 3.1 Cross-check the implemented required and optional properties against the v1 field inventory in `fpga-requirement-spec-v1.md`.
- [x] 3.2 Review the resulting type layout to confirm repeated structures use dedicated named models instead of untyped object literals.
- [x] 3.3 Run the project's TypeScript verification step and fix any type-level integration issues introduced by the new domain model.
