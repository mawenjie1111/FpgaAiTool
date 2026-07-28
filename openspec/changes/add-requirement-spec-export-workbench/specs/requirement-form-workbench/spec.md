## ADDED Requirements

### Requirement: Workbench can export a requirement specification file from a saved draft
The system SHALL allow users to trigger requirement document export from the workbench for a persisted FPGA requirement draft.

#### Scenario: Export action uses current saved draft identifier
- **WHEN** a user triggers document export for a workbench draft that has already been saved and has no unsaved edits
- **THEN** the frontend requests export from the backend using the persisted draft identifier and starts a local file download from the returned response

#### Scenario: Unsaved draft cannot be exported yet
- **WHEN** a user attempts to export a workbench draft that has not been persisted
- **THEN** the frontend surfaces a clear save-first state instead of issuing a backend export request

#### Scenario: Dirty draft cannot export stale content
- **WHEN** a user attempts to export a workbench draft that has unsaved edits after the latest persistence
- **THEN** the frontend surfaces a clear save-latest-first state instead of exporting stale content from the backend

### Requirement: Workbench surfaces export progress and failures clearly
The system SHALL provide explicit UI feedback for export-in-progress, export success, and export failure states.

#### Scenario: Export in progress updates the UI
- **WHEN** the frontend is waiting for the backend export response
- **THEN** the workbench reflects that export is in progress so users do not trigger duplicate downloads blindly

#### Scenario: Export failure is surfaced to the user
- **WHEN** the backend export request fails or the browser-side download flow cannot be completed
- **THEN** the workbench surfaces a clear export failure state rather than silently doing nothing
