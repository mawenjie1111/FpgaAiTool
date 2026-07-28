from __future__ import annotations

from dataclasses import dataclass
import re
from typing import Any
from urllib.parse import quote

from ..schemas import DraftEnvelope
from .render_spec import render_requirement_spec_markdown


@dataclass(frozen=True)
class ExportedRequirementSpecification:
    filename: str
    media_type: str
    content: str
    content_disposition: str


def export_requirement_spec_markdown(draft_envelope: DraftEnvelope) -> ExportedRequirementSpecification:
    rendered_document = render_requirement_spec_markdown(draft_envelope)
    filename_base = _build_filename_base(draft_envelope)
    display_filename = f"fpga-requirement-{filename_base}.md"
    ascii_filename = f"fpga-requirement-{_build_ascii_filename_base(filename_base, draft_envelope.draftId)}.md"

    return ExportedRequirementSpecification(
        filename=display_filename,
        media_type="text/markdown",
        content=rendered_document.content,
        content_disposition=_build_content_disposition(display_filename, ascii_filename),
    )


def _build_filename_base(draft_envelope: DraftEnvelope) -> str:
    draft = draft_envelope.draft
    candidates = [
        _lookup(draft, "basic.moduleName"),
        _lookup(draft, "meta.documentTitle"),
        _lookup(draft, "basic.title"),
    ]

    for candidate in candidates:
        sanitized = _sanitize_filename_component(candidate)
        if sanitized:
            return sanitized

    return f"draft-{draft_envelope.draftId}"


def _build_ascii_filename_base(filename_base: str, draft_id: str) -> str:
    ascii_only = re.sub(r"[^A-Za-z0-9._-]+", "-", filename_base.encode("ascii", "ignore").decode("ascii"))
    ascii_only = re.sub(r"-{2,}", "-", ascii_only).strip(" .-_")

    if ascii_only:
        return ascii_only

    return f"draft-{draft_id}"


def _build_content_disposition(display_filename: str, ascii_filename: str) -> str:
    escaped_ascii_filename = ascii_filename.replace('"', "")
    encoded_display_filename = quote(display_filename, safe="")
    return f"attachment; filename=\"{escaped_ascii_filename}\"; filename*=UTF-8''{encoded_display_filename}"


def _sanitize_filename_component(value: Any) -> str:
    if value is None:
        return ""

    normalized = str(value).strip()
    if not normalized:
        return ""

    normalized = re.sub(r"\s+", "-", normalized)
    normalized = re.sub(r'[<>:"/\\\\|?*\x00-\x1f]', "-", normalized)
    normalized = re.sub(r"-{2,}", "-", normalized).strip(" .-_")

    if not normalized:
        return ""

    return normalized[:80].rstrip(" .-_")


def _lookup(source: dict[str, Any], path: str) -> Any:
    current: Any = source

    for segment in path.split("."):
        if not isinstance(current, dict):
            return None

        current = current.get(segment)
        if current is None:
            return None

    return current
