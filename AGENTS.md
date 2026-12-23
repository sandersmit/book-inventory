# AGENTS.md

Guidance for AI coding agents working in this repository.

## Agent guidance

Follow these repository-specific instructions alongside any user-global agent instructions.

## Project overview

This book inventory application uses the Next.js App Router. Routes are in `app/`, shared components are in `components/`, and database and AI code is in `lib/`.

## Tech stack

- Next.js, React, TypeScript, and Tailwind CSS
- Drizzle ORM and PostgreSQL, including `unaccent` and `vector` extensions
- pnpm lockfile and package scripts in `package.json`

## Commands

Run these from the repository root:

- `pnpm dev`: start the development server.
- `pnpm build`: build the application.
- `pnpm start`: start the built application.
- `pnpm db:generate`: generate Drizzle migrations.

There are no test or lint scripts in the current package manifest. Run relevant available checks for the change and report any limitations. Database commands require appropriate configuration; see `README.md` and `package.json`.

## Code conventions

- Follow the existing TypeScript, React, and component patterns.
- Keep database schema and queries in `lib/db/` and reusable UI in `components/`.
- Add focused tests for changed behavior when suitable test infrastructure exists.

## Git and boundaries

- Do not commit environment files, database credentials, or other secrets.
- Bootstrap, migrations, seeds, and embedding scripts can modify databases or call external services; inspect their effects and target before running them.
- Avoid regenerating the pnpm lockfile unless dependencies change.
