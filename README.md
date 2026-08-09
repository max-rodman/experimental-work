# experimental-work

Max's experiments, code, etc. Just messing around. Probably map and/or biking related!

Each folder is a self-contained experiment with its own dependencies. Nothing in
here is meant to be production-grade — some things will be abandoned half-finished,
and that's fine.

## Experiments

| Folder | Description | Status |
| --- | --- | --- |
| [hello-world](hello-world) | Hello world, hyperlinked as a Rickroll | working |

## Getting started

```bash
cp -r _template <name>
cd <name>
pnpm install
pnpm dev
```

The `_template` folder (Vite + TypeScript) is a convenience default for
web experiments, not a requirement — nothing here locks you into a
particular stack. A folder can just as easily be a plain HTML file, a
Jupyter notebook, an Observable-style script, or whatever the experiment
actually calls for. The only thing every experiment shares is living in
its own top-level folder with its own README.

Finished web experiments deploy automatically on push to `main` — see
[Deployment](#deployment).

## Conventions

- One folder per experiment, named `kebab-case`.
- Each experiment folder has its own `README.md` (what it is, why, what you learned).
- Python experiments manage their own deps with [`uv`](https://github.com/astral-sh/uv) (`uv init`, `uv add`) so each has an isolated env + lockfile.
- JS experiments manage their own deps with `pnpm` in-folder.
- Add a row to the table above when you start something new.

## Deployment

Any folder with a `package.json` (except `_template`) gets built and
published to `https://max-rodman.github.io/experimental-work/<name>/` by
[.github/workflows/deploy.yml](.github/workflows/deploy.yml) on every push
to `main`. Folders without a `package.json` are ignored, not broken — this
only applies if/when an experiment wants a public demo. Add a link to
[docs/index.html](docs/index.html) when you want an experiment listed on
the landing page.

Requires enabling GitHub Pages once, with **Source: GitHub Actions**, in
the repo's Settings → Pages.
