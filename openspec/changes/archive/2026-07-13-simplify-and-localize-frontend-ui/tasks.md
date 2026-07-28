## 1. Shell and Landing Page Simplification

- [x] 1.1 Update the application shell copy in `src/App.vue` and `src/stores/app.ts` so the product title, subtitle, route labels, and current-view labels describe the FPGA requirement tool in Chinese.
- [x] 1.2 Simplify `src/views/HomeView.vue` by removing source-layout and starter-template diagnostics content from the user-facing page.
- [x] 1.3 Replace the remaining home-route messaging and call-to-action copy with concise Chinese product guidance that points users toward the requirement workbench.

## 2. Chinese Localization of Shared Visible Content

- [x] 2.1 Translate starter/home fixture content in `src/api/starter.ts` so summary cards and workflow guidance are shown in Chinese.
- [x] 2.2 Review shared component-visible text such as button labels, tags, card headings, and empty-state copy, and translate any remaining English strings in user-facing surfaces.

## 3. Requirement Workbench Localization

- [x] 3.1 Translate workbench-level section headers, sidebar labels, panel headings, and draft-status text in `src/views/RequirementWorkbenchView.vue`.
- [x] 3.2 Translate the FPGA requirement form definition in `src/config/forms/fpga-requirement-form.ts`, including section titles, group titles, field labels, descriptions, placeholders, option labels, and repeated-item action text.
- [x] 3.3 Preserve the current field IDs, binding paths, and stored value contract while applying the Chinese display metadata updates.

## 4. Verification

- [x] 4.1 Review the home route and workbench route to confirm project-structure and starter-diagnostic content are no longer exposed in the user-facing UI.
- [x] 4.2 Review the rendered workbench to confirm visible shell text, field text, repeated-list actions, and empty states are consistently shown in Chinese.
- [x] 4.3 Run the project's build/type verification step and resolve any issues introduced by the UI simplification and localization changes.
