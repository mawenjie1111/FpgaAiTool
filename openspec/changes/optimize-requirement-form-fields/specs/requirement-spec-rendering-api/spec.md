## ADDED Requirements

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
