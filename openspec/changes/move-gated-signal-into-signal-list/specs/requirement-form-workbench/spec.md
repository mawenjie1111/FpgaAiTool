## MODIFIED Requirements

### Requirement: Workbench reflects the optimized module and interface field set
The system SHALL expose the revised authoring field set through the requirement workbench, including the signal-centric gated model.

#### Scenario: Standalone gated-signal group is removed
- **WHEN** a user edits interface-related content in the revised workbench
- **THEN** the workbench no longer provides a separate interface-level gated-signal editor

#### Scenario: Gated fields are edited inside signal items
- **WHEN** a user edits a signal definition and marks that signal as gated
- **THEN** the workbench provides conditional fields within that signal item for gated active level and gated-purpose description
