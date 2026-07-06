# Contributing to MiHashport Backend

Thanks for considering a contribution. This repo is one part of a larger
system (see the [README](README.md#part-of-mihashport)) — please read
[docs/PLAN.md](docs/PLAN.md) first to understand where this repo is headed
before picking up work.

## Finding work

- Maintainers turn [docs/PLAN.md](docs/PLAN.md) checklist items into GitHub
  issues. Don't start on undocumented work — if you have an idea that isn't in
  the plan, open an issue to discuss it first.
- **Comment on an issue to get assigned before starting.** This avoids two
  people duplicating the same work.
- Look for issues labeled `good first issue` if you're new to the codebase.

## Workflow

1. Fork the repo.
2. Branch off `main`:
   - `feat/<issue-number>-short-name` for new functionality
   - `fix/<issue-number>-short-name` for bug fixes
3. Make your change, scoped to the linked issue only.
4. Open a PR using the provided template, with a `Closes #<issue-number>` tag.
5. Address review feedback; keep the PR focused rather than expanding scope.

## Commit messages

- Single-line, imperative mood (e.g. `Add wallet balance endpoint`, not
  `Added` or `Adding`).
- No `Co-authored-by` lines.
- One commit per issue where practical.

## Code style

- TypeScript strict mode is on — don't weaken `tsconfig.json` to make code compile.
- Follow the existing modular layout: one folder per domain under
  `src/modules/<domain>/`, each with its own `*.module.ts`, `*.controller.ts`,
  `*.service.ts`, and `dto/`/`entities/` as needed.
- Validate all controller inputs with a DTO and `class-validator` decorators.
- Run `npm run lint` and `npm run format` before opening a PR.
- Add or update a unit test alongside any service/controller change.

## CI

All checks in `.github/workflows/ci.yml` (`npm run build`, `npm run test`)
must be green before a PR will be reviewed.

## A note on scope and tone

This project is under active development — expect gaps and incomplete
modules. Please stay within the scope of the issue you're addressing rather
than "fixing" unrelated things you notice along the way; open a new issue for
those instead. Maintainers may close PRs that are out of scope, stale, or
duplicate other in-progress work — this isn't personal, it's just how we keep
the queue manageable. Be respectful in review threads; we're all here to ship
something useful together.
