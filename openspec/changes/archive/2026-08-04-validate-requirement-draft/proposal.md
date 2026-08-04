## Why

The system can already capture, persist, and render FPGA requirement drafts, but it still lacks a clear way to determine whether a draft is complete and internally consistent before downstream use. Adding structured draft validation now prevents weak input from flowing into rendered specifications and later code generation stages.

## What Changes

- Add a backend validation API that checks a saved FPGA requirement draft for missing required content and basic consistency issues.
- Define a structured validation result contract with issue severity, field location, and human-readable messages.
- Extend the frontend workbench so users can trigger validation for a saved draft and inspect the returned validation results.
- Surface validation status in the workbench so users can distinguish between valid drafts, warnings, and blocking errors.
- Keep advanced semantic rule engines, auto-fix behavior, and HDL-specific static analysis out of scope for this change.

## Capabilities

### New Capabilities
- `requirement-draft-validation-api`: Provide a backend API that validates a saved FPGA requirement draft and returns structured validation issues.

### Modified Capabilities
- `requirement-form-workbench`: Extend the workbench so users can request draft validation and review validation results before further output-stage actions.

## Impact

- Affects backend validation logic and API code under `backend/` plus frontend files under `src/api/`, `src/stores/`, and `src/views/`.
- Builds on the existing saved-draft persistence contract and draft identifiers.
- Establishes a quality gate that later document export and HDL generation workflows can rely on.
