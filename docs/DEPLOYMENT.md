# Deployment and verification record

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
- Automatic main-branch rollout is verified separately after merging the reviewed implementation.

## Infrastructure and rollout

Cloud Run and Cloud SQL PostgreSQL 16 run in `us-central1`. The runtime identity has Cloud SQL Client and read access to the application password secret. The authenticated socket is `/cloudsql/recipe-sharing-app-cloud:us-central1:volunteerconnect-db`. No internet database allow-list is configured; passwords are absent from source and workflow.

The deployer can update the existing app service and migration job, push to its image repository, and act as its runtime identity. GitHub OIDC trust is restricted by immutable repository ID, owner ID, and `refs/heads/main`.

On main-branch pushes or manual main workflow runs:
1. Run API tests, real PostgreSQL integration, and a Docker build.
2. Build/push the image tagged with the exact Git commit SHA.
3. Update and execute the repeatable, additive migration job.
4. Deploy a tagged candidate without moving live traffic.
5. Run `scripts/smoke.cjs` against its database-backed endpoints.
6. Promote the exact verified revision, remove the temporary tag, and check the public URL.

A failed candidate check leaves live traffic on its previous revision. Migrations must remain backward compatible. To recover from a later problem, use Cloud Run revision traffic controls to restore the previous verified revision; traffic rollback does not undo database changes.

## Cost and pause/resume

The app uses zero minimum instances and a low maximum count. Cloud SQL uses `db-f1-micro`, 10 GB SSD, daily backups, and deletion protection. The approved estimate is roughly $10–15/month while running, plus usage-dependent app/build/registry costs; it is not a spending cap.

Stop database compute while preserving data:

```sh
gcloud sql instances patch volunteerconnect-db --activation-policy=NEVER --project=recipe-sharing-app-cloud
```

Restart it:

```sh
gcloud sql instances patch volunteerconnect-db --activation-policy=ALWAYS --project=recipe-sharing-app-cloud
```

Database-backed features are unavailable while it is stopped. Storage/IP charges can remain. Do not delete the database to pause it.

## Sources

- [Cloud SQL connections from Cloud Run](https://docs.cloud.google.com/sql/docs/postgres/connect-run)
- [Pricing](https://cloud.google.com/sql/pricing)
- [Database stop/start behavior](https://docs.cloud.google.com/sql/docs/postgres/start-stop-restart-instance)
