from __future__ import annotations

from datetime import datetime, timezone
from typing import Any

from ..schemas import DraftEnvelope, RenderedRequirementDocument


def render_requirement_spec_markdown(draft_envelope: DraftEnvelope) -> RenderedRequirementDocument:
    draft = draft_envelope.draft
    lines: list[str] = []

    title = (
        _text(_lookup(draft, "meta.documentTitle"))
        or _text(_lookup(draft, "basic.moduleName"))
        or _text(_lookup(draft, "basic.title"))
        or "FPGA Requirement Specification"
    )
    module_name = _text(_lookup(draft, "basic.moduleName"), "-")
    status = _text(_lookup(draft, "meta.status"), "-")
    author = _text(_lookup(draft, "meta.author"), "-")
    schema_version = _text(_lookup(draft, "meta.schemaVersion"), "v1")

    lines.append(f"# {title}")
    lines.append("")
    lines.append("## Document Metadata")
    lines.append("")
    lines.append(f"- Draft ID: `{draft_envelope.draftId}`")
    lines.append(f"- Schema Version: {schema_version}")
    lines.append(f"- Status: {status}")
    lines.append(f"- Author: {author}")
    lines.append(f"- Module Name: `{module_name}`")
    lines.append(f"- Last Saved At: {draft_envelope.updatedAt}")
    lines.append("")

    lines.extend(
        _section_with_paragraph(
            "Basic Information",
            [
                ("Module Name", module_name),
                ("Module Summary", _text(_lookup(draft, "basic.summary"), "-")),
                ("Description", _text(_lookup(draft, "basic.description"), "-")),
                ("Target HDL", _text(_lookup(draft, "basic.targetHdl"), "-")),
                ("Module Version", _text(_lookup(draft, "basic.version"), "-")),
            ],
        )
    )

    lines.extend(
        _section_with_paragraph(
            "Target Platform",
            [
                ("FPGA Vendor", _text(_lookup(draft, "platform.vendor"), "-")),
                ("Device", _text(_lookup(draft, "platform.device"), "-")),
                ("Target Frequency (MHz)", _text(_lookup(draft, "platform.targetFrequencyMHz"), "-")),
            ],
        )
    )

    lines.extend(
        _section_with_paragraph(
            "Clock And Reset",
            [
                ("Primary Clock Name", _text(_lookup(draft, "interfaces.clocking.primaryClock.name"), "-")),
                (
                    "Primary Clock Frequency (MHz)",
                    _text(_lookup(draft, "interfaces.clocking.primaryClock.frequencyMHz"), "-"),
                ),
                (
                    "Primary Clock Logic Constraint",
                    _text(_lookup(draft, "interfaces.clocking.primaryClock.logicConstraint"), "-"),
                ),
                ("Reference Clock Name", _text(_lookup(draft, "interfaces.clocking.referenceClock.name"), "-")),
                (
                    "Reference Clock Frequency (MHz)",
                    _text(_lookup(draft, "interfaces.clocking.referenceClock.frequencyMHz"), "-"),
                ),
                (
                    "Reference Clock Description",
                    _text(_lookup(draft, "interfaces.clocking.referenceClock.description"), "-"),
                ),
                ("Reset Name", _text(_lookup(draft, "interfaces.reset.name"), "-")),
                ("Reset Active Level", _text(_lookup(draft, "interfaces.reset.activeLevel"), "-")),
                ("Reset Style", _text(_lookup(draft, "interfaces.reset.style"), "-")),
            ],
        )
    )

    lines.append("## Signals")
    lines.append("")
    signals = _signal_list(draft)
    if not signals:
        lines.append("_No signals defined._")
    else:
        lines.append("| Name | Direction | Width | Gated | Gated Active Level | Gated Purpose | Description |")
        lines.append("| --- | --- | --- | --- | --- | --- | --- |")
        for signal in signals:
            lines.append(
                f"| {_cell(signal.get('name'))} | {_cell(signal.get('direction'))} | "
                f"{_cell(signal.get('widthExpression'))} | {_cell(_gated_label(signal))} | "
                f"{_cell(signal.get('gatedActiveLevel'))} | {_cell(signal.get('gatedDescription'))} | "
                f"{_cell(signal.get('description'))} |"
            )
    lines.append("")

    lines.extend(
        _section_with_paragraph(
            "Behavior",
            [
                ("Overview", _text(_lookup(draft, "behavior.overview"), "-")),
            ],
        )
    )

    lines.append("## IP Usage")
    lines.append("")
    ip_usage_enabled = _lookup(draft, "ipUsage.enabled")
    lines.append(f"- IP Enabled: {_text(ip_usage_enabled, 'false')}")
    lines.append("")

    ip_items = _list(_lookup(draft, "ipUsage.items"))
    if ip_usage_enabled is True and ip_items:
        for index, ip_item in enumerate(ip_items, start=1):
            lines.append(f"### IP {index}: {_text(ip_item.get('name'), '-')}")
            lines.append("")
            lines.append(f"- Purpose: {_text(ip_item.get('purpose'), '-')}")
            lines.append("")
    elif ip_usage_enabled is True:
        lines.append("_IP usage enabled but no IP items defined._")
        lines.append("")
    else:
        lines.append("_No IP usage declared._")
        lines.append("")

    lines.append("## Verification")
    lines.append("")
    lines.append(f"- Testbench Required: {_text(_lookup(draft, 'verification.testbenchRequired'), '-')}")
    lines.append("")

    scenarios = _list(_lookup(draft, "verification.scenarios"))
    if not scenarios:
        lines.append("_No verification scenarios defined._")
    else:
        for index, scenario in enumerate(scenarios, start=1):
            lines.append(f"### Scenario {index}: {_text(scenario.get('title'), '-')}")
            lines.append("")
            lines.append(f"- Stimulus: {_text(scenario.get('stimulus'), '-')}")
            lines.append(f"- Expected Result: {_text(scenario.get('expectedResult'), '-')}")
            lines.append("")

    lines.extend(
        _section_with_paragraph(
            "Generation Preferences",
            [
                ("Generate Testbench Template", _text(_lookup(draft, "generation.generateTestbench"), "-")),
                ("Output Document Format", _text(_lookup(draft, "generation.outputDocumentFormat"), "-")),
            ],
        )
    )

    return RenderedRequirementDocument(
        draftId=draft_envelope.draftId,
        format="markdown",
        renderedAt=_utc_timestamp(),
        content="\n".join(lines).strip() + "\n",
    )


