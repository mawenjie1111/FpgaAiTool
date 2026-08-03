## MODIFIED Requirements

### Requirement: Normalized FPGA requirement specification types
The system SHALL provide a concrete TypeScript `FPGARequirementSpec` model that mirrors the reviewed requirement sections and the current optimized authoring schema.

#### Scenario: Top-level structure includes IP usage
- **WHEN** a developer inspects the requirement type definitions after the schema revision
- **THEN** the normalized specification model includes typed sections for `meta`, `basic`, `platform`, `interfaces`, `parameters`, `behavior`, `performance`, `verification`, `ipUsage`, and `generation`

#### Scenario: Module identity is no longer modeled as two required authoring fields
- **WHEN** a developer compares the revised type definitions against the updated field inventory
- **THEN** module name remains the primary module identity field and module title is not required as part of the revised authoring contract

### Requirement: Supporting sub-models and constrained domain value types
The system SHALL define dedicated TypeScript sub-models and constrained choice types for revised FPGA requirement concepts instead of collapsing them into untyped objects or free-form strings.

#### Scenario: Revised interface concepts have named models
- **WHEN** a developer inspects the interface-related type definitions
- **THEN** the type layer provides dedicated models for reference clock, signal-oriented interface items, gated signal, and IP-usage entries

#### Scenario: Revised reset-style choices remain typed consistently
- **WHEN** a developer inspects the reset-style field definitions
- **THEN** the constrained type includes the new “synchronous reset, asynchronous release” option rather than falling back to unrestricted strings

### Requirement: Draft editing model for incomplete form state
The system SHALL provide a draft-oriented TypeScript model that supports incomplete authoring under the revised schema while remaining readable for older saved drafts during transition.

#### Scenario: Revised draft state supports conditional IP usage
- **WHEN** a developer types a partially completed draft that enables IP usage
- **THEN** the draft model can represent the enable flag and unfinished IP entry details without requiring the entire normalized specification to be complete

#### Scenario: Legacy draft content remains representable during transition
- **WHEN** a previously saved draft still contains older module-title or port-oriented data
- **THEN** the draft layer can represent or normalize that legacy content without making the revised workbench unusable
