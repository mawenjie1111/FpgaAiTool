# fpga-requirement-type-models

## Purpose

Define the shared TypeScript domain contract for normalized FPGA requirement specifications and editable draft state so frontend requirement workflows can build on a stable model.

## Requirements

### Requirement: Normalized FPGA requirement specification types
The system SHALL provide a concrete TypeScript `FPGARequirementSpec` model that mirrors the reviewed v1 requirement sections and preserves required versus optional fields according to `fpga-requirement-spec-v1.md`.

#### Scenario: Top-level structure matches the reviewed model
- **WHEN** a developer inspects the requirement type definitions
- **THEN** the normalized specification model includes typed sections for `meta`, `basic`, `platform`, `interfaces`, `parameters`, `behavior`, `performance`, `verification`, and `generation`

#### Scenario: Required and optional fields remain distinguishable
- **WHEN** a developer compares the TypeScript definitions against the reviewed v1 field inventory
- **THEN** required fields are represented as required properties and optional v1 fields are not forced as mandatory in the normalized model

### Requirement: Supporting sub-models and constrained domain value types
The system SHALL define dedicated TypeScript sub-models and constrained choice types for repeated FPGA requirement concepts instead of collapsing them into untyped objects or free-form strings.

#### Scenario: Repeated structures have named sub-models
- **WHEN** a developer inspects port, parameter, corner-case, verification-scenario, and assertion modeling
- **THEN** the type layer provides dedicated named types for those repeated structures

#### Scenario: Constrained fields are typed consistently
- **WHEN** a developer inspects fields such as HDL target, vendor, reset style, optimization goal, direction, and priority
- **THEN** those fields are represented using explicit TypeScript constrained choice types rather than unrestricted `string`

### Requirement: Draft editing model for incomplete form state
The system SHALL provide a draft-oriented TypeScript model that supports incomplete FPGA requirement authoring without requiring all normalized specification fields to be present.

#### Scenario: Draft state allows incomplete sections
- **WHEN** a developer types a partially completed form state object
- **THEN** the draft model allows unfinished sections and missing fields that would not yet satisfy the normalized specification

#### Scenario: Draft and normalized models are distinguishable
- **WHEN** a developer reads the exported domain types
- **THEN** the type layer makes it clear which model represents editable draft state and which model represents the normalized requirement specification

### Requirement: Reusable type organization for frontend consumers
The system SHALL organize the FPGA requirement domain types under `src/types/` so future stores, views, and utilities can import a shared contract without depending on starter/demo-only interfaces.

#### Scenario: Requirement types are discoverable from the type layer
- **WHEN** a developer looks for the FPGA requirement domain model in the repository
- **THEN** the model is exposed from dedicated requirement-focused type file(s) under `src/types/`

#### Scenario: Starter types are not the only domain contract
- **WHEN** future requirement-related code is added to the frontend
- **THEN** it can import requirement-specific types without reusing unrelated starter display interfaces
