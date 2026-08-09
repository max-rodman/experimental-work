# experimental-work

Max's experiments, code, etc. Just messing around. Probably map and/or biking related!

Each folder is a self-contained experiment with its own dependencies. Nothing in
here is meant to be production-grade — some things will be abandoned half-finished,
and that's fine.

## Experiments

| Folder | Description | Status |
| --- | --- | --- |
| _(none yet)_ | | |

## Conventions

- One folder per experiment, named `kebab-case`.
- Each experiment folder has its own `README.md` (what it is, why, what you learned).
- Python experiments manage their own deps with [`uv`](https://github.com/astral-sh/uv) (`uv init`, `uv add`) so each has an isolated env + lockfile.
- JS experiments manage their own deps with `pnpm` in-folder.
- Add a row to the table above when you start something new.
