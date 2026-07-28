from __future__ import annotations

from fastapi import APIRouter, HTTPException, Response, status

from ..config import DRAFTS_DIR
from ..repositories import FileDraftRepository
from ..schemas import (
    DraftEnvelope,
    DraftPayloadRequest,
    RenderedRequirementDocument,
    RequirementDraftValidationResult,
)
from ..services import (
    export_requirement_spec_markdown,
    render_requirement_spec_markdown,
    validate_requirement_draft,
)

router = APIRouter(prefix="/api/drafts", tags=["drafts"])
repository = FileDraftRepository(DRAFTS_DIR)


@router.post("", response_model=DraftEnvelope, status_code=status.HTTP_201_CREATED)
def create_draft(payload: DraftPayloadRequest) -> DraftEnvelope:
    return repository.create_draft(payload.draft)


@router.get("/{draft_id}", response_model=DraftEnvelope)
def get_draft(draft_id: str) -> DraftEnvelope:
    return _get_required_draft(draft_id)


@router.put("/{draft_id}", response_model=DraftEnvelope)
def update_draft(draft_id: str, payload: DraftPayloadRequest) -> DraftEnvelope:
    draft = repository.update_draft(draft_id, payload.draft)

    if draft is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Draft '{draft_id}' was not found.",
        )

    return draft


@router.post("/{draft_id}/render-spec", response_model=RenderedRequirementDocument)
def render_draft_spec(draft_id: str) -> RenderedRequirementDocument:
    return render_requirement_spec_markdown(_get_required_draft(draft_id))


@router.post("/{draft_id}/validate", response_model=RequirementDraftValidationResult)
def validate_draft(draft_id: str) -> RequirementDraftValidationResult:
    return validate_requirement_draft(_get_required_draft(draft_id))


@router.get("/{draft_id}/export-spec")
def export_draft_spec(draft_id: str) -> Response:
    exported_document = export_requirement_spec_markdown(_get_required_draft(draft_id))

    return Response(
        content=exported_document.content.encode("utf-8"),
        media_type=exported_document.media_type,
        headers={
            "Content-Disposition": exported_document.content_disposition,
        },
    )


def _get_required_draft(draft_id: str) -> DraftEnvelope:
    draft = repository.get_draft(draft_id)

    if draft is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Draft '{draft_id}' was not found.",
        )

    return draft
