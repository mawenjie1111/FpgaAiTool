## 1. Backend Export API

- [x] 1.1 Add backend export helper logic that converts a saved requirement draft into a downloadable Markdown attachment with deterministic filename metadata.
- [x] 1.2 Add a backend `GET` export endpoint for saved draft identifiers and return a not-found response for unknown draft IDs.
- [x] 1.3 Update backend documentation and contract references for the new export endpoint.

## 2. Verification

- [x] 2.1 Verify that exporting an existing saved draft returns attachment headers, Markdown content type, and rendered document content.
- [x] 2.2 Verify filename derivation for drafts with human-readable names and fallback naming for drafts without usable names.
- [x] 2.3 Run backend syntax and endpoint verification locally for the new export flow.
