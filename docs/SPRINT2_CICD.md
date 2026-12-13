# Sprint 2 — CI/CD automation

## Goal and implementation

Test every push and pull request with Jest/Supertest, a disposable PostgreSQL 16 database, and a Docker build. Only a tested `main` revision can deploy. GitHub authenticates using repository/branch-restricted Workload Identity Federation; no service-account key is exported.

## Jira stories

| Story | Implementation evidence |
|---|---|
| VC-37 Automated Testing | 26 API/unit checks after PR #4; actual PostgreSQL integration for schema, search, details, registration, cancellation, recommendations, and service-hour totals |
| VC-38 Continuous Integration | GitHub Actions installs locked dependencies, tests, checks PostgreSQL, and builds the container |
| VC-39 Continuous Deployment | Build/push commit-tagged image; run migration job; deploy candidate with no traffic; smoke-test; promote exact verified revision |
| VC-40 Cloud Database | Cloud SQL PostgreSQL 16, authenticated Unix socket, Secret Manager password, persistent schema and data |
| VC-41 Sprint Documentation | README, deployment evidence/operations record, and AI assistance log |

All five stories and two subtasks per story were prepared in Jira. Jira's workflow status is separate from the actual implementation evidence. See [deployment record](DEPLOYMENT.md) for verified cloud results; do not mark cloud work complete before live checks pass.

## Resources

- Project: `recipe-sharing-app-cloud`; region: `us-central1`.
- Service: `volunteerconnect`; migration job: `volunteerconnect-migrate`.
- Database instance: `volunteerconnect-db`; database/user: `volunteerconnect` / `volunteer`.
- Container repository: `us-central1-docker.pkg.dev/recipe-sharing-app-cloud/volunteerconnect/app`.
- Runtime identity: `volunteerconnect-runtime@recipe-sharing-app-cloud.iam.gserviceaccount.com`.
- Deployment identity: `volunteerconnect-deploy@recipe-sharing-app-cloud.iam.gserviceaccount.com`.
- Secret: `volunteerconnect-db-password` (never record its value).
- OIDC provider: `projects/935566074245/locations/global/workloadIdentityPools/volunteerconnect-github/providers/github`.
- Repository variables: `GCP_WORKLOAD_IDENTITY_PROVIDER` and `GCP_DEPLOY_SERVICE_ACCOUNT`.

The runtime has Cloud SQL Client and access to the specific password secret. The deployment identity is scoped to updating this app/job, writing its container repository, and acting as the runtime identity. Federation accepts only immutable repository ID `1459532283`, owner ID `245067736`, and `refs/heads/main`.

## Review and retrospective notes

- Real PostgreSQL checks supplement mocked API tests and catch schema/query defects.
- Repeatable schema initialization avoids duplicate sample events and preserves existing records.
- Candidate verification precedes traffic promotion; migrations must remain backward compatible.
- A paused Cloud SQL instance saves compute costs but makes app data routes unavailable. Storage/IP charges can remain.
- This remains a shared educational demo without sign-in. Recommendations use TF-IDF similarity, without an external generative model.
- Actual development time, course reflection, and any Confluence submission should be recorded by the developer; they have not been fabricated.

## Final requirement reconciliation

The course requests the Jira sprint name `Sprint 2: Production Ready`, acceptance criteria and estimated story points. Verify those fields in Jira; source-code evidence alone does not prove the planning record is complete. PR #3 merged and automatic main deployment run 49063768494 succeeded. The current Cloud SQL instance was later stopped for cost control; see the deployment record for the replacement status.

The developer reports that mapping out the software development plan was challenging. Smaller stories with explicit acceptance criteria are the proposed next improvement. Actual time is unconfirmed and must not be fabricated. A final Jira/Confluence review and public-access check remain required.
