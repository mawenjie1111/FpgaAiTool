## 1. Task Model And API Boundary

- [x] 1.1 Add frontend generation task types for task kind, status, events, artifacts, list filters, and create/cancel payloads.
- [x] 1.2 Add a generation task API wrapper with list, detail, create, cancel, and event endpoint helpers matching the future backend contract.
- [x] 1.3 Add local mock task data or a lightweight store so the first page renders without requiring backend task APIs.

## 2. Workspace Navigation And Routing

- [x] 2.1 Add a Generation Task List top-level navigation item to the workspace sidebar with Chinese visible copy and active-state support.
- [x] 2.2 Add a `/generation-tasks` route and route name for the Generation Task List page.
- [x] 2.3 Ensure the workspace header reflects the Generation Task List label and description when the route is active.

## 3. Generation Task List Page

- [x] 3.1 Create the Generation Task List view with status summary metrics for all, queued/running, succeeded, failed, and canceled tasks.
- [x] 3.2 Add task kind, task status, and text search controls that filter the displayed tasks.
- [x] 3.3 Render task rows with title, kind, source feature, status, progress, timestamps, and row actions.
- [x] 3.4 Add a task detail drawer or panel that shows metadata, input summary, agent/thread identifier, event log, artifacts, and error information when available.
- [x] 3.5 Add placeholder handlers for refresh, cancel, retry, and result access actions that provide clear feedback without requiring backend implementation.
- [x] 3.6 Ensure the page is responsive within the existing workspace shell on desktop and narrow viewport widths.

## 4. Verification

- [x] 4.1 Verify navigation reaches the Generation Task List route and active-state highlighting updates correctly.
- [x] 4.2 Verify filters, search, and detail inspection work against the local/mock task data.
- [x] 4.3 Run `npm run build`.
- [x] 4.4 Run `openspec validate --all`.
