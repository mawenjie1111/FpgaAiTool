## 1. Field Definition Type Layer

- [x] 1.1 Add dedicated TypeScript models for form, section, group, field, option, and lightweight rule definitions under `src/types/`.
- [x] 1.2 Implement discriminated field-definition variants for text, number, boolean, select, and list inputs with a shared field base.
- [x] 1.3 Define the list-field shape so repeated draft structures can be described through nested item field definitions.

## 2. Draft Binding and Baseline Configuration

- [x] 2.1 Align the field-definition binding model with `FPGARequirementDraft`, including the path conventions for top-level and list-item fields.
- [x] 2.2 Add a baseline FPGA requirement form-definition configuration that covers the initial workflow sections and the first required draft fields.
- [x] 2.3 Export the new field-definition types and baseline configuration from stable frontend modules for later store/view use.

## 3. Verification

- [x] 3.1 Review the implemented configuration types against the approved design decisions, especially the tree structure and lightweight rule model.
- [x] 3.2 Confirm that repeated field groups such as ports or scenarios are modeled as list fields with nested definitions rather than flat scalar fields.
- [x] 3.3 Run the project's TypeScript verification step and resolve any integration issues introduced by the new field-definition layer.
