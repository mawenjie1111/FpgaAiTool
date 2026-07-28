## 1. Schema Revision

- [x] 1.1 Revise the shared FPGA requirement signal types so each signal can carry gated-signal metadata and the standalone `interfaces.gatedSignal` field is deprecated from the revised authoring model.
- [x] 1.2 Update draft-normalization logic so older saved drafts using `interfaces.gatedSignal` remain readable during transition.

## 2. Workbench Update

- [x] 2.1 Update the FPGA requirement form configuration to remove the standalone gated-signal group.
- [x] 2.2 Add conditional gated-signal fields inside each signal-list item: gated flag, active level, and gating description.
- [x] 2.3 Ensure user-facing wording consistently reflects the new signal-centric gated model.

## 3. Output And Validation Alignment

- [x] 3.1 Update backend rendering and export logic so gated-signal information is derived from signal items rather than `interfaces.gatedSignal`.
- [x] 3.2 Update validation logic so gated-specific fields are checked only for signals that declare gated semantics.

## 4. Verification

- [x] 4.1 Verify that a new draft can save, reload, render, and export with gated metadata embedded in signal items.
- [x] 4.2 Verify that an older saved draft containing `interfaces.gatedSignal` still loads without breaking the workbench.
- [x] 4.3 Run frontend build verification and backend syntax checks after the schema update.
