from __future__ import annotations

from typing import Literal

from pydantic import BaseModel, Field


ValidationSeverity = Literal["error", "warning"]
ValidationStatus = Literal["valid", "warning", "invalid"]


class RequirementDraftValidationIssue(BaseModel):
    severity: ValidationSeverity
    path: str
    message: str


class RequirementDraftValidationSummary(BaseModel):
    status: ValidationStatus
    errorCount: int = 0
    warningCount: int = 0
    issueCount: int = 0


class RequirementDraftValidationResult(BaseModel):
    draftId: str
    validatedAt: str
    isValid: bool
    summary: RequirementDraftValidationSummary
    issues: list[RequirementDraftValidationIssue] = Field(default_factory=list)
