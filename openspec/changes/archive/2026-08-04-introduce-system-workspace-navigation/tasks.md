## 1. Workspace Shell And Navigation

- [x] 1.1 Replace the current top navigation shell with a persistent left workspace navigation and a right-hand routed content area.
- [x] 1.2 Add top-level navigation entries for Project Overview, Architecture Design, Module Requirement Design, Document Generation, and Settings with active-state highlighting.
- [x] 1.3 Make the root route land on the workspace overview surface so the application opens inside the new system shell.

## 2. Routes And Placeholder Views

- [x] 2.1 Add routed views for Project Overview, Architecture Design, Document Generation, and Settings.
- [x] 2.2 Add a Module Requirement Design route that hosts the existing FPGA requirement workbench.
- [x] 2.3 Preserve the prior workbench path as a redirect or alias so existing links continue to reach Module Requirement Design.
- [x] 2.4 Provide clear localized placeholder content for Architecture Design, Document Generation, and Settings until their business workflows are implemented.

## 3. Workbench Relocation

- [x] 3.1 Move the existing FPGA requirement workbench into the Module Requirement Design feature without losing its internal chapter navigation or draft actions.
- [x] 3.2 Keep the existing save, load, validation, preview, and export flows working after the workbench is mounted inside the new system shell.
- [x] 3.3 Ensure the workbench still renders correctly in the new main workspace area on common desktop and narrow viewport sizes.

## 4. Verification

- [x] 4.1 Verify that the left navigation switches between all top-level routes and that the active item updates correctly.
- [x] 4.2 Verify that the Module Requirement Design route still exposes the existing workbench behaviors after relocation.
- [x] 4.3 Run frontend type/build verification after the shell and routing restructure.
