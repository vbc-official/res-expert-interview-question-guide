import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
