## ADDED Requirements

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
