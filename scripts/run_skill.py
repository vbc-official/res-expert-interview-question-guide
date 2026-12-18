#!/usr/bin/env python3
"""Python runner and input validator for res-expert-interview-question-guide."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "471",
  "slug": "res-expert-interview-question-guide",
  "title": "Preparing High-Leverage Questions for Domain Expert Interviews",
  "description": "Designs structured, non-leading interview guides for expert networks, user discovery, and investigative research to uncover tacit knowledge, real workflows, and hidden constraints.",
  "category": "Research, Learning & Critical Thinking",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Research Objective",
      "detail": "Key hypotheses to test or decisions riding on the interview."
    },
    {
      "field": "Expert Profile",
      "detail": "Role, seniority, domain tenure, and what they have directly observed."
    },
    {
      "field": "Time Budget",
      "detail": "Call duration (e.g., 30, 45, or 60 minutes)."
    },
    {
      "field": "Known Unknowns",
      "detail": "Specific blind spots, unit economics, or workflow steps that public research could not answer."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Map Hypotheses to Information Gaps",
      "actions": [
        "List the 3-5 core hypotheses or unknowns the interview must resolve.",
        "Eliminate any background questions that can be answered from public filings or documentation."
      ]
    },
    {
      "stepTitle": "Design the Time-Boxed Interview Arc",
      "actions": [
        "Allocate minutes across 4 phases: Warm-up & Role Context (5m), Core Workflow & Reality (20m), Deep-Dive Probes & Numbers (20m), Wrap-up & Referrals (5m).",
        "Mark 'Must-Ask' priority questions versus 'If-Time-Permits' follow-ups."
      ]
    },
    {
      "stepTitle": "Craft Non-Leading Questions and Follow-Up Probes",
      "actions": [
        "Rewrite leading or yes/no questions into open, concrete prompts ('Walk me through the last time X broke...').",
        "Pair each primary question with 2-3 tactical follow-up probes ('What happened next?', 'Roughly what % of cases?', 'Why didn't you use Y?')."
      ]
    },
    {
      "stepTitle": "Build Compliance & Bias Guardrails",
      "actions": [
        "Add reminders to avoid soliciting MNPI (material non-public information) or confidential employer trade secrets.",
        "Include neutral framing to avoid signaling your preferred answer."
      ]
    },
    {
      "stepTitle": "Prepare Post-Call Synthesis Template",
      "actions": [
        "Create a rapid note-taking grid aligned to the 3-5 core hypotheses.",
        "Include a closing question asking who else the expert recommends speaking with or what question you forgot to ask."
      ]
    }
  ],
  "rules": [
    "Time-Pacing Rule: Plan roughly 1 primary question per 6-8 minutes of call time (5-7 primary questions for a 45-minute call) to leave room for deep follow-up.",
    "Zero-Hypothetical Rule: Replace 'Would you pay for X?' with 'How much are you currently spending to solve X, and what budget line does it come from?'.",
    "Compliance Guardrail: Never ask an expert to disclose non-public financials, unannounced M&A, or proprietary client lists."
  ],
  "pitfalls": [
    "Cramming 25 rapid-fire questions into 45 minutes, turning the call into a shallow survey.",
    "Pitching your own idea and asking for validation instead of probing their actual problems.",
    "Wasting the first 15 minutes asking for basic definitions you could have read beforehand."
  ],
  "checklist": [
    "Hypothesis-to-question mapping table.",
    "Time-boxed interview script with prioritized primary questions and tactical probes.",
    "Compliance and non-leading phrasing check.",
    "Structured post-interview synthesis scorecard."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def export_markdown_report(payload: Dict[str, Any], out_path: Path) -> None:
    """Write a complete Markdown audit and checklist report to disk."""
    validation = validate_payload(payload)
    sections = [
        render_runbook(payload),
        "",
        "## Readiness Assessment",
        f"- Ready: {validation['ready']}",
        f"- Readiness Score: {validation['readinessPercent']}%",
        f"- Missing Fields: {', '.join(validation['missingFields']) or 'None'}",
        "",
        "## Key Rules & Guardrails",
    ]
    for rule in SKILL_SPEC["rules"]:
        sections.append(f"- {rule}")
    sections.append("")
    sections.append("## Common Pitfalls")
    for pitfall in SKILL_SPEC["pitfalls"]:
        sections.append(f"- {pitfall}")
    out_path.write_text("\n".join(sections) + "\n", encoding="utf-8")


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
