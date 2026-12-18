# Preparing High-Leverage Questions for Domain Expert Interviews (Chuẩn bị bộ câu hỏi đòn bẩy cao cho phỏng vấn chuyên gia)

> **Category / Danh mục:** Research, Learning & Critical Thinking | **Repository:** `vbc-official/res-expert-interview-question-guide` | **License:** MIT

- **EN:** Designs structured, non-leading interview guides for expert networks, user discovery, and investigative research to uncover tacit knowledge, real workflows, and hidden constraints.
- **VI:** **Chuẩn bị bộ câu hỏi đòn bẩy cao cho phỏng vấn chuyên gia** - Thiết kế kịch bản phỏng vấn có cấu trúc, không dẫn dắt cho mạng lưới chuyên gia, khám phá người dùng và nghiên cứu điều tra để khai thác tri thức ngầm và rào cản thực tế.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Preparing High-Leverage Questions for Domain Expert Interviews** (**Chuẩn bị bộ câu hỏi đòn bẩy cao cho phỏng vấn chuyên gia**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Preparing for a 30-60 minute expert network call (GLG, AlphaSights), customer discovery interview, or technical SME briefing.
- Investigating a niche industry where public documentation is sparse or misleading.
- Ensuring limited expert time is spent on tacit operational realities rather than easily Googled basics.

**Sample Prompts (EN / VI):**
- *"Use `res-expert-interview-question-guide` to execute Preparing High-Leverage Questions for Domain Expert Interviews for my current project."*
- *"Áp dụng skill `res-expert-interview-question-guide` (Chuẩn bị bộ câu hỏi đòn bẩy cao cho phỏng vấn chuyên gia) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Preparing High-Leverage Questions for Domain Expert Interviews."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Never Ask Googleable Questions: Do pre-work so every minute with the expert probes non-public mechanics, trade-offs, and war stories.
- Past Behavior Over Hypotheticals: Ask about specific past decisions and actual numbers ('The Mom Test') rather than 'Would you use X?'.
- Funnel & Probe Design: Start with broad context-setting, then drill into concrete workflows, exceptions, and edge cases.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Research Objective** | Key hypotheses to test or decisions riding on the interview. |
| **Expert Profile** | Role, seniority, domain tenure, and what they have directly observed. |
| **Time Budget** | Call duration (e.g., 30, 45, or 60 minutes). |
| **Known Unknowns** | Specific blind spots, unit economics, or workflow steps that public research could not answer. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Research Objective": "<Key hypotheses to test or decisions riding on th>",
  "Expert Profile": "<Role, seniority, domain tenure, and what they ha>",
  "Time Budget": "<Call duration (e.g., 30, 45, or 60 minutes).>",
  "Known Unknowns": "<Specific blind spots, unit economics, or workflo>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Map Hypotheses to Information Gaps
  - List the 3-5 core hypotheses or unknowns the interview must resolve.
  - Eliminate any background questions that can be answered from public filings or documentation.

### Step 2: Design the Time-Boxed Interview Arc
  - Allocate minutes across 4 phases: Warm-up & Role Context (5m), Core Workflow & Reality (20m), Deep-Dive Probes & Numbers (20m), Wrap-up & Referrals (5m).
  - Mark 'Must-Ask' priority questions versus 'If-Time-Permits' follow-ups.

### Step 3: Craft Non-Leading Questions and Follow-Up Probes
  - Rewrite leading or yes/no questions into open, concrete prompts ('Walk me through the last time X broke...').
  - Pair each primary question with 2-3 tactical follow-up probes ('What happened next?', 'Roughly what % of cases?', 'Why didn't you use Y?').

### Step 4: Build Compliance & Bias Guardrails
  - Add reminders to avoid soliciting MNPI (material non-public information) or confidential employer trade secrets.
  - Include neutral framing to avoid signaling your preferred answer.

### Step 5: Prepare Post-Call Synthesis Template
  - Create a rapid note-taking grid aligned to the 3-5 core hypotheses.
  - Include a closing question asking who else the expert recommends speaking with or what question you forgot to ask.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Time-Pacing Rule: Plan roughly 1 primary question per 6-8 minutes of call time (5-7 primary questions for a 45-minute call) to leave room for deep follow-up.
- Zero-Hypothetical Rule: Replace 'Would you pay for X?' with 'How much are you currently spending to solve X, and what budget line does it come from?'.
- Compliance Guardrail: Never ask an expert to disclose non-public financials, unannounced M&A, or proprietary client lists.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Cramming 25 rapid-fire questions into 45 minutes, turning the call into a shallow survey.
- [!] Pitching your own idea and asking for validation instead of probing their actual problems.
- [!] Wasting the first 15 minutes asking for basic definitions you could have read beforehand.

### Verification Checklist
- [ ] Hypothesis-to-question mapping table.
- [ ] Time-boxed interview script with prioritized primary questions and tactical probes.
- [ ] Compliance and non-leading phrasing check.
- [ ] Structured post-interview synthesis scorecard.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/res-expert-interview-question-guide.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\res-expert-interview-question-guide` (Windows) or `~/.gemini/config/plugins/res-expert-interview-question-guide` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/res-expert-interview-question-guide/` into `.agents/skills/res-expert-interview-question-guide` or `.claude/skills/res-expert-interview-question-guide`.

### Repository Layout / Cấu trúc tệp
```text
res-expert-interview-question-guide/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/res-expert-interview-question-guide/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
