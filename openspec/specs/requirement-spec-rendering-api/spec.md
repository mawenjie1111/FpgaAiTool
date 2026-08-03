# requirement-spec-rendering-api Specification

## Purpose
TBD - created by archiving change render-saved-draft-spec-document. Update Purpose after archive.
## Requirements
### Requirement: Backend can render a requirement specification from a saved draft
The system SHALL provide a backend API that loads a previously saved FPGA requirement draft by identifier and renders a standardized requirement specification document from it.

#### Scenario: Existing saved draft is rendered
- **WHEN** a client requests document rendering for an existing saved draft identifier
- **THEN** the backend returns a successful render response containing the draft identifier, output format, render timestamp, and rendered Markdown content

#### Scenario: Unknown draft identifier is rendered
- **WHEN** a client requests document rendering for a draft identifier that does not exist
- **THEN** the backend returns a not-found response

### Requirement: Rendered output uses the saved draft as the source of truth
The system SHALL render the requirement specification from the persisted draft payload associated with the requested identifier rather than from transient frontend-only state.

#### Scenario: Render response reflects saved draft data
- **WHEN** a previously saved draft is updated and then rendered
- **THEN** the rendered document reflects the latest persisted draft content for that identifier

### Requirement: First rendered document format is Markdown
The system SHALL use Markdown as the initial output format for rendered requirement specifications.

#### Scenario: Markdown output format is identified explicitly
- **WHEN** a render request succeeds
- **THEN** the response identifies Markdown as the rendered output format

### Requirement: Rendered requirement documents reflect the optimized field schema
The system SHALL render requirement specifications using the revised signal-oriented schema and newly introduced structured fields.

#### Scenario: Render output uses revised signal-oriented interface terminology
- **WHEN** a saved draft using the optimized schema is rendered
- **THEN** the rendered document describes interface items using signal-oriented terminology and includes revised clock/reset details where provided

#### Scenario: Render output includes IP-usage information
- **WHEN** a saved draft indicates that IP cores are used
- **THEN** the rendered document includes the declared IP-usage information and stated purpose

#### Scenario: Render output does not depend on legacy module title
- **WHEN** a saved draft does not provide the older module-title field
- **THEN** the rendered document still renders successfully using the revised module identity structure

#### Scenario: Render output derives gated semantics from signal items
- **WHEN** a saved draft contains gated-signal metadata on one or more signal items
- **THEN** the rendered document reflects that gated information as part of the signal-oriented interface description rather than as a separate standalone gated-signal block

#### Scenario: Render output remains compatible with older standalone gated-signal drafts
- **WHEN** a saved draft still uses the older `interfaces.gatedSignal` layout during the transition
- **THEN** the rendered document still renders successfully without losing the intent of the gated-signal data
