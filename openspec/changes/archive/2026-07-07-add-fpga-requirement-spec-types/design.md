## Context

The repository now has a runnable Vue 3 frontend scaffold, but its type layer still only contains starter/demo interfaces in `src/types/starter.ts`. The project has already produced a detailed field inventory in `fpga-requirement-spec-v1.md`, which defines the intended domain shape for FPGA requirement capture and document generation, but that design has not yet been translated into concrete TypeScript contracts.

This is a meaningful data-modeling change because future stores, views, field definitions, preview generators, and validation logic will all depend on the same domain surface. If the type system stays ambiguous, later implementation will either duplicate structure across files or lock UI details into what should be a reusable requirement model.

## Goals / Non-Goals

**Goals:**
- Translate `fpga-requirement-spec-v1.md` into concrete TypeScript domain types.
- Represent both the normalized `FPGARequirementSpec` and an editable draft model for incomplete form state.
- Encode section structure, sub-models, and constrained option sets in a reusable way for the rest of the frontend.
- Keep the type layer independent from Element Plus components, page state, and runtime rendering concerns.

**Non-Goals:**
- Implement forms, stores, preview rendering, or document export logic.
- Introduce runtime validation libraries or JSON schema generation in this change.
- Finalize every future extension point such as vendor-specific IP configuration or multi-module system topology.
- Replace the starter/demo UI content in the same change unless needed to keep the repository compiling.

## Decisions

### Mirror the document structure with nested TypeScript interfaces

The normalized model should preserve the section layout already reviewed in `fpga-requirement-spec-v1.md`: `meta`, `basic`, `platform`, `interfaces`, `parameters`, `behavior`, `performance`, `verification`, and `generation`. This keeps the TypeScript contract aligned with both the document preview and the planned form grouping.

Alternatives considered:
- Flattening all fields into one large interface: simpler to declare, but harder to reason about and mismatched with the document structure.
- Modeling sections as generic key/value maps: more dynamic, but too loose for the required/optional distinctions already identified.

### Use string literal unions for constrained choices instead of TypeScript `enum`

Fields such as vendor, HDL target, reset style, optimization goal, and test priority should be expressed as string literal union types. This keeps the type layer runtime-light, serializable, and ergonomic for forms, markdown generation, and future API transport.

Alternatives considered:
- TypeScript `enum`: more explicit at declaration sites, but adds runtime output and is less flexible for plain-object workflows.
- Free-form `string`: easier short term, but loses most of the value of a reviewed domain model.

### Model draft editing state separately from the normalized specification

The project needs to represent incomplete form progress before a valid spec exists, so the implementation should define a draft-oriented model rather than only using the final `FPGARequirementSpec`. The draft type family should mirror the same business concepts but allow missing values where a user has not finished entering a section.

Alternatives considered:
- Using `Partial<FPGARequirementSpec>` everywhere: quick to start, but too implicit and easy to misuse across editing and normalized flows.
- Reusing the final type for form state: simpler imports, but forces fake defaults and hides the distinction between "missing" and "chosen".

### Keep the first implementation in a dedicated requirement-type module under `src/types/`

The first pass should place the new domain model in dedicated TypeScript modules under `src/types/` with named exports. This preserves the existing starter types for now while giving future requirement-related code a clear import path.

Alternatives considered:
- Replacing `src/types/starter.ts` directly: too mixed in purpose and likely to make the starter shell harder to reason about.
- Splitting immediately into many tiny files: flexible later, but unnecessary overhead before the domain surface has seen real usage.

## Risks / Trade-offs

- [Separate draft and normalized models may duplicate structure] -> Accept the duplication in exchange for clearer editing semantics and fewer accidental assumptions in form state.
- [Some fields remain string-shaped instead of strongly parsed, such as width expressions or latency text] -> Keep V1 expressive for FPGA-oriented inputs and add stricter parsing only when real workflows require it.
- [The v1 document may evolve once the first forms are built] -> Keep the initial file organization modular enough to adjust field groups without rewriting unrelated UI code.
- [Constrained unions may still miss vendor-specific or protocol-specific edge cases] -> Start with reviewed generic options and expand intentionally through later spec changes.

## Migration Plan

Implementation should add the new domain type module(s) under `src/types/` without disrupting the existing scaffold. Existing starter/demo types can remain in place until requirement-related stores and views begin consuming the new model.

Once the domain types are added, later changes can migrate form state, field configuration, and preview utilities onto the shared contract. Rollback risk is low because the current repository has not yet attached business logic to the new domain surface.

## Open Questions

- Should draft list items such as ports or scenarios include UI-only stable row IDs, or should those stay outside the domain draft model?
- Should timestamp fields in `meta` be typed as ISO strings, `Date`, or a narrower branded string type?
- Is `src/types/fpga-requirement.ts` sufficient for the first pass, or should shared unions/sub-models be split once the implementation becomes concrete?
