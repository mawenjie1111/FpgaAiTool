# fpga-requirement-type-models

## Purpose

Define the shared TypeScript domain contract for normalized FPGA requirement specifications and editable draft state so frontend requirement workflows can build on a stable model.

## Requirements

### Requirement: Normalized FPGA requirement specification types
The system SHALL provide a concrete TypeScript `FPGARequirementSpec` model that mirrors the reviewed requirement sections and the current optimized authoring schema.

#### Scenario: Top-level structure matches the reviewed model
- **WHEN** a developer inspects the requirement type definitions
- **THEN** the normalized specification model includes typed sections for `meta`, `basic`, `platform`, `interfaces`, `parameters`, `behavior`, `performance`, `verification`, and `generation`

#### Scenario: Top-level structure includes IP usage
- **WHEN** a developer inspects the requirement type definitions after the schema revision
- **THEN** the normalized specification model includes typed sections for `meta`, `basic`, `platform`, `interfaces`, `parameters`, `behavior`, `performance`, `verification`, `ipUsage`, and `generation`

#### Scenario: Module identity is no longer modeled as two required authoring fields
- **WHEN** a developer compares the revised type definitions against the updated field inventory
- **THEN** module name remains the primary module identity field and module title is not required as part of the revised authoring contract

#### Scenario: Required and optional fields remain distinguishable
- **WHEN** a developer compares the TypeScript definitions against the reviewed v1 field inventory
- **THEN** required fields are represented as required properties and optional v1 fields are not forced as mandatory in the normalized model

### Requirement: Supporting sub-models and constrained domain value types
The system SHALL define dedicated TypeScript sub-models and constrained choice types for revised FPGA requirement concepts instead of collapsing them into untyped objects or free-form strings.

#### Scenario: Repeated structures have named sub-models
- **WHEN** a developer inspects port, parameter, corner-case, verification-scenario, and assertion modeling
- **THEN** the type layer provides dedicated named types for those repeated structures

#### Scenario: Revised interface concepts have named models
- **WHEN** a developer inspects the interface-related type definitions
- **THEN** the type layer provides dedicated models for reference clock, signal-oriented interface items, gated signal, and IP-usage entries

#### Scenario: Constrained fields are typed consistently
- **WHEN** a developer inspects fields such as HDL target, vendor, reset style, optimization goal, direction, and priority
- **THEN** those fields are represented using explicit TypeScript constrained choice types rather than unrestricted `string`

#### Scenario: Revised reset-style choices remain typed consistently
- **WHEN** a developer inspects the reset-style field definitions
- **THEN** the constrained type includes the new synchronous reset, asynchronous release option rather than falling back to unrestricted strings

#### Scenario: Gated semantics are modeled on signal items
- **WHEN** a developer inspects the interface-related type definitions after this schema revision
- **THEN** each signal item can represent whether it is a gated signal, its gated active level, and its gated-purpose description without depending on a standalone `interfaces.gatedSignal` object

### Requirement: Draft editing model for incomplete form state
The system SHALL provide a draft-oriented TypeScript model that supports incomplete authoring under the revised schema while remaining readable for older saved drafts during transition.

#### Scenario: Draft state allows incomplete sections
- **WHEN** a developer types a partially completed form state object
- **THEN** the draft model allows unfinished sections and missing fields that would not yet satisfy the normalized specification

#### Scenario: Draft and normalized models are distinguishable
- **WHEN** a developer reads the exported domain types
- **THEN** the type layer makes it clear which model represents editable draft state and which model represents the normalized requirement specification

#### Scenario: Revised draft state supports conditional IP usage
- **WHEN** a developer types a partially completed draft that enables IP usage
- **THEN** the draft model can represent the enable flag and unfinished IP entry details without requiring the entire normalized specification to be complete

#### Scenario: Legacy draft content remains representable during transition
- **WHEN** a previously saved draft still contains older module-title or port-oriented data
- **THEN** the draft layer can represent or normalize that legacy content without making the revised workbench unusable

#### Scenario: Legacy standalone gated-signal content remains readable during transition
- **WHEN** a previously saved draft still contains `interfaces.gatedSignal`
- **THEN** the draft layer can represent or normalize that legacy content without making the revised workbench unusable

### Requirement: Reusable type organization for frontend consumers
The system SHALL organize the FPGA requirement domain types under `src/types/` so future stores, views, and utilities can import a shared contract without depending on starter/demo-only interfaces.

#### Scenario: Requirement types are discoverable from the type layer
- **WHEN** a developer looks for the FPGA requirement domain model in the repository
- **THEN** the model is exposed from dedicated requirement-focused type file(s) under `src/types/`

#### Scenario: Starter types are not the only domain contract
- **WHEN** future requirement-related code is added to the frontend
- **THEN** it can import requirement-specific types without reusing unrelated starter display interfaces
