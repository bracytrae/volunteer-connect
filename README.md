# VolunteerConnect

VolunteerConnect helps college students discover real volunteer programs, save opportunities, and track service hours. This educational application uses a **shared demo student**. Changes are visible to every visitor; enter demonstration data only. Saving an opportunity does not register you with its organization.

## Current deployment status

The [Google Cloud application](https://volunteerconnect-935566074245.us-central1.run.app) uses **Neon Free PostgreSQL**. [PR #5](https://github.com/bracytrae/volunteer-connect/pull/5) triggered [successful automatic deployment 49068723205](https://github.com/bracytrae/volunteer-connect/actions/runs/49068723205); revision `volunteerconnect-00011-zay` passed public checks on December 12, 2026. Search, recommendations, saving, hour logging, removal and refresh persistence work online, including after Neon wakes from idle. The old Cloud SQL instance was deleted with explicit approval; project-level checks found no retained/final backups. Later documentation rollouts appear in [GitHub Actions](https://github.com/bracytrae/volunteer-connect/actions).

## Technology and architecture

The browser uses HTML, CSS and JavaScript served by Node.js 22 / Express. REST endpoints use parameterized PostgreSQL queries through `pg`. PostgreSQL 16 stores the shared student, opportunities, saved items and service-hour records. Jest/Supertest tests API behavior; a separate integration script exercises real PostgreSQL. Docker packages the application, and GitHub Actions tests and deploys it to Google Cloud Run.

The web service is stateless so Cloud Run can scale to zero while PostgreSQL retains data. `DATABASE_URL` allows the database provider to change without rewriting API queries. For Neon, the web service can use a pooled TLS connection and migrations a direct TLS connection. Passwords and connection URLs belong in Secret Manager, with a dedicated runtime identity. GitHub uses short-lived federation rather than a downloaded service-account key.

We chose a shared demo user to focus the coursework on volunteering workflows. Recommendations use local TF-IDF similarity to avoid an external model/API bill. Removing a saved item preserves completed service-hour records. A curated directory avoids inventing volunteer availability or depending on a paid listings feed.

## Features

The directory now contains 12 real, ongoing volunteer programs from official organization pages, checked December 12, 2026. It includes Twin Cities and remote options. Each listing links to the organization's current openings/application information. Dates and available places are not invented; choose and confirm a shift on the official site. This is a curated directory, not an automatically refreshed feed or a booking integration.

“Save to tracker” stores your interest in the shared class tracker. It does **not** register you with the organization, and removing it does not cancel an external registration. Complete actual sign-up on the official website.

- Search by title, organization, description, location, or category; filter by category and date range.
- View full program details, follow official sign-up links, and save/remove opportunities from the tracker.
- Log service in quarter-hour increments; view saved opportunities, recent activity, and total hours. Removing a saved item preserves completed hour logs.
- Get interest-based recommendations using local TF-IDF and cosine similarity. Results explain matching words and exclude registered/past events. No generative AI API is called.

## Run locally

Requires Docker Desktop:

```sh
docker compose up --build
```

Open http://localhost:3000. Compose starts Express and PostgreSQL 16, applies the schema and seeds the official-source directory. Existing data survives application/container restarts. Stop with `docker compose down`; removing the database volume would remove local data. The Compose password is a disposable local development value, never a hosted credential. Docker Desktop supports macOS and Windows; Docker Engine with Compose supports Linux.

Alternatively, use Node.js 22 with PostgreSQL. Configure `DATABASE_URL` or standard `PGHOST`, `PGPORT`, `PGDATABASE`, `PGUSER`, and `PGPASSWORD` variables, then run:

```sh
npm ci
node scripts/migrate.cjs
npm start
```

Initialization creates missing tables and seeds the real catalog without clearing existing records. Historical sample rows remain for existing hour logs but are hidden from discovery. `.env.example` documents local configuration. `DIRECT_DATABASE_URL`, when set, overrides `DATABASE_URL` only for migrations; the web service uses `DATABASE_URL`. Never commit real credentials.

To run the container against an existing PostgreSQL server, put `DATABASE_URL` in a local `.env` file whose host is reachable from inside Docker (not container-local `localhost`), then run:

```sh
docker build -t volunteerconnect .
docker run --rm --env-file .env volunteerconnect node scripts/migrate.cjs
docker run --rm -p 3000:3000 --env-file .env volunteerconnect
```

For a hosted database, retain its TLS parameters. Do not disable certificate verification. Use a disposable database for development and integration tests.

## Tests

```sh
npm ci
npm run test:ci
```

The API/unit checks cover behavior, validation, search parameters, cancellation, recommendation ranking, and the official-source catalog. CI also creates an isolated PostgreSQL database, checks real database integration, and builds Docker.

For manual integration testing, use a **fresh disposable localhost database**:

```sh
CI=true DATABASE_URL=postgres://USER:PASSWORD@127.0.0.1:5432/DISPOSABLE_DB node scripts/check-postgres.cjs
```

This integration check creates sample registrations and hour logs. Never run it against the deployed database. It verifies repeatable initialization, filtering, details, recommendations, registration conflicts, hour totals, cancellation, and preserved hours.

## Google Cloud

- [Application URL](https://volunteerconnect-935566074245.us-central1.run.app)
- Project `recipe-sharing-app-cloud`, region `us-central1`, service `volunteerconnect`.
- Neon PostgreSQL 16 project `sweet-darkness-57745713`, organization plan verified as Free. Small 0.25-CU compute uses the plan's default idle suspension.
- Runtime uses the `volunteerconnect_app` database role with read/write table access; migration uses a separate owner credential and direct endpoint.
- `DATABASE_URL` comes from `volunteerconnect-neon-app-url`; migration URL from `volunteerconnect-neon-migration-url`, both in Secret Manager. No Cloud SQL socket binding remains on the active service or migration job.
- Dedicated private Artifact Registry repository `volunteerconnect`.
- Dedicated runtime and deployment identities, with keyless GitHub federation restricted to this repository's `main` branch.

The workflow tests first, builds/pushes the image, runs the migration job, and deploys a candidate without moving traffic. Read-only checks verify database-backed endpoints before promoting the tested revision. See [deployment and verification record](docs/DEPLOYMENT.md) for actual results and operations.

Cloud Run can scale to zero. The former Cloud SQL instance and its backup retention have been removed. Stopping Cloud SQL alone would leave storage/IP costs; the approved deletion eliminated that database resource. Previously accrued charges are not reversed. See [Google pricing](https://cloud.google.com/sql/pricing).

Neon Free is a separate provider plan with resource quotas. Google Cloud Run, builds, registry storage, secrets and network usage can still incur charges; a free database does not guarantee a zero Google Cloud bill. A portable local backup was restored and verified before the approved Cloud SQL deletion.

## AI-assisted development

ChatGPT helped scaffold the MVP and initial tests. Codex helped implement search/filter validation, event details, cancellation preserving hours, TF-IDF recommendations, sourced real listings, PostgreSQL integration checks and the candidate deployment workflow. Source comments identify assisted sections; [the AI usage log](docs/AI_USAGE_LOG.md) records specific work, corrections and verification.

Examples of iteration include supplementing mocked queries with real PostgreSQL checks, retaining completed hours when a saved item is removed, distinguishing saved interests from official registration, and checking a candidate before moving public traffic. Assistance was verified with tests, real database checks and browser workflows. Recommendations use text similarity, not a generative AI service. Copilot use is not claimed.

## API

| Route | Purpose |
|---|---|
| `GET /api/health` | Process health |
| `GET /api/ready` | Database readiness |
| `GET /api/categories` | Categories represented in the real directory |
| `GET /api/opportunities?q=&category=&from=&to=` | Search/filter events |
| `GET /api/opportunities/:id` | Event details |
| `GET /api/recommendations?interests=` | Up to three interest matches |
| `POST /api/registrations` | Save to the tracker with `{opportunityId}` (no external booking) |
| `DELETE /api/registrations/:opportunityId` | Remove from the tracker (does not cancel externally) |
| `POST /api/hours` | Log `{opportunityId, hours}` |
| `GET /api/dashboard` | Registrations, activity, totals |

## Evidence and limitations

- [Pull request #3](https://github.com/bracytrae/volunteer-connect/pull/3)
- [Pull request #4: real opportunities](https://github.com/bracytrae/volunteer-connect/pull/4)
- [Pull request #5: Neon and final technical documentation](https://github.com/bracytrae/volunteer-connect/pull/5)
- [GitHub Actions](https://github.com/bracytrae/volunteer-connect/actions)
- [Jira board](https://bracytrae.atlassian.net/jira/software/projects/VC/boards/2)
- [Sprint 2 notes](docs/SPRINT2_CICD.md) and [AI assistance log](docs/AI_USAGE_LOG.md)
- [Sprint 3 feature review and retrospective](docs/SPRINT3_FEATURES.md)
- [Public Confluence space](https://bracytrae.atlassian.net/wiki/spaces/VC/overview) and [published final project report](https://bracytrae.atlassian.net/wiki/spaces/VC/pages/2850817/Final+Project+Sprint+Reviews+Architecture+and+Deployment)
- [Direct public report link](https://bracytrae.atlassian.net/wiki/external/NDY5YzcyMzczODMyNDVmZmIzYWU2Y2MzMzYwNjZhOGQ)
- [Confluence documentation source](docs/CONFLUENCE_PROJECT.md)
- [Final project evidence checklist](docs/FINAL_SUBMISSION.md)
- [Line-by-line final rubric audit](docs/RUBRIC_AUDIT.md), including historical planning and access limitations
- [Reconstructed development timeline](docs/RECONSTRUCTED_DEVELOPMENT.md), sourced to commits/PRs and labeled separately from original sprint dates and hours

This class demonstration has no individual sign-in, data isolation, event capacity management, or independent verification of self-reported hours. Recommendations rank the real catalog's text. A production release would require individual accounts and authorization.

Jira's existing VC project is **team-managed**. Its Open setting permits signed-in site users, and [Atlassian does not support anonymous viewing for this project type](https://support.atlassian.com/jira-software-cloud/docs/next-gen-permissions/). The strict public-Jira submission item therefore needs instructor guidance or a separately planned project migration on an eligible plan; no paid upgrade or migration was performed. Confluence anonymous access was explicitly approved and verified with the **View only** role; an unauthenticated API check returned only the VC space and retrieved the report. Actual development hours remain unconfirmed and have not been fabricated. See the final checklist for these remaining grading gaps.
