---
name: feature-spec
description: Start the next roadmap phase of Silk Road Kitchen with spec-driven development — make a branch and write plan.md, requirements.md and validation.md after asking questions. Use when the user says "next phase", "specify the next feature" or "feature spec".
---

# Feature spec for the next roadmap phase

1. Read `specs/mission.md`, `specs/tech-stack.md`, `specs/roadmap.md` and `AGENTS.md`.
   Look at the design in `docs/wireframes/` and `docs/uml/`.
2. Find the first phase in `specs/roadmap.md` that still has unchecked items.
3. Create a git branch `phase-N-short-name` from `main`.
4. **Ask the user questions before writing anything**, grouped under three headings:
   plan, requirements, validation. Wait for the answers.
5. Create `specs/YYYY-MM-DD-feature-name/` (today's date) with:
   - `plan.md` — numbered task groups, small enough to check one by one;
   - `requirements.md` — scope, out of scope, decisions (with reasons), context from stakeholders;
   - `validation.md` — a checklist the user can check in the running app
     (which screen, which button, which exact text or number), plus `npx tsc --noEmit`.
6. Show the three files and ask the user to review them. Do not write code yet.

Rules: no new library that is not in `tech-stack.md`; keep the code readable for a
first-year student; if the spec and the design disagree, say so and fix the spec first.
