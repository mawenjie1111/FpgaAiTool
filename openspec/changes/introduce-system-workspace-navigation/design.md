## Context

The frontend currently presents a compact shell with top navigation between a product overview and the FPGA requirement workbench. The product direction is expanding into a broader FPGA design assistance workspace where Architecture Design, Module Requirement Design, Document Generation, and Settings are peer-level functions.

The existing module requirement workbench already contains mature draft editing, persistence, validation, preview, and export workflows. This change should preserve those workflows while moving them into a larger system-level navigation structure.

## Goals / Non-Goals

**Goals:**
- Introduce a persistent left navigation for top-level product functions.
- Provide dedicated routed surfaces for Project Overview, Architecture Design, Module Requirement Design, Document Generation, and Settings.
- Host the existing FPGA requirement workbench under Module Requirement Design.
- Provide clear placeholder pages and click responses for not-yet-implemented major functions.
- Keep the first version frontend-only and avoid backend or data-model changes.

**Non-Goals:**
- Implement architecture design business logic.
- Implement project-level document generation business logic.
- Implement persistent settings storage.
- Redesign the internal FPGA requirement form model or backend draft APIs.
- Add multi-project data management in this change.

## Decisions

### Use a system workspace shell with left navigation

The application should move from the current top navigation to a persistent left navigation because the future product shape has several peer-level workflows. A left navigation keeps the product structure visible while allowing each feature page to own its internal layout.

Alternatives considered:
- Keep the top navigation and add more links: simpler, but it will become crowded as Architecture Design, Document Generation, and Settings grow.
- Use tabs inside the current workbench: fast, but it would incorrectly make Architecture Design and Document Generation feel subordinate to module requirements.

### Route each top-level function to a dedicated view

Each major function should have a route and view surface even when the first version is a placeholder. This gives click behavior, active navigation state, and future extension points without coupling unrelated workflows into one component.

Initial route shape:
- `/overview` for Project Overview
- `/architecture` for Architecture Design
- `/requirements` for Module Requirement Design
- `/documents` for Document Generation
- `/settings` for Settings

The default route can redirect to `/overview` or render the overview view directly.

### Preserve the existing requirement workbench as the module requirement feature

The current FPGA requirement workbench should be reused rather than rewritten. It can either remain as the route component for `/requirements` or be wrapped by a lightweight `ModuleRequirementView` that provides the new page header and then renders the existing workbench.

Alternatives considered:
- Split the existing workbench into many smaller components during this change: useful later, but unnecessary for the navigation restructure and increases risk.
- Rebuild the module requirement UI from scratch: too much blast radius for a shell-level change.

### Use shared placeholder view patterns for unfinished functions

Architecture Design, Document Generation, and Settings should display intentional placeholder surfaces with localized Chinese copy and clear future scope. Their primary interactions can show non-blocking info feedback or simply navigate to the page. They should not pretend to implement missing business functionality.

## Risks / Trade-offs

- [Route rename can break existing `/workbench` links] -> Keep `/workbench` as an alias or redirect to `/requirements` during the transition.
- [Nested navigation can feel crowded] -> Treat the left navigation as system-level only and keep the existing workbench section navigation inside Module Requirement Design.
- [Placeholder pages may look like incomplete product surface] -> Make them explicit, quiet, and useful as extension points rather than marketing panels.
- [CSS changes could disturb the dense workbench layout] -> Scope shell layout styles separately from existing workbench panel styles and verify desktop/mobile responsiveness.

## Migration Plan

1. Add the system workspace shell and left navigation around `RouterView`.
2. Add the new route table and placeholder views.
3. Move or alias the existing requirement workbench to `/requirements`.
4. Preserve `/workbench` as a redirect or compatibility route if practical.
5. Run frontend type/build verification and manually check route switching and current workbench behavior.

Rollback is straightforward: restore the prior top-navigation shell and route table while leaving the requirement workbench store and backend APIs untouched.

## Open Questions

- Should `/` redirect to `/overview` or directly to `/requirements` for the current project phase?
- Should Project Overview be a real summary page now, or a lightweight placeholder until project-level state exists?
- Should the new shell title say "FPGA 设计辅助系统" or keep the current more requirement-focused product name?
