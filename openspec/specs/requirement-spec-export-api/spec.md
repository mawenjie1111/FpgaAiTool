# requirement-spec-export-api Specification

## Purpose
TBD - created by archiving change add-requirement-spec-export-api. Update Purpose after archive.
## Requirements
### Requirement: Backend can export a requirement specification file from a saved draft
The system SHALL provide a backend API that loads a previously saved FPGA requirement draft by identifier and returns an exported requirement specification file as a downloadable response.

#### Scenario: Existing saved draft is exported
- **WHEN** a client requests export for an existing saved draft identifier
- **THEN** the backend returns a successful downloadable response containing the exported requirement specification document

#### Scenario: Unknown draft identifier is exported
- **WHEN** a client requests export for a draft identifier that does not exist
- **THEN** the backend returns a not-found response

### Requirement: Export uses the persisted draft as the source of truth
The system SHALL export the requirement specification from the latest persisted draft payload associated with the requested identifier.

#### Scenario: Export reflects the latest saved draft content
- **WHEN** a previously saved draft is updated and then exported
- **THEN** the exported file reflects the latest persisted draft content for that identifier

#### Scenario: Export does not require a prior preview render call
- **WHEN** a client requests export for a saved draft that has not been preview-rendered in the current session
- **THEN** the backend still exports the document successfully from persisted draft data

### Requirement: First exported format is a Markdown attachment with deterministic naming
The system SHALL export the first requirement specification file format as Markdown and identify it as a downloadable attachment with a deterministic filename.

#### Scenario: Successful export returns Markdown attachment headers
- **WHEN** an export request succeeds
- **THEN** the response identifies Markdown as the exported file format and includes attachment-oriented response headers

#### Scenario: Filename falls back when human-readable fields are unavailable
- **WHEN** a saved draft lacks usable module or document naming fields
- **THEN** the backend uses a deterministic draft-identifier-based export filename

