# casa-venus

Web app to run the house as a venue: events, film shoots, productions.
Same stack and layout as `../presupuesto-casa`.

## Conventions

- Code, comments and commits in English; user-facing copy in Spanish.
- Commit straight to `main`.
- **Pushing:** `origin` uses the `github-roma` host alias from `~/.ssh/config`.
- **Deploy:** Vercel (`npm run build`, output `dist/`). `vercel.json` rewrites every
  non-`/api` path to `index.html` for client-side routing.

## Stack

Vite + React 19 + react-router + TypeScript, linted with oxlint.

- `tsconfig.app.json` covers `src/` (bundler resolution, browser).
- `tsconfig.node.json` covers `vite.config.ts`, `server/` and `api/` (Node ESM,
  `nodenext`): relative imports there must end in `.js`, never `.ts`.
- `verbatimModuleSyntax` is on: type-only imports must say `import type`.
- `build` runs `tsc -b` first, so an unused variable fails the build.

## Layout

| Path | What |
| --- | --- |
| `src/` | The React app. Pages in `src/routes/`, helpers in `src/lib/`. |
| `api/` | Vercel functions (`export function GET(request)`), one file per endpoint. |
| `server/` | Logic shared by `api/` and the dev middleware in `vite.config.ts`. |

**Adding an endpoint** = `server/<name>.ts` with the logic, `api/<name>.ts` calling it,
and a matching middleware in `vite.config.ts` so `npm run dev` serves it too.
