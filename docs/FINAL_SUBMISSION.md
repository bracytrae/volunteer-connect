# Final project evidence and remaining checks

This checklist maps the supplied 200-point rubric to evidence. It records verified work, not a predicted grade. Last reviewed December 13, 2026: implementation, Neon migration, automatic deployment, Jira reconciliation and public Confluence documentation are verified. **Anonymous Jira viewing, actual time tracking and parts of the historical sprint-planning record remain unresolved.** See the [line-by-line rubric audit](RUBRIC_AUDIT.md) for the evidence and limits of every rubric row.

| Component | Points | Evidence | Remaining verification |
|---|---:|---|---|
| Application | 50 | Browse/save opportunities, log hours/dashboard; enhancements include search/category/date filtering, details/official links, TF-IDF recommendations, and removal preserving completed hours | Full workflow verified with Neon; retain final deployment evidence |
| CI/CD | 30 | `.github/workflows/ci.yml`: push/PR tests, PostgreSQL integration, Docker build, tested main-only rollout, candidate smoke checks; PR #5 main run 49068723205 succeeded | Check the latest run when submitting |
| Containerization | 20 | Root Dockerfile; Compose app/PostgreSQL; non-root runtime; environment configuration; README commands; final Linux image and standalone `docker run` checks passed | No Windows/Linux desktop workflow is claimed as separately tested |
| Cloud | 25 | Google Cloud Run URL; verified Neon rollout, public APIs/browser workflows, idle suspension/wake-up and persistence | Database is Free; other cloud usage may cost beyond allowances |
| Git workflow | 25 | Feature branches, descriptive commits, merged PRs #1, #3, #4 and #5; CI and documented AI-assisted diff review | No independent peer approval is asserted |
| Project management | 25 | Three named sprint records with goals/reviews/retrospectives; implemented stories/subtasks/epics reconciled; Sprint 2 closed; Confluence published | Jira anonymous access unsupported for this project type; actual hours and missing original sprint execution dates cannot be fabricated |
| Documentation | 25 | README setup/stack/architecture, specific AI examples, source attribution, AI log, rollback/runbook and public Confluence decisions | Submit with the access/time gaps disclosed; obtain instructor guidance |

## Submission links

- Repository: https://github.com/bracytrae/volunteer-connect
- Application: https://volunteerconnect-935566074245.us-central1.run.app
- Jira: https://bracytrae.atlassian.net/jira/software/projects/VC/boards/2 (**requires Jira site access; strict public-view requirement not met**)
- Public Confluence space: https://bracytrae.atlassian.net/wiki/spaces/VC/overview
- Published final report: https://bracytrae.atlassian.net/wiki/spaces/VC/pages/2850817/Final+Project+Sprint+Reviews+Architecture+and+Deployment
- Alternate public report link: https://bracytrae.atlassian.net/wiki/external/NDY5YzcyMzczODMyNDVmZmIzYWU2Y2MzMzYwNjZhOGQ

## Existing implementation and deployment evidence

- MVP: https://github.com/bracytrae/volunteer-connect/pull/1
- Feature/CI/CD implementation: https://github.com/bracytrae/volunteer-connect/pull/3
- Successful automatic main deployment: https://github.com/bracytrae/volunteer-connect/actions/runs/49063768494
- Official-source catalog: https://github.com/bracytrae/volunteer-connect/pull/4
- Successful catalog automatic deployment: https://github.com/bracytrae/volunteer-connect/actions/runs/49065508692
- Neon/documentation implementation: https://github.com/bracytrae/volunteer-connect/pull/5
- Successful Neon automatic main deployment: https://github.com/bracytrae/volunteer-connect/actions/runs/49068723205
- Final evidence documentation: https://github.com/bracytrae/volunteer-connect/pull/6
- Successful documentation automatic deployment: https://github.com/bracytrae/volunteer-connect/actions/runs/49074594869

The app now uses Neon, and the former Cloud SQL instance was deleted with explicit approval. Project-level checks found no remaining SQL instances or retained/final backups. Neither supplied technical resource requires Cloud SQL specifically. A fresh portable backup was restored in local PostgreSQL and compared with live Neon across all four tables. It contains the assignment dataset and two demonstration hour logs, not an exact snapshot of the retired Cloud SQL copy.

## Final acceptance checklist

