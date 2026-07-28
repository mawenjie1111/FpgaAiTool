## Why

The current frontend still exposes starter-oriented project structure content and English UI copy that was useful during scaffolding, but it no longer matches the product direction of an FPGA requirement authoring tool. Simplifying the interface and localizing the visible UI into Chinese is the next step to make the workbench feel focused, professional, and aligned with the target users' workflow.

## What Changes

- Simplify the frontend shell and route-backed pages so the product presents itself as an FPGA requirement editing tool rather than a starter template.
- Remove visible project-structure and starter-validation content that explains source folders, stack readiness, or scaffolding details to end users.
- Localize visible shell navigation, page titles, section headings, form labels, placeholders, descriptions, list actions, and status text from English to Chinese.
- Keep the underlying TypeScript data model and binding paths stable while translating the display layer and interaction copy.
- Refine the requirement workbench presentation so the form is easier to scan and better centered on requirement entry.

## Capabilities

### New Capabilities
- `localized-frontend-workbench-ui`: Provide a simplified Chinese-first frontend shell and FPGA requirement workbench without exposing starter project-structure information.

### Modified Capabilities

None.

## Impact

- Affects `src/views/`, `src/components/`, `src/stores/`, `src/api/`, and form-definition configuration under `src/config/`.
- Changes visible UI copy and layout behavior but should not change the underlying FPGA requirement draft structure or field binding paths.
- Establishes a cleaner presentation baseline for future preview, export, and generation-oriented UI changes.
