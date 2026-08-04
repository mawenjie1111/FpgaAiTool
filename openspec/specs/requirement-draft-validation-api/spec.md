# requirement-draft-validation-api Specification

## Purpose
TBD - created by archiving change validate-requirement-draft. Update Purpose after archive.
## Requirements
### Requirement: Backend can validate a saved requirement draft
The system SHALL provide a backend API that validates a previously saved FPGA requirement draft by identifier and returns structured validation results.

#### Scenario: Existing saved draft is validated
- **WHEN** a client requests validation for an existing saved draft identifier
- **THEN** the backend returns a validation response that includes at least an overall validity indicator and any discovered issues

#### Scenario: Unknown draft identifier is validated
- **WHEN** a client requests validation for a draft identifier that does not exist
- **THEN** the backend returns a not-found response

### Requirement: Validation results include structured issue metadata
The system SHALL report validation issues in a structured form that can be consumed by the frontend.

#### Scenario: Issue includes severity and path
- **WHEN** the backend detects a validation problem
- **THEN** the validation response includes an issue entry with at least severity, field path or affected area, and a human-readable message

### Requirement: Backend checks required content and basic consistency rules
The system SHALL validate required draft content and a first set of basic cross-field consistency relationships.

#### Scenario: Missing required content produces issues
- **WHEN** a saved draft omits required information such as document identity, module basics, platform details, or interface essentials
- **THEN** the backend returns validation issues describing the missing required content

#### Scenario: Basic cross-field inconsistency produces issues
- **WHEN** a saved draft violates a supported consistency rule such as requiring verification scenarios when testbench generation or testbench validation is expected
- **THEN** the backend returns a validation issue describing that inconsistency

