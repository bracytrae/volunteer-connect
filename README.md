# VolunteerConnect

VolunteerConnect helps college students discover volunteer opportunities, register for events, and track service hours. This educational application uses a **shared demo student** and sample events. Changes are visible to every visitor; use sample data only.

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

Open http://localhost:3000. Compose starts Express and PostgreSQL 16. The schema and sample events initialize in a new database volume. Existing data survives application/container restarts. Stop with `docker compose down`; removing the database volume would remove local data.

Alternatively, use Node.js 22 with PostgreSQL. Configure `DATABASE_URL` or standard `PGHOST`, `PGPORT`, `PGDATABASE`, `PGUSER`, and `PGPASSWORD` variables, then run:

```sh
npm ci
node scripts/migrate.cjs
npm start
```

Initialization creates missing tables and sample events without clearing existing data or duplicating sample events. Never commit real credentials.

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
- Cloud SQL PostgreSQL instance `volunteerconnect-db`; password stored in Secret Manager.
- Dedicated private Artifact Registry repository `volunteerconnect`.
- Dedicated runtime and deployment identities, with keyless GitHub federation restricted to this repository's `main` branch.

The workflow tests first, builds/pushes the image, runs the migration job, and deploys a candidate without moving traffic. Read-only checks verify database-backed endpoints before promoting the tested revision. See [deployment and verification record](docs/DEPLOYMENT.md) for actual results and operations.

Cloud Run can scale to zero. **Cloud SQL has ongoing charges without app visitors.** Stopping it reduces compute charges but leaves storage/IP costs and disables database-backed features. See [Google pricing](https://cloud.google.com/sql/pricing).

## API

| Route | Purpose |
|---|---|
| `GET /api/health` | Process health |
| `GET /api/ready` | Database readiness |
| `GET /api/opportunities?q=&category=&from=&to=` | Search/filter events |
| `GET /api/opportunities/:id` | Event details |
| `GET /api/recommendations?interests=` | Up to three interest matches |
| `POST /api/registrations` | Save to the tracker with `{opportunityId}` (no external booking) |
| `DELETE /api/registrations/:opportunityId` | Remove from the tracker (does not cancel externally) |
| `POST /api/hours` | Log `{opportunityId, hours}` |
| `GET /api/dashboard` | Registrations, activity, totals |

## Evidence and limitations

- [Pull request #3](https://github.com/bracytrae/volunteer-connect/pull/3)
- [GitHub Actions](https://github.com/bracytrae/volunteer-connect/actions)
- [Jira board](https://bracytrae.atlassian.net/jira/software/projects/VC/boards/2)
- [Sprint 2 notes](docs/SPRINT2_CICD.md) and [AI assistance log](docs/AI_USAGE_LOG.md)

This class demonstration has no individual sign-in, data isolation, event capacity management, or independent verification of self-reported hours. Recommendations rank sample event content, without a trained generative model. A production release would require individual accounts and authorization.
