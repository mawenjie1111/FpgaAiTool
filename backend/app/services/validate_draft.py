from __future__ import annotations

from datetime import datetime, timezone
from typing import Any

from ..schemas import (
    DraftEnvelope,
    RequirementDraftValidationIssue,
    RequirementDraftValidationResult,
    RequirementDraftValidationSummary,
)


def validate_requirement_draft(draft_envelope: DraftEnvelope) -> RequirementDraftValidationResult:
    draft = draft_envelope.draft
    issues: list[RequirementDraftValidationIssue] = []

    _require_text(draft, "meta.documentTitle", "Document Title", issues)
    _require_text(draft, "meta.status", "Document Status", issues)
    _require_text(draft, "basic.moduleName", "Module Name", issues)
    _require_text(draft, "basic.summary", "Module Summary", issues)
    _require_text(draft, "basic.targetHdl", "Target HDL", issues)
    _require_text(draft, "platform.vendor", "FPGA Vendor", issues)
    _require_text(draft, "platform.device", "Device", issues)
    _require_positive_number(draft, "platform.targetFrequencyMHz", "Target Frequency", issues)
    _require_text(draft, "interfaces.clocking.primaryClock.name", "Primary Clock Name", issues)
    _require_positive_number(
        draft,
        "interfaces.clocking.primaryClock.frequencyMHz",
        "Primary Clock Frequency",
        issues,
    )
    _require_text(draft, "interfaces.reset.name", "Reset Name", issues)
    _require_text(draft, "interfaces.reset.activeLevel", "Reset Active Level", issues)
    _require_text(draft, "interfaces.reset.style", "Reset Style", issues)
    _require_text(draft, "behavior.overview", "Behavior Overview", issues)
    _require_boolean(draft, "verification.testbenchRequired", "Testbench Required", issues)
    _require_boolean(draft, "generation.generateTestbench", "Generate Testbench", issues)
    _require_text(draft, "generation.outputDocumentFormat", "Output Document Format", issues)

    _validate_signals(draft, issues)
    _validate_clocking(draft, issues)
    _validate_ip_usage(draft, issues)
    _validate_verification(draft, issues)
    _append_warnings(draft, issues)

    error_count = sum(1 for issue in issues if issue.severity == "error")
    warning_count = sum(1 for issue in issues if issue.severity == "warning")

    if error_count > 0:
        status = "invalid"
    elif warning_count > 0:
        status = "warning"
    else:
        status = "valid"

    return RequirementDraftValidationResult(
        draftId=draft_envelope.draftId,
        validatedAt=_utc_timestamp(),
        isValid=error_count == 0,
        summary=RequirementDraftValidationSummary(
            status=status,
            errorCount=error_count,
            warningCount=warning_count,
            issueCount=len(issues),
        ),
        issues=issues,
    )


def _validate_clocking(source: dict[str, Any], issues: list[RequirementDraftValidationIssue]) -> None:
    reference_clock_name = _lookup(source, "interfaces.clocking.referenceClock.name")
    reference_clock_frequency = _lookup(source, "interfaces.clocking.referenceClock.frequencyMHz")

    if _has_text(reference_clock_name) and _to_number(reference_clock_frequency) is None:
        issues.append(
            _issue(
                "warning",
                "interfaces.clocking.referenceClock.frequencyMHz",
                "Consider filling in the reference clock frequency when a reference clock name is provided.",
            )
        )

    if _to_number(reference_clock_frequency) is not None and not _has_text(reference_clock_name):
        issues.append(
            _issue(
                "warning",
                "interfaces.clocking.referenceClock.name",
                "Consider filling in the reference clock name when a reference clock frequency is provided.",
            )
        )

    if not _has_text(_lookup(source, "interfaces.clocking.primaryClock.logicConstraint")):
        issues.append(
            _issue(
                "warning",
                "interfaces.clocking.primaryClock.logicConstraint",
                "Consider describing the primary clock logic constraint for downstream review.",
            )
        )


def _validate_signals(source: dict[str, Any], issues: list[RequirementDraftValidationIssue]) -> None:
    signals = _signal_list(source)

    if not signals:
        issues.append(_issue("error", "interfaces.signals", "Define at least one signal."))
        return

    for index, signal in enumerate(signals, start=1):
        path_prefix = f"interfaces.signals.{index - 1}"
        _require_text(signal, "name", f"Signal {index} Name", issues, path_prefix)
        _require_text(signal, "direction", f"Signal {index} Direction", issues, path_prefix)
        _require_text(signal, "widthExpression", f"Signal {index} Width Expression", issues, path_prefix)
        _require_text(signal, "description", f"Signal {index} Description", issues, path_prefix)
        _validate_signal_gating(signal, index, issues, path_prefix)


def _validate_signal_gating(
    signal: dict[str, Any],
    index: int,
    issues: list[RequirementDraftValidationIssue],
    path_prefix: str,
) -> None:
    if signal.get("isGated") is True:
        _require_text(
            signal,
            "gatedActiveLevel",
            f"Signal {index} Gated Active Level",
            issues,
            path_prefix,
        )
        _require_text(
            signal,
            "gatedDescription",
            f"Signal {index} Gated Description",
            issues,
            path_prefix,
        )
        return

    if _has_text(signal.get("gatedActiveLevel")) or _has_text(signal.get("gatedDescription")):
        issues.append(
            _issue(
                "warning",
                f"{path_prefix}.isGated",
                "Consider marking the signal as gated when gated details are provided.",
            )
        )


