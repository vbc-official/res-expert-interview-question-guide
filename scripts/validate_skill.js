#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
