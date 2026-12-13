# Deployment and verification record

## Current operating status — December 12, 2026

PR #3, PR #4 and PR #5 were merged and automatically deployed successfully:

- [Main run 49063768494](https://github.com/bracytrae/volunteer-connect/actions/runs/49063768494), merge `5bf2b437db7acf1f78c3f87b553cd668b2fcf380`.
- [Main run 49065508692](https://github.com/bracytrae/volunteer-connect/actions/runs/49065508692), merge `a955fdba8d879f408362338ba3f439caaadd2698`; revision `volunteerconnect-00007-niz` served 12 real listings with official links.
- [Main run 49068723205](https://github.com/bracytrae/volunteer-connect/actions/runs/49068723205), PR #5 merge `fd34f1781f336ef2c458ca4a5fb64cf9261c6c7c`; revision `volunteerconnect-00011-zay` served 100% traffic with the Neon secret configuration and no Cloud SQL binding. Final public checks passed; 12 sourced programs, 2.75 demonstration hours and zero saved items persisted across automatic rollout.

The developer subsequently requested stopping `volunteerconnect-db` and moving to a free database. The live app now works with Neon; Cloud SQL is no longer a dependency. After verified backup/restore and explicit deletion approval, the old instance was deleted. Operation `d9df5504-79c8-4b8c-860c-1fca00000032` completed successfully. The project instance list and retained/final backup list are empty. No final paid backup was created, and backup retention on deletion was disabled.

## Neon migration and live verification — December 12, 2026

- Connected organization `Trae`, with plan verified as `free`.
- Created PostgreSQL 16 project `sweet-darkness-57745713` in `aws-us-east-2`, with minimum/maximum compute 0.25 CU and plan-default idle suspension. No paid plan upgrade was selected.
- Restored the previously verified **local assignment backup**, not an exact Cloud SQL snapshot. Compared counts and content checksums for all four tables with the local source: one student, 16 opportunity records (12 real and four preserved samples), zero saved items and one 2.5-hour demo log matched.
- Created `volunteerconnect_app` with read/write access to application tables and no schema-object creation permission. The migration job uses an owner connection on the direct endpoint. Both URLs are kept in dedicated secrets, accessible to the existing runtime identity; the same Cloud Run identity executes the migration job, so secret IAM does not isolate the job owner credential from that identity.
- Updated the existing migration job and web service to remove Cloud SQL socket bindings, old PostgreSQL socket/user/database variables and password injection.
- Cloud migration execution `volunteerconnect-migrate-wm97t` succeeded against Neon.
- Candidate `volunteerconnect-00009-bem` passed read-only smoke checks before receiving 100% traffic. The public URL passed again after promotion.
- Browser checks verified 12 listings, Research filtering, matching recommendations, full Zooniverse details/source link, saving, a demonstration 0.25-hour entry, removal and refresh. The completed log survived removal and total hours remained 2.75.
- Final branch tests: 26 Jest/Supertest checks and fresh PostgreSQL integration passed; Linux amd64 image `volunteerconnect:neon-final` built and standalone container checks passed. PR #5's automatic main deployment succeeded as recorded above.
- Neon was observed idle/suspended, and public endpoint checks passed after wake-up and after the old SQL instance was deleted.

The old Cloud SQL copy contained different historical demonstration data (including the earlier 0.25-hour cloud test). The user explicitly approved discarding its cloud-only demo history after the working Neon replacement and portable backup were verified. The old instance has been deleted. The restored local database and new Neon backup preserve the assignment dataset, not an assertion that every old Cloud SQL row was copied.

## December 12, 2026 — local verification

- 23 Jest/Supertest tests passed.
- Fresh disposable PostgreSQL 16 integration checks passed: repeatable initialization, filters, details, recommendations, registration, cancellation, and preserved service hours.
- Linux amd64 Docker build passed; initial image uploaded as `us-central1-docker.pkg.dev/recipe-sharing-app-cloud/volunteerconnect/app:bootstrap-20261212`.
- Browser checks passed for recommendations, category filtering, details, registration, hour logging, cancellation, and persistence after refresh.
- Cloud SQL was stopped during the requested pause and restarted when work resumed.

## December 12, 2026 — verified cloud candidate

- Cloud SQL initialized successfully through migration execution `volunteerconnect-migrate-dq2q4`.
- Candidate revision `volunteerconnect-00002-tuw` passed read-only API checks for health, readiness, opportunities, details, filters, recommendations, and dashboard.
- Browser testing against the cloud candidate verified sample registration, logging 0.25 hours, cancellation, recommendations, and preservation of the completed hours after refresh. The shared demo retains this small sample hour log as verification data.
- [GitHub CI run 49063049700](https://github.com/bracytrae/volunteer-connect/actions/runs/49063049700) passed API tests, real PostgreSQL integration, and Docker build for implementation commit `504b365364f9a595a8a5530467f4162e30bb013b`.
- Automatic main-branch rollout subsequently succeeded; see the main-run evidence above.

## Infrastructure and rollout

Cloud Run runs in `us-central1` and now connects over TLS to Neon PostgreSQL 16 in Ohio. The runtime uses the pooled application URL; the migration job uses the direct owner URL. The old Cloud SQL socket `/cloudsql/recipe-sharing-app-cloud:us-central1:volunteerconnect-db` is historical configuration and has been removed from both active resources. Passwords are absent from source and workflow.

The deployer can update the existing app service and migration job, push to its image repository, and act as its runtime identity. GitHub OIDC trust is restricted by immutable repository ID, owner ID, and `refs/heads/main`.

On main-branch pushes or manual main workflow runs:
1. Run API tests, real PostgreSQL integration, and a Docker build.
2. Build/push the image tagged with the exact Git commit SHA.
3. Update and execute the repeatable, additive migration job.
4. Deploy a tagged candidate without moving live traffic.
5. Run `scripts/smoke.cjs` against its database-backed endpoints.
6. Promote the exact verified revision, remove the temporary tag, and check the public URL.

A failed candidate check leaves live traffic on its previous revision. Migrations must remain backward compatible. To recover from a later problem, use Cloud Run revision traffic controls to restore the previous verified revision; traffic rollback does not undo database changes.

### Recover from a failed release

List actual revisions and current traffic before choosing a previously verified revision:

```sh
gcloud run revisions list --service volunteerconnect --project recipe-sharing-app-cloud --region us-central1
gcloud run services describe volunteerconnect --project recipe-sharing-app-cloud --region us-central1 --format='yaml(status.traffic)'
```

Replace `PREVIOUS_VERIFIED_REVISION` with a revision confirmed to use the current working database configuration, then switch traffic and check endpoints:

```sh
gcloud run services update-traffic volunteerconnect --to-revisions PREVIOUS_VERIFIED_REVISION=100 --project recipe-sharing-app-cloud --region us-central1
node scripts/smoke.cjs https://volunteerconnect-935566074245.us-central1.run.app
```

Do not choose a historical Cloud SQL revision after its database has been retired. Redeploy the prior known-good image with the current Neon environment instead. Before promotion, any failed test, migration or smoke check stops the pipeline. After promotion, a failed public smoke check marks the run failed and requires this recovery procedure; automatic post-promotion rollback is not implemented. SQL migrations run in a transaction and roll back on SQL failure, but restoring application traffic cannot reverse already committed schema/data changes.

### Database environment contract

| Variable | Purpose |
|---|---|
| `PORT` | Cloud Run supplies the HTTP port; local default 3000 |
| `NODE_ENV` | `production` in Cloud Run |
| `DATABASE_URL` | Runtime PostgreSQL URL; retain hosted TLS parameters; store in Secret Manager |
| `DIRECT_DATABASE_URL` | Optional direct URL used only by `scripts/migrate.cjs`; otherwise it uses `DATABASE_URL` |
| `PGHOST`, `PGPORT`, `PGDATABASE`, `PGUSER`, `PGPASSWORD` | PostgreSQL fallback when no URL is configured; old Cloud SQL values must be removed during migration |

The web pool has at most five connections and closes idle connections after 30 seconds. Hosted database startup has a 15-second connection allowance; migrations have 30 seconds. Read-only deployment checks allow 45 seconds per request. No background ping keeps the free database awake. Copy credentials through the provider/secret interfaces; never paste them into README, workflow YAML, commits or logs.

## Cost and pause/resume

The app uses zero minimum instances and a low maximum count. The former Cloud SQL configuration was `db-f1-micro`, 10 GB SSD and daily backups, with an estimate of roughly $10–15/month plus other usage; it was not a spending cap. That instance has now been deleted with no retained/final backups. Existing accrued charges are not refunded by deletion. Neon remains on Free; other Google Cloud usage can still cost money beyond allowances.

The following commands describe the historical Cloud SQL pause/resume procedure. **Do not restart the retired database for normal app operation.** Neon is the active provider; keep it on Free and avoid background polling that defeats idle suspension.

Stop Cloud SQL compute while preserving its data:

```sh
gcloud sql instances patch volunteerconnect-db --activation-policy=NEVER --project=recipe-sharing-app-cloud
```

Restart it:

```sh
gcloud sql instances patch volunteerconnect-db --activation-policy=ALWAYS --project=recipe-sharing-app-cloud
```

Stopping an active database disables its dependent features. The app now uses Neon and the former Cloud SQL instance has been deleted. Deletion was explicitly approved after verified backup and current app operation. Neon Free has quotas, while Cloud Run/build/registry/secret/network usage can still incur charges beyond free allowances.

## Sources

- [Cloud SQL connections from Cloud Run](https://docs.cloud.google.com/sql/docs/postgres/connect-run)
- [Pricing](https://cloud.google.com/sql/pricing)
- [Database stop/start behavior](https://docs.cloud.google.com/sql/docs/postgres/start-stop-restart-instance)
- [Neon pooled and direct PostgreSQL connections](https://neon.com/docs/connect/connection-pooling)
- [Neon pricing and Free plan limits](https://neon.com/pricing)
