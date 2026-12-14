# Sprint 3 — feature implementation and final polish

This record maps completed implementation to the final coursework sprint. Jira dates and time must reflect the actual record; do not backdate work to make it appear that a sprint ran earlier.

At the developer's request, Git evidence was reconstructed on December 13: **observed feature/polish activity December 12–13, 2026** (America/Chicago). PR #3 bundled features with CI/cloud changes; PRs #4–7 delivered the real catalog, Neon, public evidence and final error fixes. The window overlaps Sprint 2 and is not an original sprint calendar or hours worked. The existing Jira sprint goal includes the labeled window/source; native dates were unchanged. See the [sourced reconstruction](RECONSTRUCTED_DEVELOPMENT.md).

## Goal

Help students discover real programs, assess them and track completed service, while using the tested deployment pipeline to publish changes safely.

| Story | Acceptance criteria | Suggested points | Evidence / status |
|---|---|---:|---|
| Discover suitable programs | Search title/organization/description/location/category; combine category/date filters; reject invalid dates | 3 | VC-10/11/12 Done; existing Sprint 1 membership retained with explicit later-enhancement history |
| Assess a program before saving | Open full details; show real schedule/location and official source; do not invent shifts | 3 | VC-33/34/35 Done; PR #3 details and PR #4 source/schedule metadata |
| Match programs to interests | Rank eligible programs with TF-IDF/cosine similarity; explain matched terms; exclude already saved programs | 5 | VC-25/26/27 Done for the explicitly scoped interest-matching release; personal schedule inference is deferred |
| Maintain an accurate service tracker | Save/remove interests; log quarter-hour service; removal preserves completed logs and total hours | 3 | VC-19/20/21 Done; persistence and cancellation checks |
| Replace sample discovery with real opportunities | Publish 12 unique official-source programs; distinguish official sign-up from saving; preserve historical sample logs | 3 | PR #4 and automatic run 49065508692 |
| Reduce database hosting costs and finish submission | Restore/verify Neon data; verify cloud workflow and deployment; reconcile README/AI/architecture; verify public planning links | 5 | PR #5 merged/deployed; Neon/backup/approved SQL cleanup verified; Jira public-view and actual-time gaps remain |

The existing sprint is named `Sprint 3: Feature Implementation`. The implemented story descriptions now contain complexity estimates recorded during final reconciliation. They are not elapsed hours or a claim that estimates/date records existed before implementation. Its original execution dates were not fabricated or backfilled.

## Review

The enhancements go beyond the original browse/register/log-hours MVP. PR #3 introduced discovery filters, details, recommendations and cancellation. PR #4 made discovery useful with real official-source listings. Automated deployment succeeded after both merges. Stopping the paid database later disabled online data routes, motivating the free-database migration; a historical passing deployment does not establish current availability.

## Retrospective

- Developer-reported challenge: “mapping out my plan for developing the software.”
- Suggested improvement for the next sprint: break the plan into smaller user stories with explicit acceptance criteria, estimate each, then verify one complete workflow at a time. This is a proposed action, not a fabricated developer quote.
- Engineering observations: real PostgreSQL checks caught gaps that mocked tests alone cannot cover; candidate verification protects traffic; database availability and storage costs need explicit planning.
- Actual development time is unconfirmed. The developer does not recall the hours; no hours have been invented or logged from commit timestamps.

## Remaining completion evidence

PR #5's main run 49068723205 and public checks verified revision volunteerconnect-00011-zay and persistence. The [Confluence space](https://bracytrae.atlassian.net/wiki/spaces/VC/overview) and [final report](https://bracytrae.atlassian.net/wiki/spaces/VC/pages/2850817/Final+Project+Sprint+Reviews+Architecture+and+Deployment) are published with verified anonymous View only access. Cloud SQL cleanup was explicitly approved and completed. Jira's team-managed project cannot permit anonymous visitors; actual hours are unconfirmed. Neither gap is represented as resolved.
