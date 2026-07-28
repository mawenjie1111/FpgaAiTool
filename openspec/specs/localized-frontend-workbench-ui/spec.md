# localized-frontend-workbench-ui Specification

## Purpose
TBD - created by archiving change simplify-and-localize-frontend-ui. Update Purpose after archive.
## Requirements
### Requirement: Simplified frontend shell presentation
The system SHALL present the frontend as an FPGA requirement authoring tool rather than a starter template or project-structure demo.

#### Scenario: Starter structure content is removed from user-facing pages
- **WHEN** a user opens the frontend home route
- **THEN** the visible page does not expose source-folder listings, stack-readiness diagnostics, or starter-template implementation guidance

#### Scenario: Shell messaging reflects the product purpose
- **WHEN** a user views the application shell
- **THEN** the shell title, subtitle, and route labels describe FPGA requirement editing in product-focused language

### Requirement: Chinese-first visible UI copy
The system SHALL display visible shell and page copy in Chinese for the current frontend experience.

#### Scenario: Navigation and page state are localized
- **WHEN** a user navigates between the home route and the requirement workbench
- **THEN** navigation labels, current-page labels, button text, and status text are shown in Chinese

#### Scenario: Home route guidance is localized
- **WHEN** a user reads the landing or overview page
- **THEN** headings, explanatory text, summary cards, and workflow guidance are shown in Chinese

### Requirement: Localized requirement form metadata
The system SHALL render the FPGA requirement workbench with Chinese display metadata while preserving the existing draft binding paths.

#### Scenario: Section and group metadata are localized
- **WHEN** the requirement workbench renders its form-definition sections and groups
- **THEN** section titles, section descriptions, group titles, and group descriptions are shown in Chinese

#### Scenario: Field metadata is localized without changing bindings
- **WHEN** a field definition is used to render a workbench control
- **THEN** the field label, placeholder, description, option label, and repeated-item action text are shown in Chinese while the underlying field path and stored value contract remain unchanged

### Requirement: Repeated item editing remains understandable after localization
The system SHALL preserve repeated list editing behavior with Chinese action and empty-state messaging.

#### Scenario: List actions are localized
- **WHEN** a user edits repeated structures such as ports or verification scenarios
- **THEN** add, remove, item title, and empty-state copy are presented in Chinese

#### Scenario: Repeated item editing still uses the existing draft structure
- **WHEN** a user adds or removes a repeated item in the localized workbench
- **THEN** the operation still targets the same draft list paths and nested item structure as before the localization change