def _section_with_paragraph(title: str, items: list[tuple[str, str]]) -> list[str]:
    lines = [f"## {title}", ""]
    for label, value in items:
        lines.append(f"- {label}: {value}")
    lines.append("")
    return lines


def _signal_list(source: dict[str, Any]) -> list[dict[str, Any]]:
    signals = _list(_lookup(source, "interfaces.signals"))
    if not signals:
        signals = _list(_lookup(source, "interfaces.ports"))

    return _with_legacy_gated_signal(signals, _lookup(source, "interfaces.gatedSignal"))


def _with_legacy_gated_signal(
    signals: list[dict[str, Any]],
    legacy_gated_signal: Any,
) -> list[dict[str, Any]]:
    if not isinstance(legacy_gated_signal, dict) or not _text(legacy_gated_signal.get("name")):
        return signals

    normalized_signals = [dict(signal) for signal in signals]
    gated_name = _text(legacy_gated_signal.get("name"))
    gated_metadata = {
        "isGated": True,
        "gatedActiveLevel": legacy_gated_signal.get("activeLevel"),
        "gatedDescription": legacy_gated_signal.get("purpose"),
    }

    for signal in normalized_signals:
        if _text(signal.get("name")) == gated_name:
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


def _text(value: Any, fallback: str = "") -> str:
    if value is None:
        return fallback
    if isinstance(value, bool):
        return "true" if value else "false"
    text = str(value).strip()
    return text if text else fallback


def _cell(value: Any) -> str:
    text = _text(value, "-")
    return text.replace("\n", "<br />").replace("|", "\\|")


def _gated_label(signal: dict[str, Any]) -> str:
    return "Yes" if signal.get("isGated") is True else "No"


def _utc_timestamp() -> str:
    return datetime.now(timezone.utc).isoformat()
