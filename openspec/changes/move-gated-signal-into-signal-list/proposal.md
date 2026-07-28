## Why

The current optimized requirement schema already introduced gated-signal modeling, but it represents gating as a standalone interface-level object. That shape is too coarse for the user’s latest authoring intent.

The new requirement is more precise: gating should be described per signal, not as a separate top-level interface block. A signal may itself be a gated control signal, and if so the draft should capture whether the gating is active-high or active-low and what the gating behavior is for that specific signal.

Without this adjustment, the form model, rendered document, and saved draft structure will continue to describe gating in a way that is disconnected from the actual signal definition list.

## What Changes

- Remove the standalone `interfaces.gatedSignal` structure from the primary schema.
- Extend each signal item in `interfaces.signals` so it can declare whether it is a gated signal.
- When a signal is marked as gated, allow the draft to capture gated active level and a short description of the gating purpose.
- Update workbench form behavior so gated-specific fields only appear for signal items that opt into gated semantics.
- Update backend rendering and validation so documents and checks read gated semantics from the signal list.
- Preserve read compatibility for older saved drafts that still use the previous standalone gated-signal structure during transition.

## Capabilities

### Modified Capabilities
- `fpga-requirement-type-models`: Move gated-signal semantics from an interface-level structure into per-signal typed fields.
- `requirement-form-workbench`: Move gated-signal authoring into repeated signal-item editing with conditional fields.
- `requirement-spec-rendering-api`: Render and validate gated-signal semantics from the signal list rather than a standalone interface block.

## Impact

- Affects shared frontend types and draft-normalization logic under `src/types/` and `src/utils/`.
- Affects form configuration and repeated signal-item editing behavior under `src/config/forms/` and workbench components.
- Affects backend validation, rendering, and export logic that currently expects `interfaces.gatedSignal`.
- Requires compatibility handling for previously saved drafts created after the last schema optimization but before this restructuring.
