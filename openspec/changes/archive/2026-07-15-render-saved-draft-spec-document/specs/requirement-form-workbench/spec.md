## ADDED Requirements

### Requirement: Workbench can request backend document rendering for a saved draft
The system SHALL allow users to trigger requirement document rendering from the workbench for a persisted FPGA requirement draft.

#### Scenario: Render action uses current saved draft identifier
- **WHEN** a user triggers document rendering for a workbench draft that has already been saved
- **THEN** the frontend requests rendering from the backend using the persisted draft identifier and displays the returned result

#### Scenario: Unsaved draft cannot be rendered yet
- **WHEN** a user attempts to render a workbench draft that has not been persisted
- **THEN** the frontend surfaces a clear save-first state instead of issuing a backend render request

### Requirement: Workbench can display the rendered document result
The system SHALL provide a user-visible preview of the rendered requirement document returned by the backend.

#### Scenario: Render success updates preview content
- **WHEN** the backend returns a successful render response
- **THEN** the workbench updates its preview area with the returned Markdown document content

#### Scenario: Render failure is surfaced to the user
- **WHEN** the backend render request fails
- **THEN** the workbench surfaces a clear render failure state rather than silently leaving the preview ambiguous
