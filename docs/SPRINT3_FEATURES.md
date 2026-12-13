# Sprint 3 — feature implementation and final polish

This record maps completed implementation to the final coursework sprint. Jira dates and time must reflect the actual record; do not backdate work to make it appear that a sprint ran earlier.

## Goal

Help students discover real programs, assess them and track completed service, while using the tested deployment pipeline to publish changes safely.

| Story | Acceptance criteria | Suggested points | Evidence / status |
|---|---|---:|---|
| Discover suitable programs | Search title/organization/description/location/category; combine category/date filters; reject invalid dates | 3 | Implemented in PR #3; API and PostgreSQL checks |
| Assess a program before saving | Open full details; show real schedule/location and official source; do not invent shifts | 3 | PR #3 details; PR #4 real source/schedule metadata |
| Match programs to interests | Rank eligible programs with TF-IDF/cosine similarity; explain matched terms; exclude already saved programs | 5 | PR #3; ranking/API/integration/browser checks |
| Maintain an accurate service tracker | Save/remove interests; log quarter-hour service; removal preserves completed logs and total hours | 3 | PR #3; persistence and cancellation checks |
| Replace sample discovery with real opportunities | Publish 12 unique official-source programs; distinguish official sign-up from saving; preserve historical sample logs | 3 | PR #4 and automatic run 49065508692 |
| Reduce database hosting costs and finish submission | Restore/verify Neon data; verify cloud workflow and deployment; reconcile README/AI/architecture; verify public planning links | 5 | In progress; Neon migration and final documentation branch |

Story points above are planning estimates, not elapsed hours or a claim that Jira already contains them.

## Review

The enhancements go beyond the original browse/register/log-hours MVP. PR #3 introduced discovery filters, details, recommendations and cancellation. PR #4 made discovery useful with real official-source listings. Automated deployment succeeded after both merges. Stopping the paid database later disabled online data routes, motivating the free-database migration; a historical passing deployment does not establish current availability.

## Retrospective

- Developer-reported challenge: “mapping out my plan for developing the software.”
- Suggested improvement for the next sprint: break the plan into smaller user stories with explicit acceptance criteria, estimate each, then verify one complete workflow at a time. This is a proposed action, not a fabricated developer quote.
- Engineering observations: real PostgreSQL checks caught gaps that mocked tests alone cannot cover; candidate verification protects traffic; database availability and storage costs need explicit planning.
- Actual development time is unconfirmed. The developer does not recall the hours; no hours have been invented or logged from commit timestamps.

## Remaining completion evidence

Record the final PR, automatic deployment run, verified Neon revision, browser acceptance results, Jira issue keys, Confluence space URL and unauthenticated public-access check after they occur. Keep database cleanup separate from reversible app migration until exact cleanup approval.
