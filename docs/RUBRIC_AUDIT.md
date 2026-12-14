# Final rubric audit — December 13, 2026

This review maps the supplied 200-point rubric and four required submission links to actual evidence. It is not an instructor's grade. **All requirements are not yet satisfied:** anonymous Jira viewing, time tracking and parts of the historical planning record remain unresolved.

## Application and code quality — 50 points

| Requirement | Evidence and limits |
|---|---|
| All MVP workflows | Browse, save/register interest in the shared tracker, log quarter-hour service and view totals. Browser and real PostgreSQL checks verify save/log/remove/refresh persistence. Individual authentication and external event booking are outside this demo. |
| At least 2–3 enhancements | Server search/category/date filtering; full details/official links; TF-IDF matching with explanations; remove saved items while preserving completed hours; real official-source directory. PRs #3/#4 contain implementation. |
| Professional UI/error handling | Visual browser review, one-result literacy search, details/source and restored 12-result view passed. Audit reproduced malformed/oversized JSON being reported as server failures; fixes return clear 400/413 responses. Internal failures stay generic. |
| Organized code | Separate Express routes, database adapter, recommendation logic, browser assets, migration/catalog scripts and tests. |
| No committed credentials | No tracked private environment, credential JSON, key or dump files found. Targeted history scan covered 28 commits/92 unique blobs with no private-key/provider-token pattern hits. This is a targeted scan, not an exhaustive security guarantee. Development/CI passwords are deliberately disposable examples, not hosted credentials. |

## CI/CD — 30 points

| Requirement | Evidence and limits |
|---|---|
| Automated tests on every push/PR | `.github/workflows/ci.yml` runs on every push and PRs targeting main. Jest/Supertest covers API validation/ranking/errors; PostgreSQL 16 integration verifies real persistence. |
| Required workflow location | Root `.github/workflows/ci.yml`; Node 22, locked install, tests, PostgreSQL integration and Docker build. |
| Tests before deployment | Deployment has `needs: test` and runs only on main outside PR events. A failed test job prevents deployment. |
| Main merges deploy | PR #6 merge triggered successful automatic [main run 49074594869](https://github.com/bracytrae/volunteer-connect/actions/runs/49074594869). The audit PR supplies the next exact-head check/release evidence. |
| Failure handling/rollback | Transactional migration with advisory lock; no-traffic candidate; database-backed smoke check before promotion. Manual traffic rollback is documented. Automatic post-promotion rollback is not implemented; committed SQL changes are not reversed by traffic rollback. |

## Containerization — 20 points

| Requirement | Evidence and limits |
|---|---|
| Root Dockerfile | Node 22 Alpine, production dependencies, explicit source copies, non-root runtime and supplied port; CI builds the Linux image. |
| Container starts | Earlier standalone Docker run/database checks passed; Compose starts PostgreSQL and migrates before web startup. |
| Environment variables | `.env.example`, Compose and README explain database URLs, optional direct migration URL, port and PostgreSQL fallbacks. Hosted URLs stay in Secret Manager. |
| Cross-system consistency | Linux container and macOS-hosted Docker workflow verified. Docker Desktop/Engine instructions are portable; separate Windows/Linux desktop testing is not claimed. |
| Run documentation | README includes Compose, Docker build, container migration and standalone run commands; container-local localhost is distinguished from an external database. |

## Cloud deployment — 25 points

