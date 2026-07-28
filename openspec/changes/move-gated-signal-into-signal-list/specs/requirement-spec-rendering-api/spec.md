## MODIFIED Requirements

### Requirement: Rendered requirement documents reflect the optimized field schema
The system SHALL render requirement specifications using the revised signal-oriented schema and newly introduced structured fields.

#### Scenario: Render output derives gated semantics from signal items
- **WHEN** a saved draft contains gated-signal metadata on one or more signal items
- **THEN** the rendered document reflects that gated information as part of the signal-oriented interface description rather than as a separate standalone gated-signal block

#### Scenario: Render output remains compatible with older standalone gated-signal drafts
- **WHEN** a saved draft still uses the older `interfaces.gatedSignal` layout during the transition
- **THEN** the rendered document still renders successfully without losing the intent of the gated-signal data
