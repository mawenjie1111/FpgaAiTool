from __future__ import annotations

from pydantic import BaseModel


class RenderedRequirementDocument(BaseModel):
    draftId: str
    format: str
    renderedAt: str
    content: str
