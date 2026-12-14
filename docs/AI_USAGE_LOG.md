# AI usage log — VolunteerConnect

This document records actual AI assistance and verification across the project. Historical entries retain the outcomes known at the time; see later entries for fixes and current deployment status.

| Date | Tool | Assistance | Verification / qualification |
|---|---|---|---|
| November 20–21, 2026 | ChatGPT | Helped plan and scaffold Node.js/Express frontend and backend, PostgreSQL schema, Docker setup, API tests, and documentation. | Developer confirmed the Docker app worked locally and event registration succeeded; all nine local tests passed. |
| November 20–21, 2026 | ChatGPT | Assisted with creating a GitHub Actions CI workflow and professional feature branch / pull request process. | GitHub Actions reported success and MVP PR #1 was merged. |
| November 22, 2026 | ChatGPT | Assisted with the Cloud Run command and documenting the deployment outcome and limitations. | Developer's CLI output confirmed successful deployment. The deployed site then displayed a server error, which remains unresolved. |
| November 22, 2026 | ChatGPT | Updated MVP README, deployment record, and AI-use documentation on a documentation branch. | Review the documentation PR before merging. |

## Reflection

During Unit 12, ChatGPT helped scaffold the application, testing setup, CI configuration and documentation. The developer ran the Docker app and tests, validated registration locally and checked CI. The initial Cloud Run site had a runtime error; the subsequent December implementation resolved it and verified live workflows. A later requested database stop is a separate operating limitation, not evidence that the original fix failed.

GitHub Copilot is **not** listed as used because its actual usage was not confirmed. Add an accurate entry only if you used it.

## Unit 13 assistance — December 11, 2026

ChatGPT reviewed the existing repository and prepared the Sprint 2 branch, real PostgreSQL integration check, CI/CD workflow, credential exclusions, and setup guide. The developer must verify GitHub Actions results, configure Google Cloud and database access, and review the changes before merging. No successful deployment or new test result is claimed here.

## December 11–12, 2026 — implementation and deployment work

Codex implemented server-side search/category/date filters, event details, registration cancellation preserving service hours, and a local content-based TF-IDF recommender. It added meaningful API and PostgreSQL integration checks, repeatable database initialization, non-root container execution, deployment smoke checks, and candidate-before-traffic rollout steps.

Verification completed before cloud rollout: 23 automated tests passed, a fresh PostgreSQL 16 integration check passed, the Linux container built successfully, and browser checks confirmed recommendation/filter/detail/registration/hour/cancellation flows and persistence after refresh. Cloud results are recorded separately in DEPLOYMENT.md and must be assessed from their actual evidence.

Cloud SQL provisioning and scoped runtime/deployment identities were explicitly approved by the developer. The database was stopped during the requested pause and restarted when deployment work resumed. Existing administrator credentials were not reset. No Copilot use or external generative-model recommendation call is claimed.

## December 12, 2026 — real programs and final rubric work

Codex replaced invented discovery listings with 12 official-source ongoing volunteer programs, preserving historical sample records and hour logs. The UI distinguishes saving interest from external organization registration. Twenty-six API/unit tests, actual PostgreSQL integration, a Linux container build and browser flows passed for that change. PR #4 merged and automatic run 49065508692 succeeded.

After the developer requested stopping paid database compute, Codex stopped Cloud SQL and preserved a separately verified local assignment database backup. The developer then requested migration to Neon Free. Codex restored that local dataset, compared all four tables' counts/content checksums, configured secrets and a scoped runtime database role, and verified a Neon-backed Cloud Run revision and migration job. Browser checks confirmed real listings and the full save/log/remove/refresh workflow. The old cloud dataset was not represented as an exact copy of the local backup.

Codex added a direct migration URL option, allowed more connection time for sleeping hosted databases, and reconciled setup, architecture, AI attribution and rollback documentation. Twenty-six tests and fresh PostgreSQL integration passed and the Linux image built. PR #5 merged; automatic main run 49068723205 succeeded, and final public/persistence checks passed on revision volunteerconnect-00011-zay.

