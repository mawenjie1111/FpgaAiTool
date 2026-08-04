## ADDED Requirements

### Requirement: Generation task list workspace page
The system SHALL provide a Generation Task List workspace page that presents submitted generation tasks in a unified queue/history view.

#### Scenario: Workspace page is reachable
- **WHEN** a user opens the Generation Task List route from the workspace navigation
- **THEN** the application displays a dedicated task list page for submitted generation jobs

#### Scenario: Task list is presented as a workspace surface
- **WHEN** the Generation Task List page loads
- **THEN** the page shows a task-oriented workspace layout rather than a blank placeholder surface

### Requirement: Generation task list supports multiple generation sources
The system SHALL represent generation tasks submitted from document generation, code generation, architecture generation, and requirement generation in one shared list.

#### Scenario: Document generation task is listed
- **WHEN** a submitted task originated from document generation
- **THEN** the task list can display it alongside other generation jobs

#### Scenario: Code generation task is listed
- **WHEN** a submitted task originated from code generation
- **THEN** the task list can display it alongside other generation jobs

#### Scenario: Architecture or requirement generation task is listed
- **WHEN** a submitted task originated from architecture generation or requirement generation
- **THEN** the task list can display it alongside other generation jobs

### Requirement: Generation task list exposes task metadata
The system SHALL display key metadata for each generation task, including task identity, task kind, source feature, status, progress, and timestamps when available.

#### Scenario: Task metadata appears in list rows
- **WHEN** a user views the task list
- **THEN** each visible task row includes the task title, task kind, source feature, status, progress, and updated time or equivalent display data

#### Scenario: Agent thread metadata can be shown when available
- **WHEN** a task has an associated agent thread or execution identifier
- **THEN** the detail view can display that identifier as part of task metadata

### Requirement: Generation task list supports filtering and search
The system SHALL provide client-side or future-backed filtering controls for generation task kind, task status, and text search.

#### Scenario: Filter by task kind
- **WHEN** a user selects a generation task kind filter
- **THEN** the task list narrows to tasks matching the selected kind

#### Scenario: Filter by task status
- **WHEN** a user selects a task status filter
- **THEN** the task list narrows to tasks matching the selected status

#### Scenario: Search by task text
- **WHEN** a user enters a task name, source feature, or task ID query
- **THEN** the task list updates to show matching tasks

### Requirement: Generation task list provides task detail inspection
The system SHALL provide a task detail surface that reveals additional information about a selected generation task.

#### Scenario: User opens task detail
- **WHEN** a user selects a task from the list
- **THEN** the system shows a detail panel, drawer, or equivalent detail surface for that task

#### Scenario: Detail surface includes generation inputs and outputs when available
- **WHEN** a selected task has recorded input summary, output artifacts, or error information
- **THEN** the detail surface can display those task details

### Requirement: Generation task list supports placeholder task actions
The system SHALL expose interaction hooks for refresh, cancel, retry, and result access even before real backend behavior exists.

#### Scenario: Refresh action is available
- **WHEN** a user views the Generation Task List page
- **THEN** the page provides a refresh action that can later be bound to real task reloading behavior

#### Scenario: Cancel action is available for active tasks
- **WHEN** a user views a task that is queued or running
- **THEN** the detail surface or row actions provide a cancel affordance for future backend wiring

#### Scenario: Retry action is available for failed tasks
- **WHEN** a user views a failed task
- **THEN** the detail surface or row actions provide a retry affordance for future backend wiring

#### Scenario: Result access is available for completed tasks
- **WHEN** a task has completed successfully and has associated artifacts or output
- **THEN** the detail surface or row actions provide a way to view or access the result

### Requirement: Generation task list defines a future API contract
The system SHALL define frontend API boundary functions for listing, inspecting, creating, and canceling generation tasks so later backend and agent execution can connect without changing the view structure.

#### Scenario: Task list API can be invoked through a single boundary
- **WHEN** the Generation Task List view requests tasks
- **THEN** it uses a dedicated API boundary for retrieving generation task records

#### Scenario: Task detail API can be invoked through a single boundary
- **WHEN** the Generation Task List view requests a selected task
- **THEN** it uses a dedicated API boundary for retrieving generation task details

#### Scenario: Task creation API exists for future submissions
- **WHEN** a future generation source submits a new generation request
- **THEN** the frontend has a dedicated API boundary for creating a generation task record

#### Scenario: Task cancel API exists for future task control
- **WHEN** a future generation source or user cancels an active task
- **THEN** the frontend has a dedicated API boundary for canceling a generation task record
