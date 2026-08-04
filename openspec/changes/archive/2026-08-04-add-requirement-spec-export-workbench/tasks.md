## 1. Frontend Export Integration

- [x] 1.1 Add a frontend export API helper that requests the backend export endpoint and converts the response into a downloadable file payload with filename metadata.
- [x] 1.2 Extend the requirement draft store with export loading state, failure state, save-first and clean-first guards, and an async export action.
- [x] 1.3 Update the workbench UI to add an export action and surface export progress, save-required guidance, dirty-draft guidance, and export failures clearly.

## 2. Verification

- [x] 2.1 Verify that exporting a saved clean draft downloads the backend-generated Markdown file with the expected filename.
- [x] 2.2 Verify that unsaved drafts and dirty drafts are blocked with clear user-visible guidance instead of exporting stale content.
- [x] 2.3 Run frontend build verification and local export-flow checks against the backend export endpoint.
