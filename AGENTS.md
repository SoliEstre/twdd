# Public repository rules

This repository is the public surface of Test-Window-Driven Development (TWDD). Keep every change safe to publish.

## Read before changing files

1. Read `README.md`, `docs/status.md`, and the document you will change.
2. Use English for the main document. Update the matching Korean document when meaning changes.
3. Treat `ai/twdd-spec.md` as a dense expert and machine-readable projection, not as permission to invent missing decisions.
4. Treat `skills/twdd/SKILL.md` as the canonical agent workflow. Keep Codex, Claude Code, Gemini CLI, and human documentation aligned with it.

## Public boundary

- Never add secrets, personal data, private links, internal reports, agent transcripts, local paths, or private case details.
- Separate verified facts, inferences, research proposals, and unresolved questions.
- Describe TWDD as a research-stage proposal. Do not claim novelty or improvements in speed, quality, or safety without public comparative evidence.
- Preserve the distinction between project-owned MIT-licensed material and linked third-party material.

## Writing level

- The introduction site uses L1.1.1: everyday language, short sentences, and explanations before technical terms.
- General documents use L1.1.1 through L1.2.2: plain language with a small amount of defined terminology.
- `ai/` uses L5.5.5: compact expert terminology, explicit invariants, formal states, provenance, and failure conditions.

## Method rules

- Safety, money, authorization, data integrity, and legal boundaries always outrank window completion.
- Classify expected failures as `Abort`, `Isolate`, `Degrade`, or `Continue` before a live window.
- Treat unclassified failures as `Abort`.
- Never hide, swallow, or count a recovered exception as a passing scenario.
- Turn live incidents into fixtures, simulators, or record/replay assets whenever feasible.
- Keep TWDD complementary to IDD, TDD, contract-first work, and domain safety controls.
- Keep the skill agent-neutral. Put runtime-specific metadata in `.codex-plugin/`, `.claude-plugin/`, `gemini-extension.json`, or `skills/twdd/agents/` rather than forking the workflow.

## Documentation checks

- Run `node scripts/validate-public.mjs` before committing or publishing.
- Run the skill-structure validator and `node skills/twdd/scripts/validate-window.mjs <fixture>` when the skill or its artifact shape changes.
- Keep English and Korean navigation valid.
- Use relative repository links when possible.
- Keep README, site, documents, `llms.txt`, and the AI specification aligned on the lifecycle, error policy, and research status.
- Keep GitHub Pages as a replaceable host for the static `site/` directory.
