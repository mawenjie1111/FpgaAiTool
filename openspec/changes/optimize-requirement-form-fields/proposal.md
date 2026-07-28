## Why

The current FPGA requirement workbench captures the first usable draft structure, but several core fields no longer match the user’s preferred authoring model. In particular, module identity is redundant, interface modeling is still framed as ports rather than signals, clock/reset modeling is too shallow for real FPGA design constraints, and the form has no first-class way to describe IP-core usage.

`opt.md` defines a concrete revision direction for the next iteration of the form: simplify module identity, enrich interface timing/control fields, add gated-signal and IP-usage modeling, and align user-facing terminology with signal-oriented FPGA design language.

## What Changes

- Remove the editable module-title field from the primary authoring flow and keep module name as the main module identifier.
- Extend the interface section with reference-clock information and a logic-constraint field for the primary clock.
- Extend reset-style choices to include “synchronous reset, asynchronous release”.
- Rename user-facing port-oriented terminology to signal-oriented terminology.
- Add gated-signal modeling with active-level selection for data-valid control semantics.
- Add a top-level IP-usage section so users can declare whether IP cores are used and, if so, list them with intended purpose.
- Update downstream draft modeling and rendered-document expectations so the revised field set remains coherent across authoring and output workflows.

## Capabilities

### Modified Capabilities
- `fpga-requirement-type-models`: Revise the requirement draft/spec models to reflect the updated signal, clock/reset, and IP-usage schema.
- `requirement-form-workbench`: Revise the workbench field set and section wording to match the optimized authoring model.
- `requirement-spec-rendering-api`: Revise rendered document content so it reflects the new signal-oriented field structure and IP-usage section.

## Impact

- Affects frontend types and form configuration under `src/types/` and `src/config/forms/`.
- Affects workbench UI and related draft-handling logic under `src/views/` and `src/stores/`.
- Affects backend render/export logic that currently assumes module-title and port-oriented structures.
- Requires explicit handling for compatibility with existing saved drafts that still use the older field layout.
