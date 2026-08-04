## Why

The frontend is currently shaped around a single FPGA requirement workbench and a small top navigation, but the product direction is expanding toward multiple peer workflows such as architecture design and document generation. Introducing a system-level workspace shell now gives those workflows a stable place to live while preserving the existing module requirement design capability.

## What Changes

- Replace the current top-level two-link shell with a system workspace layout that uses a persistent left navigation.
- Add first-level navigation entries for Project Overview, Architecture Design, Module Requirement Design, Document Generation, and Settings.
- Route each first-level navigation entry to a dedicated page area with visible active state and click response.
- Move the existing FPGA requirement workbench experience under the Module Requirement Design entry.
- Add placeholder pages for Architecture Design, Document Generation, Settings, and any overview content that is not yet implemented.
- Keep business functionality for Architecture Design, Document Generation, and Settings out of scope beyond navigable placeholder surfaces.
- Preserve the existing FPGA requirement draft editing, save, load, validation, preview, and export behavior after relocation.

## Capabilities

### New Capabilities
- `system-workspace-navigation`: Provides the system-level application shell, persistent left navigation, top-level feature routes, and placeholder feature pages.

### Modified Capabilities
- `requirement-form-workbench`: Hosts the existing FPGA requirement workbench as the Module Requirement Design feature inside the system workspace navigation.

## Impact

- Affects frontend shell, routing, and layout files under `src/App.vue`, `src/router/`, `src/views/`, and likely shared layout/style files.
- Adds placeholder frontend views for future Architecture Design, Document Generation, Settings, and Project Overview workflows.
- Does not require backend API changes.
- Does not change persisted draft data, validation contracts, rendering contracts, or export contracts.
