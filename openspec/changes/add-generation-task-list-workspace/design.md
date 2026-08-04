## Context

The frontend now uses a system workspace shell with top-level navigation for project overview, architecture design, module requirement design, document generation, and settings. The user wants to add a new workspace-level feature named Generation Task List that records submitted generation tasks across document generation, code generation, and later agent-driven workflows.

This change is intentionally frontend-first. It should establish the navigation, page layout, task data model, API wrapper boundary, and interaction hooks that future backend/agent work can connect to. It should not implement actual generation execution, backend persistence, worker scheduling, streaming, or artifact production.

## Goals / Non-Goals

**Goals:**

- Add Generation Task List as a top-level workspace navigation entry.
- Provide a routed task list page for submitted generation jobs.
- Define a reusable frontend task model that can represent document, code, architecture, and requirement generation.
- Provide list filtering, status summaries, task detail viewing, and action handlers with non-functional placeholder behavior.
- Create frontend API boundary functions that describe the future backend contract while keeping the current UI runnable without backend implementation.
- Keep the UI Chinese-first and consistent with the current system workspace shell.

**Non-Goals:**

- Implement backend task storage or APIs.
- Implement agent thread creation, scheduling, execution, or cancellation.
- Implement SSE/WebSocket log streaming.
- Implement real document or code generation.
- Implement generated artifact download or preview beyond placeholder/result affordances.
- Change existing requirement draft persistence, validation, rendering, or export flows.

## Decisions

1. Treat Generation Task List as a workspace-level feature, not a subpage of Document Generation.

   Document generation and code generation are sources of tasks, but the task list is a cross-feature queue/history surface. Placing it at the same navigation level as other features keeps future generation sources from being forced under the document feature.

2. Add a frontend task model before backend implementation.

   The frontend should define `GenerationTask`, `GenerationTaskKind`, `GenerationTaskStatus`, task event, and artifact-shaped types now. This makes later backend work a matter of wiring real responses into a known model instead of redesigning the UI.

3. Use local mock or static placeholder data for the first page.

   The current change should be demonstrable without backend support. Mock tasks can show the intended table, summary cards, status tags, progress indicators, and detail drawer while API wrapper functions remain ready for future backend integration.

4. Use an API wrapper boundary but do not call failing endpoints by default.

   The frontend can include API functions such as list, get, create, cancel, and event URL builders, but the first task list page should not depend on unimplemented backend endpoints to render. This avoids breaking local development while making the future contract visible in code.

5. Prefer a detail drawer over route-per-task for the first implementation.

   A drawer keeps task inspection fast inside the workbench-style application and avoids adding deep-link complexity before task persistence exists. Future work can add task detail routes if stable task IDs become shareable.

## Risks / Trade-offs

- Mock data may be mistaken for real records -> Label the first page state clearly through UI copy and keep action feedback informational.
- API contract may evolve when backend agent execution is designed -> Keep wrapper names and types broad enough to absorb backend shape changes.
- Adding another navigation item may crowd the sidebar -> Use the existing navigation item pattern and concise Chinese labels/descriptions.
- Placeholder action handlers could create false expectations -> Use non-functional messages for refresh, cancel, retry, and result actions until backend support exists.