The developer explicitly approved deleting the old paid database and backups after the Neon app and portable backup were verified. Codex disabled final/retained backups, deleted `volunteerconnect-db`, verified the delete operation completed and confirmed empty project-level SQL instance/backup inventories. The old cloud-only demonstration history was discarded with approval; no claim of reversing already accrued charges is made.

## December 12, 2026 — final Jira and Confluence reconciliation

After the developer signed in, Codex updated existing stories/subtasks to match verified implementation and recorded complexity estimates explicitly as final reconciliation. Sprint 2 was renamed `Sprint 2: Production Ready` and closed with all five stories and ten subtasks completed. The remaining implementation stories, original MVP subtasks and feature epics were reconciled; unassessed placeholder tasks were not claimed complete. Original missing sprint dates and unknown elapsed hours were not invented.

Codex published the Confluence report and updated the space overview. The developer explicitly approved public read-only viewing. Confluence's site-entry prerequisite was enabled with public user-profile viewing left off; VC anonymous users have the special View only role. A credential-free documented API call returned only VC and retrieved the report. Jira's team-managed project type does not support anonymous visitors, so its access settings were preserved and the grading gap documented rather than starting a paid upgrade or migrating records.

## December 13, 2026 — detailed rubric audit

At the developer's request, Codex inspected the full rubric against source, workflow, Git history, PR review records, Jira fields and the deployed UI. PR #3/#5 had no recorded reviews/discussion at audit time; existing AI diff-review descriptions were not presented as independent approval. The audit PR records a present-day AI-assisted review before merge.

Local requests reproduced malformed/oversized JSON being returned as generic server errors. Codex added safe 400/413 messages and three regression checks, including protection against exposing internal database error details. All 29 local tests passed. A runtime dependency audit reported no known vulnerabilities; a targeted private-key/provider-token scan across 28 commits and 92 unique blobs found no matches. Those checks are limited evidence, not an exhaustive security guarantee.

Codex reconciled an old unchecked MVP template, labeled the original cloud failure as historical, added the missing category API documentation and created a requirement-by-requirement evidence audit. Browser checks verified the rendered UI, literacy filtering, program details/official source and reset to 12 listings without modifying production service hours. Missing native point fields, unknown elapsed hours and incomplete Sprint 1/3 execution records remain explicit; no historical planning evidence was fabricated.

Specific corrections made during assistance: real integration checks supplement mocked API tests; cancellation preserves completed hours; unknown volunteer dates are not invented; quota-limited free database hosting is not described as an unconditional free Google Cloud deployment. Source comments identify assisted implementation sections. The developer remains responsible for reviewing the code, providing actual time tracking and personal reflections, and approving irreversible cleanup.

## December 13, 2026 — evidence-based reconstruction

The developer requested inference of missing development records. Codex inspected 30 existing commit timestamps in America/Chicago, PR delivery evidence and verified Jira records. The reconstruction groups MVP activity November 15–22, core CI/CD December 11–12 and feature/polish work December 12–13, with overlapping work and later documentation stated explicitly. Commit publication gaps were not treated as hours worked. Source-linked story mappings and engineering retrospective conclusions distinguish facts, inferences and unknowns.

The existing Sprint 1/3 goals and Confluence report were updated with labeled reconstructed windows, preserving original/native date fields and prior report text. No actual hours, earlier personal reflections or independent reviews were inferred. These records improve traceability and remain retrospective; they do not establish original time tracking or an instructor-approved exception to public Jira viewing.

## December 13, 2026 — Codex session-time evidence

The developer pointed out that this chat's activity could support the time section. Codex read the current chat's three history pages and summed recorded durations for 25 completed turns before the current request: 8,188.012 seconds (2 hours, 16 minutes, 28 seconds). Daily allocations split a turn at America/Chicago midnight. Two failed turns, one interrupted turn, the current request and all gaps between turns were excluded. Sanitized evidence contains timestamps/durations without private chat content or identifiers.

This corrects the earlier overly broad statement that no numerical time evidence was available: Git commits do not establish effort, but Codex metadata does establish completed-turn elapsed durations. These durations include waits and project Q&A, do not measure student hands-on time and omit earlier MVP/partial failed-turn work. The reconstructed record distinguishes this assisted-session metric from the still-unconfirmed personal/per-issue work logs; no personal attendance or full time-tracking compliance is claimed.
