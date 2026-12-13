# VolunteerConnect — development decisions and sprint evidence

Prepared repository source for Confluence. This file does not establish that a Confluence page or public space has been published.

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

Jira stories VC-37–41 cover testing, CI, deployment, cloud database and documentation, with two prepared subtasks per story. Actual statuses, estimates and exact sprint name need account verification.

Every push/PR runs API tests, real PostgreSQL integration and a Docker build. Tested main code builds/pushes an image, runs additive initialization, deploys a candidate with no traffic, checks endpoints and promotes the tested revision. Manual traffic rollback is documented; it cannot reverse committed database changes.

Review evidence: PR #3 and automatic run 49063768494 succeeded. Retrospective observations: real database checks supplement mocks; candidate checks protect traffic; stopped database compute still leaves storage costs. See [Sprint 2](SPRINT2_CICD.md).

## Sprint 3 — Enhancements and polish

Enhancements include search/category/date filters, details, TF-IDF recommendations, removal preserving hours and 12 real official-source programs. PR #4 and automatic run 49065508692 verified the catalog rollout. The Neon migration restored the local assignment dataset, compared all four tables' contents and verified public browser/API workflows. See [Sprint 3](SPRINT3_FEATURES.md).

Review evidence: revision volunteerconnect-00009-bem and migration execution volunteerconnect-migrate-wm97t passed. Save, demonstration hours, removal and refresh preserved completed logs. A portable backup restored in upstream PostgreSQL 16 and matched live content checksums. PR #5 adds hosted-database timeouts/direct-endpoint support and final documentation; its automatic main rollout remains pending until merge.

Developer-reported challenge: “mapping out my plan for developing the software.” Proposed improvement: split plans into smaller stories with acceptance criteria, then verify one complete workflow at a time. This is a final-review reflection, not a fabricated earlier meeting. Actual hours are unconfirmed; do not derive hours from commit dates or invent time entries.

## AI use and verification

ChatGPT assisted the MVP scaffold/tests. Codex assisted APIs, ranking, catalog sourcing, migrations, checks, deployment and documentation. Comments identify assisted sections; [the AI log](AI_USAGE_LOG.md) gives examples/corrections. Twenty-six unit/API tests, real PostgreSQL integration, Linux image build, standalone container checks and cloud browser/API verification passed for the final work. No independent peer approval or Copilot use is asserted without evidence.

## Submission links and public access

- GitHub: https://github.com/bracytrae/volunteer-connect
- Google Cloud: https://volunteerconnect-935566074245.us-central1.run.app
- Jira: https://bracytrae.atlassian.net/jira/software/projects/VC/boards/2
- Confluence: obtain actual space URL after account access

Anonymous Jira access currently redirects to sign-in. Atlassian Free does not support anonymous access; verify the actual plan/settings. Do not buy an upgrade or begin a trial without authorization. If public access cannot be enabled at no charge, obtain instructor guidance on authenticated instructor access or exported evidence; that alternative is not already approved as rubric compliant.

Use [the final checklist](FINAL_SUBMISSION.md) to track outstanding verification. Check all four submission links before submitting.
