## ADDED Requirements

### Requirement: Workbench reflects the optimized module and interface field set
The system SHALL expose the revised authoring field set described in `opt.md` through the requirement workbench.

#### Scenario: Module title is removed from the main authoring flow
- **WHEN** a user edits the revised workbench
- **THEN** the workbench uses module name as the primary module identity field and does not require a separate module-title input in the main flow

#### Scenario: Interface section includes revised clock and control fields
- **WHEN** a user edits interface-related content
- **THEN** the workbench provides fields for reference clock, primary-clock logic constraint, revised reset-style options, and gated-signal control information

#### Scenario: Signal-oriented terminology is used in the interface editing flow
- **WHEN** a user edits repeated interface definitions
- **THEN** the workbench uses signal-oriented labels and descriptions instead of port-oriented wording

### Requirement: Workbench supports conditional IP-usage authoring
The system SHALL provide a dedicated top-level IP-usage authoring area in the workbench.

#### Scenario: IP usage can be enabled and described
- **WHEN** a user indicates that the module uses IP cores
- **THEN** the workbench provides fields to identify the referenced IP core and describe its purpose

#### Scenario: IP details stay hidden when IP usage is not enabled
- **WHEN** a user indicates that the module does not use IP cores
- **THEN** the workbench does not force IP-detail fields to remain visible or required
