## Context

The previous schema revision added `interfaces.gatedSignal` as a dedicated structure to capture control semantics that could be reused by rendering, validation, and future generation stages. That was a useful step away from free-form prose, but it still modeled gating at the wrong granularity.

The latest requirement is signal-centric: a signal definition itself should be able to say whether it is a gated signal, and gated metadata should travel with that signal row. This change affects persisted structure, conditional form behavior, and downstream rendering and validation.

## Goals / Non-Goals

**Goals:**
- Remove standalone gated-signal authoring from the interface-level flow.
- Add per-signal gated metadata to the repeated signal definition model.
- Keep gating fields conditional so non-gated signals stay lightweight to edit.
- Preserve backward-read compatibility for drafts that still contain `interfaces.gatedSignal`.
- Keep rendered documents and validation aligned with the revised signal-centric structure.

**Non-Goals:**
- Redesign unrelated interface fields such as reference clock or reset.
- Introduce multi-signal dependency graphs or richer enable-condition logic.
- Remove backward compatibility for old saved drafts in this change.
- Add HDL-generation semantics for gated signals in this change.

## Decisions

### Model gated semantics on each signal item

Gating now belongs to the signal item because the user is explicitly asking to describe whether a given signal is a gated signal and, if so, how it behaves. The schema should therefore add fields such as `isGated`, `gatedActiveLevel`, and `gatedDescription` to each signal entry.

Alternatives considered:
- Keep `interfaces.gatedSignal` and add cross-reference into the signal list: more complex, still duplicates signal identity.
- Store gating entirely in free-form signal description text: insufficiently structured for validation and rendering.

### Remove standalone gated-signal editing from the main form

The workbench should stop rendering a separate gated-signal group once the signal list can express the same concept more accurately. This reduces duplicated authoring paths and keeps signal semantics in one place.

Alternatives considered:
- Keep both models temporarily editable: easier transition, but invites conflicting data and weakens the schema.

### Use conditional nested fields inside the repeated signal editor

Each signal row should have a boolean flag such as “是否为门控信号”. Only when that flag is enabled should the form expose active-level selection and gated-purpose description. This keeps common signal editing compact while still supporting the richer gated case.

Alternatives considered:
- Always show gated fields for every signal: simpler form logic, but noisier and easier to misuse.

### Preserve old drafts by normalizing legacy `interfaces.gatedSignal`

Older drafts may already use `interfaces.gatedSignal`. During load or re-save, the system should keep those drafts readable. The simplest compatibility rule is to map the legacy gated structure into one signal item when a signal with the same name exists, or otherwise preserve the old data in a controlled transitional path until the draft is re-authored.

Alternatives considered:
- Drop legacy gated data immediately: cleaner runtime behavior, but unacceptable for persisted drafts already created by users.

### Render and validate gating from the signal list only

Downstream output should no longer treat gating as a separate section of interface metadata. Instead, gated status should appear as part of signal definitions, and validation should inspect signal items for completeness when `isGated` is enabled.

Alternatives considered:
- Keep a separate rendered gated-signal section: easier delta from current backend, but contradicts the new signal-centric schema.

## Risks / Trade-offs

- [Previously saved drafts may have only `interfaces.gatedSignal`] -> Normalize legacy gated data into signal-item metadata when possible and keep compatibility handling explicit.
- [A signal may be marked gated without enough detail] -> Add conditional validation for gated active level and gated-purpose description.
- [Conditional nested fields increase form complexity] -> Keep the rule local to each signal item and reuse existing list-field rendering patterns.
- [Users may expect one global gated signal rather than multiple possible gated signals] -> Let the schema support multiple gated signals through the signal list, which is strictly more expressive than the previous model.

## Migration Plan

Implementation should revise the shared signal item type, draft normalization, form configuration, backend validation, and rendering together.

For compatibility:
- Old drafts with `interfaces.gatedSignal` should remain loadable.
- When a legacy gated-signal name matches an existing signal item, normalize the gated metadata onto that signal.
- If no matching signal item exists, the system may create or annotate a transitional signal entry so the gated data is not silently lost.

After this change is implemented and verified, new saves should persist only the signal-centric gated structure.

## Open Questions

- If a legacy `interfaces.gatedSignal` has a name that does not match any current signal item, should normalization create a new signal row automatically or surface a warning for manual cleanup?
- Should gated-purpose description remain optional like the old `purpose` field, or become required once a signal is marked gated?
- In rendered documents, should gated status appear as extra columns in the signal table or as expanded notes below each gated signal?
