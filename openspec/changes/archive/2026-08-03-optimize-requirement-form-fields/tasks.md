## 1. Schema And Form Revision

- [x] 1.1 Revise the shared FPGA requirement type models to support reference clock, primary-clock logic constraint, gated signal, revised reset style, and top-level IP usage.
- [x] 1.2 Update the FPGA requirement form configuration to remove module title from the main authoring flow, adopt signal-oriented terminology, add gated-signal and reference-clock fields, and add the conditional IP-usage section.

## 2. Workbench And Draft Compatibility

- [x] 2.1 Update workbench-facing draft handling so existing saved drafts using older field layouts remain readable during the transition.
- [x] 2.2 Update user-facing field labels, section wording, and conditional behaviors so the optimized form works coherently in the current UI.

## 3. Output Alignment

- [x] 3.1 Update backend render/export logic so generated requirement documents reflect the revised signal-oriented schema and IP-usage information.
- [x] 3.2 Align validation-related assumptions or pending validation changes with the revised required fields and new conditional structures.

## 4. Verification

- [x] 4.1 Verify that a newly created draft can be filled, saved, reloaded, rendered, and exported using the revised field structure.
- [x] 4.2 Verify that an older saved draft using legacy module-title and port-oriented data still loads without breaking the workbench.
- [x] 4.3 Run frontend build verification and backend syntax checks after the schema update.
