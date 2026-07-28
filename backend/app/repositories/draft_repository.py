from __future__ import annotations

import json
from datetime import datetime, timezone
from pathlib import Path
from uuid import uuid4

from ..schemas import DraftEnvelope


class FileDraftRepository:
    def __init__(self, drafts_dir: Path):
        self._drafts_dir = drafts_dir
        self._drafts_dir.mkdir(parents=True, exist_ok=True)

    def create_draft(self, draft: dict) -> DraftEnvelope:
        timestamp = _utc_timestamp()
        envelope = DraftEnvelope(
            draftId=uuid4().hex,
            draft=draft,
            createdAt=timestamp,
            updatedAt=timestamp,
        )
        self._write_envelope(envelope)
        return envelope

    def get_draft(self, draft_id: str) -> DraftEnvelope | None:
        draft_path = self._draft_path(draft_id)

        if not draft_path.exists():
            return None

        payload = json.loads(draft_path.read_text(encoding="utf-8"))
        return DraftEnvelope.model_validate(payload)

    def update_draft(self, draft_id: str, draft: dict) -> DraftEnvelope | None:
        current = self.get_draft(draft_id)

        if current is None:
            return None

        updated = current.model_copy(
            update={
                "draft": draft,
                "updatedAt": _utc_timestamp(),
            }
        )
        self._write_envelope(updated)
        return updated

    def _write_envelope(self, envelope: DraftEnvelope) -> None:
        draft_path = self._draft_path(envelope.draftId)
        draft_path.write_text(
            envelope.model_dump_json(indent=2),
            encoding="utf-8",
        )

    def _draft_path(self, draft_id: str) -> Path:
        return self._drafts_dir / f"{draft_id}.json"


def _utc_timestamp() -> str:
    return datetime.now(timezone.utc).isoformat()
