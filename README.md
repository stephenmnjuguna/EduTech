# SomaSpark

SomaSpark is a learning project for mathematics, computational thinking, coding and AI literacy. The homepage hosts the Discovery Lab. Visitors can play four short activities, change their answers and take an idea into physical play. The lab uses temporary browser state and works without an account or database.

## Run locally

Use Node 24.15.0 and pnpm 9.15.2. In the prepared checkout, dependencies and the generated Prisma Client are already present.

```sh
pnpm dev
```

Open `http://localhost:3000/`. Choose Discover for shapes, Explore for numbers, Build for instructions or Create for a sorting rule. The course library, teacher workspace and sign-in links lead to the inherited application. Its course catalog has a local fixture fallback. Identity and persistent features depend on configuration and authorization.

For a fresh checkout, install the lockfile with `pnpm install --frozen-lockfile`. The postinstall script generates Prisma Client. The Prisma CLI expects a datasource URL in its configuration even for code generation. Generating the client and migrating or seeding a database are separate operations.


### Credential-free local setup

For public activity development without live services:

```sh
pnpm install --frozen-lockfile --ignore-scripts
MIGRATE_DATABASE_URL="postgresql://placeholder:placeholder@127.0.0.1:5432/somaspark_dev" pnpm prisma:generate
pnpm dev
```

The temporary datasource URL is only for Prisma Client generation.
It does not establish a live database connection.
Do not use it for migrations or seeding.

If parallel tests are unstable, use single-worker validation:

```sh
pnpm exec vitest run --maxWorkers=1 --no-file-parallelism
```

Live authentication and database persistence require
separately configured development infrastructure.

## Validate

```sh
pnpm exec tsc --noEmit --incremental false
pnpm lint
pnpm test:run
pnpm build
pnpm test:e2e:public
git diff --check
```

The public browser suite uses Playwright Chromium. Use a credential-free checkout for local public checks. The database integration test is opt-in and requires a separate disposable database. For a production build on your machine, run `pnpm start` after `pnpm build`.

## Project guide

- [Product vision](docs/PRODUCT_VISION.md) explains who the activities serve and how to support shared play.
- [Architecture](docs/ARCHITECTURE.md) describes the public activity engine and the inherited application.
- [Roadmap](docs/ROADMAP.md) lists proposed work in priority order.
- [Engineering log](docs/ENGINEERING_LOG.md) records foundation decisions. [Batch 02 handover](docs/REPAIR_BATCH_02_HANDOVER.md) contains the verification record.
- The inherited [Clerk setup](CLERK_SETUP.md), [production checklist](docs/production-readiness.md) and [rendering notes](docs/RENDERING.md) describe the platform services.

## Attribution

SomaSpark builds on the inherited EduTech / LearnBridge application. Original software copyright (c) 2026 Bryan. The original [MIT License](LICENSE) applies.
