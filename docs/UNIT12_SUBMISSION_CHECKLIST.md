# Unit 12 MVP checklist — final reconciliation

This was originally an unchecked template. Verified entries below were reconciled on December 13, 2026; later cloud fixes are not represented as completed during Unit 12. See [Sprint 1 history](SPRINT1_PROGRESS.md), [current deployment](DEPLOYMENT.md) and [final rubric audit](RUBRIC_AUDIT.md).

## Application, Git and Docker

- [x] MVP browse, save/register, log-hours and dashboard workflows implemented; original feature PR #1 merged November 20.
- [x] Source, lockfile, descriptive commits, feature branches and PRs published in [GitHub](https://github.com/bracytrae/volunteer-connect).
- [x] Local Docker/PostgreSQL workflow and tests verified; later real PostgreSQL integration supplements mocked tests.
- [x] Root Dockerfile and README document Compose and standalone container use. Example passwords are disposable development values.
- [x] Current app retains saved interests and hours in hosted PostgreSQL across rollouts.
- [ ] Separate native Windows/Linux desktop execution is not claimed; Linux container builds and macOS-hosted Docker checks are the available evidence.

## Cloud chronology

- [x] Manual Cloud Run deployment produced a URL on November 22; its original database failure is preserved in [the historical attempt record](CLOUD_RUN_ATTEMPT.md).
- [x] Later sprints resolved the failure and verified full cloud functionality, automated deployment and persistence.
- [x] Current [Google Cloud app](https://volunteerconnect-935566074245.us-central1.run.app) uses Neon Free; the retired Cloud SQL instance/backups were deleted with approval.

## Project management and documentation

- [x] Current implementation statuses reconciled against code/live checks; three named sprint records and published reviews/retrospectives exist.
- [x] README includes actual setup, architecture, tests, limitations, cloud configuration, AI usage and submission links.
- [x] [Confluence space](https://bracytrae.atlassian.net/wiki/spaces/VC/overview) and report published; anonymous View only access verified.
- [ ] Actual development hours remain unconfirmed; they were not inferred from commit timestamps.
- [ ] Missing original Sprint 1/3 execution dates were not fabricated. Final reconciliation is distinguished from historical planning.
- [ ] Jira's team-managed project cannot support anonymous viewing; instructor guidance is needed for the strict public-Jira condition.
- [ ] Course-portal submission has not been performed.

The [final submission checklist](FINAL_SUBMISSION.md) controls current readiness. This historical checklist does not establish that every final rubric item is satisfied.
