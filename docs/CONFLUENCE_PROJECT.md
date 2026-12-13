# VolunteerConnect — development decisions and sprint evidence

Repository source and summary of the [published final Confluence report](https://bracytrae.atlassian.net/wiki/spaces/VC/pages/2850817/Final+Project+Sprint+Reviews+Architecture+and+Deployment). The [VolunteerConnect space](https://bracytrae.atlassian.net/wiki/spaces/VC/overview) and report have verified anonymous View only access; the [alternate public report link](https://bracytrae.atlassian.net/wiki/external/NDY5YzcyMzczODMyNDVmZmIzYWU2Y2MzMzYwNjZhOGQ) is also enabled. Public sharing was explicitly approved by the developer.

## Product and architecture

VolunteerConnect helps students discover real programs, save interests and track service hours. It is a shared educational demonstration: enter demonstration data only. Official organization sites handle actual volunteer sign-up.

HTML/CSS/JavaScript calls Express REST endpoints in a Node.js container. PostgreSQL stores students, opportunities, registrations and hours. Cloud Run hosts the stateless application at https://volunteerconnect-935566074245.us-central1.run.app. Neon Free PostgreSQL provides persistence over TLS. Secret Manager holds database URLs. GitHub uses repository/main-restricted federation to deploy without downloaded service-account keys.

| Decision | Reason and consequence |
|---|---|
| One Express service for assets/API | Simple container setup; frontend and API deploy together |
| PostgreSQL | Durable relational constraints; public workflow requires a reachable database |
| Shared demo student | Keep scope on volunteering; no claims of private accounts |
| Local TF-IDF recommendations | Explainable matching without an external model bill; no generative AI claims |
| Curated official-source programs | Real opportunities without invented availability or a paid feed; source availability needs review |
| Preserve hours on removal | Removing saved interest must not erase completed service |
| Candidate checks before promotion | Protect live traffic; committed migrations still need backward compatibility |
| Neon Free replacing Cloud SQL | Remove recurring database hosting costs; quota and idle cold-start limits still apply |

## Sprint 1 — MVP

Goal: browse, register/save, view dashboard and log hours. PR #1 and the historical AI log record implementation and local verification. Initial Cloud Run had a runtime/database error; later work fixed it. See [Sprint 1](SPRINT1_PROGRESS.md).

Review: local workflow and containerization were established. Retrospective engineering observation: verify production configuration and persistence instead of equating a generated URL with a working app.

## Sprint 2 — Production Ready

Jira stories VC-37–41 cover testing, CI, deployment, cloud database and documentation, with two subtasks per story. All five stories and ten subtasks are Done. The sprint was renamed `Sprint 2: Production Ready` and closed after the published review/retrospective. Descriptions contain actual evidence and complexity estimates explicitly recorded during final reconciliation.

Every push/PR runs API tests, real PostgreSQL integration and a Docker build. Tested main code builds/pushes an image, runs additive initialization, deploys a candidate with no traffic, checks endpoints and promotes the tested revision. Manual traffic rollback is documented; it cannot reverse committed database changes.

Review evidence: PR #3 and automatic run 49063768494 succeeded. Retrospective observations: real database checks supplement mocks; candidate checks protect traffic; stopped database compute still leaves storage costs. See [Sprint 2](SPRINT2_CICD.md).

## Sprint 3 — Enhancements and polish

Enhancements include search/category/date filters, details, TF-IDF recommendations, removal preserving hours and 12 real official-source programs. PR #4 and automatic run 49065508692 verified the catalog rollout. The Neon migration restored the local assignment dataset, compared all four tables' contents and verified public browser/API workflows. See [Sprint 3](SPRINT3_FEATURES.md).

Review evidence: migration execution volunteerconnect-migrate-wm97t and initial Neon candidate checks passed. Save, demonstration hours, removal and refresh preserved completed logs. A portable backup restored in upstream PostgreSQL 16 and matched live content checksums. PR #5 merged; automatic main run 49068723205 deployed revision volunteerconnect-00011-zay successfully. Public API checks confirmed 12 real programs and preserved 2.75 demonstration hours across rollout. Jira VC-10/19/25/28/33 and their implemented subtasks, remaining original MVP subtasks and feature epics are reconciled Done. The recommendation story explicitly narrows its release scope to local interest matching; personal schedule inference is deferred.

Developer-reported challenge: “mapping out my plan for developing the software.” Proposed improvement: split plans into smaller stories with acceptance criteria, then verify one complete workflow at a time. This is a final-review reflection, not a fabricated earlier meeting. Actual hours are unconfirmed; do not derive hours from commit dates or invent time entries.

## AI use and verification

ChatGPT assisted the MVP scaffold/tests. Codex assisted APIs, ranking, catalog sourcing, migrations, checks, deployment and documentation. Comments identify assisted sections; [the AI log](AI_USAGE_LOG.md) gives examples/corrections. Twenty-six unit/API tests, real PostgreSQL integration, Linux image build, standalone container checks and cloud browser/API verification passed for the final work. No independent peer approval or Copilot use is asserted without evidence.

## Submission links and public access

- GitHub: https://github.com/bracytrae/volunteer-connect
- Google Cloud: https://volunteerconnect-935566074245.us-central1.run.app
- Jira: https://bracytrae.atlassian.net/jira/software/projects/VC/boards/2
- Confluence space: https://bracytrae.atlassian.net/wiki/spaces/VC/overview
- Final report: https://bracytrae.atlassian.net/wiki/spaces/VC/pages/2850817/Final+Project+Sprint+Reviews+Architecture+and+Deployment

Anonymous Jira access requires sign-in because VC is team-managed: [this project type does not support anonymous access](https://support.atlassian.com/jira-software-cloud/docs/next-gen-permissions/). Its access settings were preserved. Instructor guidance is needed on authenticated access or a separately planned migration; neither an exception nor an eligible paid plan is assumed.

Confluence public access is verified: anonymous users have View only, public user-profile access stays off, and an unauthenticated documented API call returned only VC and retrieved the full report. No new paid plan was selected. Actual hours remain unconfirmed and original missing sprint dates were not fabricated. Those grading gaps remain explicit.

Use [the final checklist](FINAL_SUBMISSION.md) to track outstanding verification. Check all four submission links before submitting.
