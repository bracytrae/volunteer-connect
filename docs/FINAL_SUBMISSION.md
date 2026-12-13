# Final project evidence and remaining checks

This checklist maps the supplied 200-point rubric to evidence. It records verified work, not a predicted grade. Last reviewed December 12, 2026: the live app uses verified Neon Free PostgreSQL; final PR deployment and external documentation remain in progress.

| Component | Points | Evidence | Remaining verification |
|---|---:|---|---|
| Application | 50 | Browse/save opportunities, log hours/dashboard; enhancements include search/category/date filtering, details/official links, TF-IDF recommendations, and removal preserving completed hours | Full workflow verified with Neon; retain final deployment evidence |
| CI/CD | 30 | `.github/workflows/ci.yml`: push/PR tests, PostgreSQL integration, Docker build, tested main-only rollout, candidate smoke checks | Verify automatic main deployment after the database migration |
| Containerization | 20 | Root Dockerfile; Compose app/PostgreSQL; non-root runtime; environment configuration; README commands; final Linux image and standalone `docker run` checks passed | No Windows/Linux desktop workflow is claimed as separately tested |
| Cloud | 25 | Existing Google Cloud Run URL; two previous successful automatic main deployments; Neon candidate/job/public API/browser verification | Verify final automatic rollout and idle wake-up; retain scale-to-zero configuration |
| Git workflow | 25 | Feature branches, descriptive commits, merged PRs #1, #3 and #4; CI checks | Review final changes in a PR; link actual review and automatic deployment evidence |
| Project management | 25 | Jira project VC; Sprint 2 stories VC-37–41 and two subtasks each were prepared | Verify all three sprints, estimates/acceptance criteria, actual statuses/time, retrospectives and Confluence decisions; verify public viewing |
| Documentation | 25 | README setup/stack/architecture, AI examples, assisted-code comments, AI log, deployment operations | Reconcile final hosting status and add verified Jira/Confluence submission URLs |

## Submission links

- Repository: https://github.com/bracytrae/volunteer-connect
- Application: https://volunteerconnect-935566074245.us-central1.run.app
- Jira: https://bracytrae.atlassian.net/jira/software/projects/VC/boards/2 (anonymous check redirects to sign-in; public-view requirement is not met yet)
- Confluence: space URL and public viewing not yet verified

## Existing implementation and deployment evidence

- MVP: https://github.com/bracytrae/volunteer-connect/pull/1
- Feature/CI/CD implementation: https://github.com/bracytrae/volunteer-connect/pull/3
- Successful automatic main deployment: https://github.com/bracytrae/volunteer-connect/actions/runs/49063768494
- Official-source catalog: https://github.com/bracytrae/volunteer-connect/pull/4
- Successful catalog automatic deployment: https://github.com/bracytrae/volunteer-connect/actions/runs/49065508692

The app now uses Neon, and the former Cloud SQL instance was deleted with explicit approval. Project-level checks found no remaining SQL instances or retained/final backups. Neither supplied technical resource requires Cloud SQL specifically. A fresh portable backup was restored in local PostgreSQL and compared with live Neon across all four tables. It contains the assignment dataset and two demonstration hour logs, not an exact snapshot of the retired Cloud SQL copy.

## Final acceptance checklist

- [x] Browse real listings, filter, inspect details and verify the official sign-up link is present online.
- [x] Save an opportunity, record demonstration hours, remove the saved item and confirm completed hours remain after refresh.
- [x] Request recommendations and verify results/explanations.
- [x] Verify recent API/unit, real PostgreSQL integration and Docker checks.
- [ ] Merge reviewed final PR; verify its automatic deployment and public endpoints.
- [ ] Verify data persists across the deployment.
- [ ] Verify Neon remains on Free and can suspend while idle; document quota/cold-start limits.
- [x] Resolve paid Cloud SQL storage and backup retention after exact cleanup approval.
- [ ] Verify Jira's Sprint 2 name is `Sprint 2: Production Ready`, with story points and acceptance criteria.
- [ ] Verify Jira records all three sprints, actual completed work and actual time.
- [ ] Record reviews and retrospectives for all three sprints without inventing developer reflections.
- [ ] Publish development decisions and evidence in Confluence; obtain its space URL.
- [ ] Open Jira and Confluence URLs without authentication to confirm public viewing.
- [ ] Update final README status and submit all four verified URLs.

The unauthenticated Jira check currently requires sign-in. Atlassian's Free plans do not support anonymous access, so the account's actual plan/access settings need review. Do not start a paid upgrade or trial to satisfy public viewing without the developer's instruction. If the account is on Free, obtain instructor guidance on authenticated instructor access or exported evidence. See [Atlassian's Cloud licensing restrictions](https://www.atlassian.com/licensing/cloud).

## Backup recovery

The developer has a separately saved portable SQL backup. Restore it into an empty database with `psql --single-transaction -v ON_ERROR_STOP=1 --file=BACKUP.sql`. This portable export omits only Neon's internal `pg_attver` column metadata, which upstream PostgreSQL 16 rejects; schema, data and sequence SQL remain. A complete transactional restore succeeded and all four restored tables matched live content checksums. Do not commit database backups or credentials to this repository.

## Review and time accuracy

Automated checks and AI review should be identified accurately. Do not claim independent peer approval unless it occurred. Do not invent development hours or backdate issues/commits to simulate three sprints. Reconstruct completed work from real issue, commit and run evidence, then ask the developer for actual time and personal retrospective observations.
