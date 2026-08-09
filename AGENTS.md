# Agent notes

This is a junk-drawer repo — one folder per experiment, each self-contained.
Nothing here is production code, so don't over-engineer it.

- New experiment → `cp -r _template <name>`, then fill in that folder's README.
- Python deps: `uv` inside the experiment folder, not the repo root.
- JS deps: `pnpm` inside the experiment folder, not the repo root.
- Add a row to the table in the root `README.md` when you start or finish something.
- Don't touch other experiment folders unless asked — they're unrelated to each other.
- No CI, no tests-required policy, no changelog. Keep commits small and skip
  ceremony (no conventional-commit prefixes, no PR templates needed for solo work).
