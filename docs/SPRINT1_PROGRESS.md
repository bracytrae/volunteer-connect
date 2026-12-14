# Sprint 1 — MVP implementation record

This replaces the initial progress template with repository and Jira evidence. Existing implementation records were verified and reconciled on December 12, 2026. Missing sprint execution dates and actual hours are not inferred or fabricated.

At the developer's request, Git evidence was reconstructed on December 13: **observed MVP activity November 15–22, 2026** (America/Chicago). This window covers initialization, PR #1 implementation and PR #2 documentation/cloud-attempt evidence. It is not an original sprint calendar or hours worked. The labeled window/source were added to the existing Jira sprint goal with native dates unchanged. See the [sourced reconstruction](RECONSTRUCTED_DEVELOPMENT.md).

## Goal and review

Deliver a shared-student MVP for browsing opportunities, registering/saving interest, viewing registrations, logging hours and seeing dashboard totals. PostgreSQL persists data; Docker packages the environment; GitHub records changes and CI.

| MVP story | Evidence | Jira verification |
|---|---|---|
| Browse opportunities | Express endpoint and browser cards | VC-7 Done; VC-8/9 reconciled Done |
| Register/save interest | Registration endpoint, conflicts and saved list | VC-13 Done; VC-14/15 reconciled Done |
| View registrations/dashboard | Dashboard endpoint and UI | VC-22 Done; VC-23/24 reconciled Done |
| Log service hours | Validation, persistent records and totals | VC-16 Done; VC-17/18 reconciled Done |
| Run/share the MVP | Dockerfile, Compose, CI and merged PR #1; later verified cloud rollout | VC-28 and VC-29–32 Done |

[MVP PR #1](https://github.com/bracytrae/volunteer-connect/pull/1) records the initial Git workflow. The historical AI log records developer-confirmed local Docker/registration verification and nine tests. The initial Cloud Run deployment created a URL but had a runtime/database error. Later work resolved this; Sprint 1 is not represented as a fully working cloud release.

Jira already showed VC-7/13/16/22 completed in November; their implemented subtasks were still To Do and were reconciled against the current verified app. The existing sprint is now named `Sprint 1: VolunteerConnect MVP`. Its original execution dates were not recorded; the planned sprint was not artificially started or backdated. VC-10 retained its existing sprint membership, but its history and final description explicitly identify search as a deferred enhancement implemented later.

## Decisions

- A shared student focuses the MVP on service tracking; individual authentication/privacy isolation remain outside this educational demo.
- PostgreSQL retains registrations and hours across application restarts.
- Initial sample data avoided an organizer administration interface. Later work replaced sample discovery with official-source programs while retaining old logs.
- Express serves assets and APIs from one application container plus the database.

## Retrospective

Engineering observations: local Docker success does not prove the cloud app works; production database configuration needs direct verification. Mocked API tests check validation, while later real PostgreSQL checks provide stronger schema/persistence evidence.

The developer reports that mapping out the software development plan was challenging. A proposed improvement is to divide goals into small stories with acceptance criteria before coding. This was reported during final review, not backdated as an earlier Sprint 1 meeting. Actual development time is unconfirmed.
