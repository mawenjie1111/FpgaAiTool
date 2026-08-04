# requirement-form-workbench Specification

## Purpose
TBD - created by archiving change build-requirement-form-workbench. Update Purpose after archive.
## Requirements
### Requirement: Requirement workbench route and shell entry
The system SHALL provide a dedicated FPGA requirement workbench route that is reachable from the frontend application shell.

#### Scenario: Workbench route is registered
- **WHEN** a developer inspects the router configuration
- **THEN** the application includes a dedicated route for the requirement workbench view

#### Scenario: Workbench is reachable from navigation
- **WHEN** a user opens the application shell
- **THEN** the shell provides a navigation path to the requirement workbench view

### Requirement: Editable FPGA requirement draft store
The system SHALL provide a dedicated store for editable FPGA requirement draft state and workbench-specific UI state.

#### Scenario: Draft state is centrally managed
- **WHEN** a workbench field is edited
- **THEN** the updated value is written through a shared draft store rather than view-local ad hoc state

#### Scenario: Workbench state tracks editing context
- **WHEN** a user navigates the requirement workbench
- **THEN** the workbench can maintain state such as the current section or other editor context separately from the shell store

### Requirement: Configuration-driven field rendering
The system SHALL render the workbench from the existing FPGA requirement form definition rather than hard-coding each field directly into the page.

#### Scenario: Sections and groups come from configuration
- **WHEN** the workbench view renders
- **THEN** it organizes the editor using sections and groups derived from the form-definition configuration

#### Scenario: Supported scalar field kinds are rendered
- **WHEN** the workbench encounters text, number, boolean, or select field definitions
- **THEN** it renders matching editable controls for those field kinds

### Requirement: Repeated list field editing
The system SHALL support editing repeated draft structures through list field definitions with nested item fields.

#### Scenario: Users can add repeated items
- **WHEN** a user interacts with a list field such as ports or verification scenarios
- **THEN** the workbench allows adding a new repeated item in draft state

#### Scenario: Nested item fields are editable
- **WHEN** a repeated item is shown in the workbench
- **THEN** the nested item fields defined in configuration can be edited and persisted into the draft store

### Requirement: Path-based draft value updates
The system SHALL support reading and writing nested draft values using the binding paths defined in the field configuration.

#### Scenario: Top-level field paths update nested draft state
- **WHEN** a user edits a scalar field bound to a nested draft path
- **THEN** the corresponding nested draft value is updated without requiring field-specific hard-coded setter logic

#### Scenario: List item relative paths resolve within repeated items
- **WHEN** a user edits a nested field inside a list item
- **THEN** the workbench resolves the relative item field path against the list item and updates the correct repeated value

### Requirement: Workbench can save drafts through the backend
The system SHALL allow users to persist the current FPGA requirement draft from the workbench through the backend draft persistence API.

#### Scenario: First save creates backend draft identity
- **WHEN** a user saves a workbench draft that has not yet been persisted
- **THEN** the frontend creates a backend draft, stores the returned draft identifier in workbench state, and keeps the current draft data aligned with the persisted response

#### Scenario: Later save updates existing backend draft
- **WHEN** a user saves a workbench draft that already has a backend draft identifier
- **THEN** the frontend updates the existing backend draft rather than creating a second copy

### Requirement: Workbench can load persisted drafts
The system SHALL allow users to load an existing FPGA requirement draft from the backend into the current workbench.

#### Scenario: Existing draft is loaded into editable state
- **WHEN** a user provides a persisted draft identifier and requests a load operation
- **THEN** the frontend fetches the backend draft and hydrates the workbench store with the returned draft payload

#### Scenario: Load failure is surfaced to the user
- **WHEN** a user attempts to load a draft identifier that the backend cannot resolve
- **THEN** the workbench surfaces a clear load failure state instead of silently replacing the current draft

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

### Requirement: Workbench reflects the optimized module and interface field set
The system SHALL expose the revised authoring field set described in `opt.md` through the requirement workbench, including the signal-centric gated model.

#### Scenario: Module title is removed from the main authoring flow
- **WHEN** a user edits the revised workbench
- **THEN** the workbench uses module name as the primary module identity field and does not require a separate module-title input in the main flow

#### Scenario: Interface section includes revised clock and control fields
- **WHEN** a user edits interface-related content
- **THEN** the workbench provides fields for reference clock, primary-clock logic constraint, revised reset-style options, and gated-signal control information

#### Scenario: Signal-oriented terminology is used in the interface editing flow
- **WHEN** a user edits repeated interface definitions
- **THEN** the workbench uses signal-oriented labels and descriptions instead of port-oriented wording

#### Scenario: Standalone gated-signal group is removed
- **WHEN** a user edits interface-related content in the revised workbench
- **THEN** the workbench no longer provides a separate interface-level gated-signal editor

#### Scenario: Gated fields are edited inside signal items
- **WHEN** a user edits a signal definition and marks that signal as gated
- **THEN** the workbench provides conditional fields within that signal item for gated active level and gated-purpose description

### Requirement: Workbench supports conditional IP-usage authoring
The system SHALL provide a dedicated top-level IP-usage authoring area in the workbench.

#### Scenario: IP usage can be enabled and described
- **WHEN** a user indicates that the module uses IP cores
- **THEN** the workbench provides fields to identify the referenced IP core and describe its purpose

#### Scenario: IP details stay hidden when IP usage is not enabled
- **WHEN** a user indicates that the module does not use IP cores
- **THEN** the workbench does not force IP-detail fields to remain visible or required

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

### Requirement: Module requirement design hosts the existing FPGA requirement workbench
The system SHALL expose the existing FPGA requirement workbench as the primary content of the Module Requirement Design feature in the system workspace.

#### Scenario: Module requirement navigation opens the workbench
- **WHEN** a user selects Module Requirement Design from the system workspace navigation
- **THEN** the application displays the FPGA requirement workbench in the main workspace area

#### Scenario: Existing workbench editing behavior is preserved
- **WHEN** a user edits requirement fields through the Module Requirement Design feature
- **THEN** the existing section navigation, field rendering, repeated item editing, and draft dirty-state behavior remain available

### Requirement: Module requirement design preserves draft output actions
The system SHALL preserve the existing saved-draft actions after the workbench is relocated into the system workspace.

#### Scenario: Persistence and loading actions remain available
- **WHEN** a user opens the Module Requirement Design feature
- **THEN** the workbench still provides draft save, load, and reset actions using the existing draft persistence behavior

#### Scenario: Validation preview and export actions remain available
- **WHEN** a user opens the Module Requirement Design feature
- **THEN** the workbench still provides validation, document preview rendering, and document export actions using the existing backend-backed behavior

### Requirement: Legacy workbench route remains compatible during transition
The system SHALL preserve a transition path for users or links that still target the prior workbench route.

#### Scenario: Prior workbench path resolves to module requirement design
- **WHEN** a user opens the prior workbench route
- **THEN** the application routes the user to the Module Requirement Design feature instead of showing a broken page
