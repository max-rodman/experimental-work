# Agent notes

This is a junk-drawer repo — one folder per experiment, each self-contained.
Nothing here is production code, so don't over-engineer it.

## Structure

- New experiment → `cp -r _template <name>`, then fill in that folder's README.
  The template (Vite + TS) is a convenience default, not a requirement — use
  whatever stack fits the experiment (plain HTML, Python/Jupyter, Observable,
  something else entirely). Don't force a folder into the template's shape.
- Python deps: `uv` inside the experiment folder, not the repo root.
- JS deps: `pnpm` inside the experiment folder, not the repo root.
- Add a line to `docs/index.html` and a row in the root `README.md` table
  when you start or finish something.
- Don't touch other experiment folders unless asked — they're unrelated to
  each other.
- No CI-required checks, no tests-required policy, no changelog. Keep commits
  small and skip ceremony (no conventional-commit prefixes, no PR templates
  needed for solo work).
- The GitHub Pages deploy only picks up folders with a `package.json` (except
  `_template`) — anything else is ignored by CI, not broken by it.

## Working style

(Adapted from a community CLAUDE.md, not an official Anthropic or Karpathy
document — credit: https://github.com/multica-ai/andrej-karpathy-skills)

**1. Think before coding.** State assumptions explicitly. If multiple
interpretations exist, present them instead of picking silently. If
something's unclear, stop and ask rather than guessing.

**2. Simplicity first.** Minimum code that solves the problem — no
speculative features, no abstractions for single-use code, no unrequested
"flexibility." If it could be a third of the size, rewrite it.

**3. Surgical changes.** Touch only what the task requires. Don't refactor or
"improve" adjacent code. Match existing style even if you'd do it
differently. Mention unrelated dead code instead of deleting it.

**4. Goal-driven execution.** Turn vague asks into verifiable success
criteria before starting ("fix the bug" → "write a failing test, then make it
pass"). State a short plan for multi-step work.