def _validate_ip_usage(source: dict[str, Any], issues: list[RequirementDraftValidationIssue]) -> None:
    ip_usage_enabled = _lookup(source, "ipUsage.enabled")
    ip_items = _list(_lookup(source, "ipUsage.items"))

    if ip_usage_enabled is not True:
        return

    if not ip_items:
        issues.append(
            _issue(
                "error",
                "ipUsage.items",
                "Define at least one IP item when IP usage is enabled.",
            )
        )
        return

    for index, ip_item in enumerate(ip_items, start=1):
        path_prefix = f"ipUsage.items.{index - 1}"
        _require_text(ip_item, "name", f"IP Item {index} Name", issues, path_prefix)
        _require_text(ip_item, "purpose", f"IP Item {index} Purpose", issues, path_prefix)


def _validate_verification(source: dict[str, Any], issues: list[RequirementDraftValidationIssue]) -> None:
    scenarios = _list(_lookup(source, "verification.scenarios"))
    testbench_required = _lookup(source, "verification.testbenchRequired")
    generate_testbench = _lookup(source, "generation.generateTestbench")

    if testbench_required is True or generate_testbench is True:
        if not scenarios:
            issues.append(
                _issue(
                    "error",
                    "verification.scenarios",
                    "Define at least one verification scenario when testbench work is expected.",
                )
            )

    for index, scenario in enumerate(scenarios, start=1):
        path_prefix = f"verification.scenarios.{index - 1}"
        _require_text(scenario, "title", f"Scenario {index} Title", issues, path_prefix)
        _require_text(scenario, "stimulus", f"Scenario {index} Stimulus", issues, path_prefix)
        _require_text(
            scenario,
            "expectedResult",
            f"Scenario {index} Expected Result",
            issues,
            path_prefix,
        )

    if generate_testbench is True and testbench_required is False:
        issues.append(
            _issue(
                "warning",
                "generation.generateTestbench",
                "Testbench template generation is enabled while testbench requirement is disabled.",
            )
        )


def _append_warnings(source: dict[str, Any], issues: list[RequirementDraftValidationIssue]) -> None:
    if not _has_text(_lookup(source, "meta.author")):
        issues.append(
            _issue(
                "warning",
                "meta.author",
                "Consider filling in the author so the draft source stays traceable.",
            )
        )

    if not _has_text(_lookup(source, "basic.version")):
        issues.append(
            _issue(
                "warning",
                "basic.version",
                "Consider filling in the module version for later iteration management.",
            )
        )


def _require_text(
    source: dict[str, Any],
    path: str,
    label: str,
    issues: list[RequirementDraftValidationIssue],
    path_prefix: str | None = None,
) -> None:
    value = _lookup(source, path)

    if _has_text(value):
        return

    issues.append(_issue("error", _join_path(path_prefix, path), f"Please fill in {label}."))


def _require_positive_number(
    source: dict[str, Any],
    path: str,
    label: str,
    issues: list[RequirementDraftValidationIssue],
) -> None:
    value = _lookup(source, path)
    number = _to_number(value)

    if number is None:
        issues.append(_issue("error", path, f"Please fill in {label}."))
        return

    if number <= 0:
        issues.append(_issue("error", path, f"{label} must be greater than 0."))


def _require_boolean(
    source: dict[str, Any],
    path: str,
    label: str,
    issues: list[RequirementDraftValidationIssue],
) -> None:
    value = _lookup(source, path)

    if isinstance(value, bool):
        return

    issues.append(_issue("error", path, f"Please specify {label}."))


def _issue(
    severity: str,
    path: str,
    message: str,
) -> RequirementDraftValidationIssue:
    return RequirementDraftValidationIssue(
        severity=severity,
        path=path,
        message=message,
    )


def _signal_list(source: dict[str, Any]) -> list[dict[str, Any]]:
    signals = _list(_lookup(source, "interfaces.signals"))
    if not signals:
        signals = _list(_lookup(source, "interfaces.ports"))

    return _with_legacy_gated_signal(signals, _lookup(source, "interfaces.gatedSignal"))


def _with_legacy_gated_signal(
    signals: list[dict[str, Any]],
    legacy_gated_signal: Any,
) -> list[dict[str, Any]]:
    if not isinstance(legacy_gated_signal, dict) or not _has_text(legacy_gated_signal.get("name")):
        return signals

    normalized_signals = [dict(signal) for signal in signals]
    gated_name = str(legacy_gated_signal.get("name")).strip()
    gated_metadata = {
        "isGated": True,
        "gatedActiveLevel": legacy_gated_signal.get("activeLevel"),
        "gatedDescription": legacy_gated_signal.get("purpose"),
    }

    for signal in normalized_signals:
        if _has_text(signal.get("name")) and str(signal.get("name")).strip() == gated_name:
            signal.update(gated_metadata)
            return normalized_signals

    normalized_signals.append(
        {
            "name": gated_name,
            "description": legacy_gated_signal.get("purpose"),
            **gated_metadata,
        }
    )

    return normalized_signals


def _lookup(source: dict[str, Any], path: str) -> Any:
    current: Any = source

    for segment in path.split("."):
        if not isinstance(current, dict):
            return None

        current = current.get(segment)
        if current is None:
            return None

    return current


def _list(value: Any) -> list[dict[str, Any]]:
    if isinstance(value, list):
        return [item for item in value if isinstance(item, dict)]
    return []


def _has_text(value: Any) -> bool:
    return isinstance(value, str) and value.strip() != ""


def _to_number(value: Any) -> float | None:
    if isinstance(value, bool):
        return None

    if isinstance(value, (int, float)):
        return float(value)

    return None


def _join_path(path_prefix: str | None, path: str) -> str:
    if not path_prefix:
        return path

    return f"{path_prefix}.{path}"


def _utc_timestamp() -> str:
    return datetime.now(timezone.utc).isoformat()
