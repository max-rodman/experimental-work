# experiment-name

**What it is:** one or two sentences.

**Why:** what prompted this / what you're curious about.

**Status:** idea / in-progress / working / abandoned

**Stack:** Vite + TypeScript. Add libs as needed — nothing preinstalled beyond
that so experiments stay light. Common additions for this repo's usual
territory:

- Mapping: `pnpm add maplibre-gl` (or `leaflet` + `@types/leaflet`)
- Data viz: `pnpm add d3` (or `@observablehq/plot`)

**Notes / learnings:** fill in as you go.

---

## Starting a new experiment from this template

```bash
cp -r _template <name>
cd <name>
# edit package.json "name" field to match <name>
pnpm install
pnpm dev
```

`pnpm build` outputs to `dist/`. The root deploy workflow picks up any
folder with a `package.json` (except `_template`) and publishes its build
to `https://<user>.github.io/experimental-work/<name>/` automatically on
push to `main`.
