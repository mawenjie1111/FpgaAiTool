## MODIFIED Requirements

### Requirement: Supporting sub-models and constrained domain value types
The system SHALL define dedicated TypeScript sub-models and constrained choice types for revised FPGA requirement concepts instead of collapsing them into untyped objects or free-form strings.

#### Scenario: Gated semantics are modeled on signal items
- **WHEN** a developer inspects the interface-related type definitions after this schema revision
- **THEN** each signal item can represent whether it is a gated signal, its gated active level, and its gated-purpose description without depending on a standalone `interfaces.gatedSignal` object

### Requirement: Draft editing model for incomplete form state
The system SHALL provide a draft-oriented TypeScript model that supports incomplete authoring under the revised schema while remaining readable for older saved drafts during transition.

#### Scenario: Legacy standalone gated-signal content remains readable during transition
- **WHEN** a previously saved draft still contains `interfaces.gatedSignal`
- **THEN** the draft layer can represent or normalize that legacy content without making the revised workbench unusable
