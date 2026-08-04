## Why

The application is expanding from a single FPGA requirement workbench into a broader design assistance workspace. Future document generation, code generation, and agent-driven generation flows need one shared place where submitted generation tasks can be tracked, inspected, and revisited.

## What Changes

- Add a top-level "Generation Task List" workspace entry for submitted generation tasks.
- Add a routed frontend page that presents generation tasks as a unified queue/history surface.
- Define frontend task types, statuses, API boundary functions, and UI interaction hooks for future backend and agent-thread integration.
- Provide non-functional placeholder/mock behavior for task listing, filtering, detail viewing, refresh, cancel, and result access states.
- Do not implement real backend persistence, agent execution, thread scheduling, streaming logs, or generation output creation in this change.

## Capabilities

### New Capabilities
- `generation-task-list`: Defines the frontend task list, task model, list/detail interactions, and future API contract for submitted generation jobs.

### Modified Capabilities
- `system-workspace-navigation`: Adds Generation Task List as a top-level navigation entry and route surface in the system workspace.

## Impact

- Affected frontend shell: `src/App.vue` navigation items and active route handling.
- Affected routing: `src/router/index.ts` adds a generation task list route.
- Affected frontend modules: new view, types, API wrapper, and optional store for generation task list state.
- Affected specs: adds `generation-task-list` and updates `system-workspace-navigation`.
- No new runtime dependencies are expected.
- No backend API implementation is required in this change.
