## ADDED Requirements

### Requirement: Workbench can request backend validation for a saved draft
The system SHALL allow users to trigger validation for a persisted FPGA requirement draft from the workbench.

#### Scenario: Validation action uses persisted draft identifier
- **WHEN** a user triggers validation for a workbench draft that has already been saved
- **THEN** the frontend requests validation from the backend using the persisted draft identifier and displays the returned result

#### Scenario: Unsaved draft cannot be validated yet
- **WHEN** a user attempts to validate a workbench draft that has not been persisted
- **THEN** the frontend surfaces a clear save-first state instead of issuing a backend validation request

### Requirement: Workbench displays validation results clearly
The system SHALL provide a user-visible validation summary and issue list for the current saved draft.

#### Scenario: Validation success with issues updates the UI
- **WHEN** the backend returns validation results containing warnings or errors
- **THEN** the workbench displays the issue list and summary in a way users can review before continuing

#### Scenario: Validation success with no issues updates the UI
- **WHEN** the backend returns validation results with no issues
- **THEN** the workbench displays a clear valid state

#### Scenario: Validation failure is surfaced to the user
- **WHEN** the backend validation request fails
- **THEN** the workbench surfaces a clear validation failure state rather than silently leaving the user uncertain