| Requirement | Evidence and limits |
|---|---|
| Google Cloud URL | [Cloud Run app](https://volunteerconnect-935566074245.us-central1.run.app), including database-backed APIs. |
| Full functionality | Directory/details/search/matching/dashboard and persisted save/hour/removal workflow verified. Registration means saving in this coursework tracker; official signup is external. |
| Production configuration | Secret Manager URLs and main/repository-restricted keyless federation; no active Cloud SQL dependency. |
| Consistent access | Public checks passed after rollout, database idle wake-up and retired SQL deletion. Free-plan quotas/cold starts and service outages remain real limits, not an uptime guarantee. |

## Git workflow — 25 points

| Requirement | Evidence and limits |
|---|---|
| Feature branches and PRs | MVP #1, docs #2, features/CI #3, real catalog #4, Neon #5 and evidence #6; audit also uses a feature branch/PR. |
| History across development | Actual commits November 15–22 and December 11–13. Sprint 2/features were partly bundled in PR #3; no separate historical chronology is invented. |
| Descriptive commits | Implementation, testing, CI, migration, sourced catalog and documentation commits describe their purpose. |
| Review evidence | PR #3/#5 had no recorded reviews/discussion when checked. Earlier AI-assisted diff review is described in PR metadata, but is not independent peer approval. The audit PR records an explicit present-day AI-assisted review before merge; no review is backdated. |

## Project management — 25 points

| Requirement | Evidence and limits |
|---|---|
| Three sprints | Existing records named Sprint 1: VolunteerConnect MVP; Sprint 2: Production Ready; Sprint 3: Feature Implementation. Sprint 2 closed with five stories/ten subtasks Done. Sprint 1/3 remain historical plans without confirmed execution dates. |
| Stories/tasks, criteria/points | Implemented work reconciled Done. Sprint 2/enhancement descriptions contain criteria and complexity estimates explicitly added during final reconciliation. Prose points are not represented as populated native Jira estimate fields. Original planning evidence is incomplete. |
| Retrospectives | Three reviews/retrospectives in Confluence include the developer's actual challenge: mapping out the development plan. They are final-review documentation, not earlier meeting records. |
| Time tracking | **Unmet:** actual development hours are unknown. Commit timestamps/story points are not actual hours; no work logs were invented. |
| Confluence decisions | Public report explains product scope, data flow, PostgreSQL, cloud deployment, shared-user choice, TF-IDF, real sources, AI assistance and migration costs. |

## Technical documentation — 25 points

| Requirement | Evidence and limits |
|---|---|
| Comprehensive README | Description, stack, setup, Docker, tests, API, cloud configuration, costs, decisions, AI examples and evidence links. |
| Specific AI examples | README/AI log identify actual assisted work and corrections. Copilot use is not claimed. |
| Assisted-code comments | API, browser, ranking, pool, migrations/catalog, smoke workflow and audit tests identify assisted sections. |
| Architecture explained | README, deployment runbook and public report. Old failure documents are marked historical and linked to current status. |

## Submission links and remaining conditions

1. [GitHub repository](https://github.com/bracytrae/volunteer-connect) — public code/docs.
2. [Google Cloud app](https://volunteerconnect-935566074245.us-central1.run.app) — working database-backed app.
3. [Jira project](https://bracytrae.atlassian.net/jira/software/projects/VC/boards/2) — **requires site access; public-view requirement unmet**. Atlassian [does not support anonymous team-managed viewing](https://support.atlassian.com/jira-software-cloud/docs/next-gen-permissions/). No paid upgrade or project migration was performed.
4. [Confluence space](https://bracytrae.atlassian.net/wiki/spaces/VC/overview) — anonymous View only verified; [report](https://bracytrae.atlassian.net/wiki/spaces/VC/pages/2850817/Final+Project+Sprint+Reviews+Architecture+and+Deployment) retrieved without credentials. A public-page link alone was not treated as proof of public space access.

Instructor guidance is required on authenticated Jira access and assessment of missing time/planning history. Public Confluence evidence does not automatically satisfy the public-Jira condition. No A or full-credit guarantee is justified. The course portal has not been submitted.

After the audit, the developer requested a reconstruction from available evidence. The [sourced development timeline](RECONSTRUCTED_DEVELOPMENT.md) separates confirmed milestones, inferred coursework grouping and unknowns. Reconstructed windows were added to the existing Sprint 1/3 Jira goals and public report, preserving native dates. The reconstruction strengthens evidence of delivered work but does not establish original sprint execution dates, actual hours or independent review approval.

The developer then identified Codex activity as another time source. Recorded durations for 25 completed turns support **2 hours, 16 minutes, 28 seconds of assisted elapsed session time**, with a [documented method and sanitized CSV](RECONSTRUCTED_DEVELOPMENT.md#reconstructed-codex-assisted-session-time). This recovers a real session metric beyond commit dates. It includes inside-turn waits/Q&A and cannot establish student hands-on hours, earlier MVP time or contemporaneous per-issue tracking; instructor interpretation remains relevant.

## Audit corrections and validation

- Fixed JSON parser errors with regression coverage for malformed/oversized input and safe internal errors. [Express documents these parser error types](https://expressjs.com/en/resources/middleware/body-parser/).
- All 29 Jest/Supertest tests passed locally after the fixes. The audit PR must also pass PostgreSQL integration and Docker checks before merge.
- Reconciled the unchecked MVP checklist and marked the original Cloud Run failure as historical while preserving chronology.
- Runtime dependency audit reported zero known vulnerabilities at audit time.
- Browser checks found 12 real listings and 2.75 demo hours. This audit did not add volunteering hours to production.
- Final audit PR review, CI and main rollout provide release evidence; unmerged/failed checks are not a deployed result.