- [x] Browse real listings, filter, inspect details and verify the official sign-up link is present online.
- [x] Save an opportunity, record demonstration hours, remove the saved item and confirm completed hours remain after refresh.
- [x] Request recommendations and verify results/explanations.
- [x] Verify recent API/unit, real PostgreSQL integration and Docker checks.
- [x] Merge reviewed final implementation PR; verify automatic deployment and public endpoints.
- [x] Verify data persists across the deployment.
- [x] Verify Neon remains on Free and can suspend while idle; document quota/cold-start limits.
- [x] Resolve paid Cloud SQL storage and backup retention after exact cleanup approval.
- [x] Verify Jira's Sprint 2 name is `Sprint 2: Production Ready`, with complexity estimates and acceptance criteria in story descriptions.
- [x] Reconcile implemented work against all three named sprint records and actual code/verification evidence.
- [ ] Supply actual development-time records; original missing sprint execution dates remain unconfirmed.
- [x] Record reviews and retrospectives for all three sprints without inventing developer reflections.
- [x] Publish development decisions and evidence in Confluence; obtain its space URL.
- [x] Explicitly approve and verify anonymous Confluence View only access.
- [ ] Resolve the strict anonymous Jira viewing requirement with the instructor.
- [x] Update final README status and submission links.
- [ ] Submit after the instructor resolves the remaining access/time requirements.

## Access and historical-record limitations

Jira's UI identifies VC as a **team-managed software project**. Open/Limited/Private access levels apply to signed-in site users, and [Atlassian does not permit anonymous access for team-managed projects](https://support.atlassian.com/jira-software-cloud/docs/next-gen-permissions/). Its access setting was preserved; no paid upgrade or project migration was performed. Ask the instructor whether authenticated Jira access alongside the public Confluence evidence is acceptable. A company-managed migration, if required, needs separate planning on an eligible plan; it is not claimed complete or cost-free.

The developer explicitly approved public read-only Confluence viewing. VC anonymous users have the special **View only** role; public profile viewing remains off. A documented API request with **no credentials or cookies** returned only the VC space and retrieved the full report with the real sprint/deployment evidence. Other spaces were not exposed. HTTP 200 responses from the generic web app shell alone were not treated as proof of public access. No paid plan change was made; future availability depends on the account's existing plan.

Jira's actual implementation records are reconciled, including original MVP subtasks left To Do under Done parents and the three feature epics. Unassessed placeholder tasks such as VC-3 and VC-36 were not claimed complete. Sprint 2 closed with five completed stories and ten completed subtasks. Original missing execution dates for the other existing sprint plans were not backdated, and unknown elapsed hours were not invented. These limitations must remain visible to the instructor.

Complexity estimates were recorded in story descriptions during final reconciliation, not entered as native Jira point fields or represented as original planning estimates. Sprint 1/3 plans and final-review retrospectives do not prove contemporaneous execution/time tracking. The audit records these as possible project-management deductions, not completed historical requirements.

The developer requested inference from available evidence. The [reconstructed development record](RECONSTRUCTED_DEVELOPMENT.md) now supplies sourced activity windows: MVP November 15–22; core CI/CD December 11–12 with later documentation; features/polish December 12–13 (America/Chicago). Sprint 1/3 Jira goals and the Confluence report include the explicitly retrospective reconstruction. These windows overlap where the actual work overlaps; no native execution dates, numerical hours or independent approvals were invented. This improves traceability without turning missing original records into completed requirements.

Additional time evidence was subsequently recovered from Codex's completed-turn metadata: **2 hours, 16 minutes, 28 seconds of recorded assisted elapsed session time** across 25 completed turns before the December 13, 9:31:31 PM cutoff. The [method and daily breakdown](RECONSTRUCTED_DEVELOPMENT.md#reconstructed-codex-assisted-session-time) and sanitized CSV exclude gaps/failed/interrupted/current turns, but include waits and Q&A inside completed turns. This is not the student's measured hands-on time, full project effort or a reliable per-sprint allocation. It improves the time disclosure while leaving original personal work logs unconfirmed.

## Backup recovery

The developer has a separately saved portable SQL backup. Restore it into an empty database with `psql --single-transaction -v ON_ERROR_STOP=1 --file=BACKUP.sql`. This portable export omits only Neon's internal `pg_attver` column metadata, which upstream PostgreSQL 16 rejects; schema, data and sequence SQL remain. A complete transactional restore succeeded and all four restored tables matched live content checksums. Do not commit database backups or credentials to this repository.

## Review and time accuracy

Automated checks and AI review should be identified accurately. Do not claim independent peer approval unless it occurred. Do not invent development hours or backdate issues/commits to simulate three sprints. Reconstruct completed work from real issue, commit and run evidence, then ask the developer for actual time and personal retrospective observations.
