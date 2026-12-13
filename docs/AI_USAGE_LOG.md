# AI usage log — VolunteerConnect

This document records actual AI use and independent verification for Unit 12.

| Date | Tool | Assistance | Verification / qualification |
|---|---|---|---|
| November 20–21, 2026 | ChatGPT | Helped plan and scaffold Node.js/Express frontend and backend, PostgreSQL schema, Docker setup, API tests, and documentation. | Developer confirmed the Docker app worked locally and event registration succeeded; all nine local tests passed. |
| November 20–21, 2026 | ChatGPT | Assisted with creating a GitHub Actions CI workflow and professional feature branch / pull request process. | GitHub Actions reported success and MVP PR #1 was merged. |
| November 22, 2026 | ChatGPT | Assisted with the Cloud Run command and documenting the deployment outcome and limitations. | Developer's CLI output confirmed successful deployment. The deployed site then displayed a server error, which remains unresolved. |
| November 22, 2026 | ChatGPT | Updated MVP README, deployment record, and AI-use documentation on a documentation branch. | Review the documentation PR before merging. |

## Reflection

ChatGPT helped accelerate application scaffolding, testing setup, CI workflow configuration, and documentation. This generated work was verified rather than accepted on faith: the developer ran the Docker app and tests, validated registration locally, and checked CI results. The Cloud Run deployment was created successfully, but the website still has an unresolved runtime error and is not presented as fully functional online.

GitHub Copilot is **not** listed as used because its actual usage was not confirmed. Add an accurate entry only if you used it.

## Unit 13 assistance — December 11, 2026

ChatGPT reviewed the existing repository and prepared the Sprint 2 branch, real PostgreSQL integration check, CI/CD workflow, credential exclusions, and setup guide. The developer must verify GitHub Actions results, configure Google Cloud and database access, and review the changes before merging. No successful deployment or new test result is claimed here.

## December 11–12, 2026 — implementation and deployment work

Codex implemented server-side search/category/date filters, event details, registration cancellation preserving service hours, and a local content-based TF-IDF recommender. It added meaningful API and PostgreSQL integration checks, repeatable database initialization, non-root container execution, deployment smoke checks, and candidate-before-traffic rollout steps.

Verification completed before cloud rollout: 23 automated tests passed, a fresh PostgreSQL 16 integration check passed, the Linux container built successfully, and browser checks confirmed recommendation/filter/detail/registration/hour/cancellation flows and persistence after refresh. Cloud results are recorded separately in DEPLOYMENT.md and must be assessed from their actual evidence.

Cloud SQL provisioning and scoped runtime/deployment identities were explicitly approved by the developer. The database was stopped during the requested pause and restarted when deployment work resumed. Existing administrator credentials were not reset. No Copilot use or external generative-model recommendation call is claimed.
