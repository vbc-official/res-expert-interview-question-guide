#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="471"
SKILL_SLUG="res-expert-interview-question-guide"
REPO_URL="https://github.com/vbc-official/res-expert-interview-question-guide.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Research Objective" "Key hypotheses to test or decisions riding on the interview."
  printf '  - %s: %s\n' "Expert Profile" "Role, seniority, domain tenure, and what they have directly observed."
  printf '  - %s: %s\n' "Time Budget" "Call duration (e.g., 30, 45, or 60 minutes)."
  printf '  - %s: %s\n' "Known Unknowns" "Specific blind spots, unit economics, or workflow steps that public research could not answer."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Hypothesis-to-question mapping table."
  printf '%s\n' "2. [ ] Time-boxed interview script with prioritized primary questions and tactical probes."
  printf '%s\n' "3. [ ] Compliance and non-leading phrasing check."
  printf '%s\n' "4. [ ] Structured post-interview synthesis scorecard."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
