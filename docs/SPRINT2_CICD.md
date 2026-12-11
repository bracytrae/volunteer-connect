# Sprint 2 — CI/CD automation (Unit 13)

## Goal
Run existing Jest/Supertest checks, an actual PostgreSQL integration check and a Docker build on pushes and pull requests. Deploy the existing Cloud Run service only from main after checks pass. Verify the live API after deployment.

## Jira stories (planned)
- As a developer, I want automated API and database integration tests so regressions are detected before deployment. Subtasks: run Jest, seed an isolated PostgreSQL service, verify registration and hour logging, build the container.
- As a developer, I want secure GitHub-to-Google Cloud authentication so the deployment does not require an exported service-account key. Subtasks: configure Workload Identity Federation, deployment IAM and repository variables.
- As a developer, I want a working cloud database and an automated deployment so users can access the actual application. Subtasks: configure hosted PostgreSQL, initialize the schema, configure Cloud Run secrets, merge the tested PR, verify live endpoints.
- As a developer, I want to record the sprint review, retrospective, evidence and actual time spent.

## One-time cloud setup
Existing project: `recipe-sharing-app-cloud`; service: `volunteerconnect`; region: `us-central1`.
The original service was deployed manually. Its database-backed endpoints were not working according to the Unit 12 record.

1. Configure a reachable hosted PostgreSQL database. For Cloud SQL, see https://docs.cloud.google.com/sql/docs/postgres/connect-run. Cloud SQL can incur charges; review pricing before provisioning. Initialize a NEW empty database once using `db/init.sql`. Do not run the seed repeatedly on a live database (opportunities would duplicate).
2. Configure the Cloud Run service's runtime database credentials using Secret Manager; never put credentials in GitHub. The existing app supports `DATABASE_URL`, or standard PostgreSQL PGHOST, PGUSER, PGDATABASE, PGPORT and PGPASSWORD variables when no DATABASE_URL is set. For Cloud SQL's Unix socket, attach the instance to Cloud Run, grant its runtime service account Cloud SQL Client, and use PGHOST=/cloudsql/PROJECT:REGION:INSTANCE. Use Secret Manager for the password. For an external hosted database, use its TLS-enabled connection string in Secret Manager.
3. Verify the existing public service can return valid data at /api/opportunities and /api/dashboard. Do not store real personal information in this public shared demo.
4. Create a dedicated deployment service account and GitHub Workload Identity Federation provider, restricting trust to bracytrae/volunteer-connect and refs/heads/main. Follow https://github.com/google-github-actions/auth#setup and https://docs.cloud.google.com/run/docs/deploying-source-code. The deployment account needs Cloud Run Source Developer and Service Usage Consumer, plus Service Account User on the Cloud Run runtime identity. Ensure the build service account has Cloud Run Builder. Give the federated principal Workload Identity User on the deployment account. Do not grant broad Owner access.
5. In GitHub > Settings > Secrets and variables > Actions > Variables, set GCP_WORKLOAD_IDENTITY_PROVIDER to the full provider resource name and GCP_DEPLOY_SERVICE_ACCOUNT to the deployment service account email. These are identifiers, not secret keys.
6. Confirm all branch checks pass, review and merge the PR. The main push should run the deploy job. Inspect the Actions logs and confirm the live URL in a private browser window. The smoke check verifies health, opportunities and dashboard but does not prove every browser interaction. The deployment currently shifts traffic before the live smoke check; rollback manually if the deployed revision fails.

## Sprint review and retrospective — fill after execution
- Completed stories and evidence (PR, successful run, live URL):
- Actual test results:
- Actual time spent in Jira:
- What went well:
- What was difficult:
- Improvement for Sprint 3:
- Remaining known limitations:

Do not mark a story complete or claim a successful deployment until its evidence exists.
