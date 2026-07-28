from __future__ import annotations

from typing import Any

from pydantic import BaseModel, Field


class HealthResponse(BaseModel):
    status: str = "ok"


class DraftPayloadRequest(BaseModel):
    draft: dict[str, Any] = Field(default_factory=dict)


class DraftEnvelope(BaseModel):
    draftId: str
    draft: dict[str, Any] = Field(default_factory=dict)
    createdAt: str
    updatedAt: str
