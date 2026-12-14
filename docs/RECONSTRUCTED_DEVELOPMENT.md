# Reconstructed development record

Prepared December 13, 2026 at the developer's request. Dates below use **America/Chicago**. The sources are repository commit timestamps/diffs, merged pull requests, successful workflow runs and previously verified Jira records. This is a retrospective reconstruction, not a recovered original timesheet or sprint calendar.

## Supported development windows

| Coursework area | Evidence-supported activity window | What is established | What remains inferred or unknown |
|---|---|---|---|
| Sprint 1 — VolunteerConnect MVP | November 15–22, 2026 | Repository initialization November 15; core MVP and test workflow merged November 20; README/cloud attempt records and PR #2 November 22. Jira MVP stories VC-7/13/16/22 were already Done in November. | Mapping these activities to the existing Sprint 1 plan is retrospective. Its original start/end and actual hours are unknown. The original cloud release had a database failure. |
| Sprint 2 — Production Ready | December 11–12, 2026, with final documentation afterward | PostgreSQL tests, deployment gate and upload exclusions committed December 11; verified candidate, PR #3 merge and automatic cloud deployment December 12. Existing Jira sprint start/planned dates were preserved and the sprint later closed after reconciliation. | This is the observed core implementation window, not a replacement for the original planned end date or proof of continuous work. Final documentation/validation continued into December 13. |
| Sprint 3 — Feature Implementation and polish | December 12–13, 2026 | Features bundled in PR #3; real catalog PR #4; Neon/backup PR #5 on December 12; public evidence PR #6 and error-handling/audit PR #7 on December 13. | The grouping is inferred from content. Sprint 2 and feature work overlap; they were not three cleanly separated historical Git intervals. Original Sprint 3 execution dates and actual hours are unknown. |

These ranges improve the account of when work appears in the evidence. They do not prove every day was worked, the number of hours spent, or when uncommitted planning/coding began. Native Jira start/completion dates were not backdated to make the reconstruction look original.

## Dated source milestones

| Local date/time | Recorded event | Source |
|---|---|---|
| November 15, 10:18 PM | Repository initialized | [1342e72](https://github.com/bracytrae/volunteer-connect/commit/1342e72ef38aaefb3b91354bb4c3eceda2992c8e) |
| November 20, 11:27 PM | Core MVP implementation committed | [e100f28](https://github.com/bracytrae/volunteer-connect/commit/e100f28cd11ecfb48d268a9145f86ab1a26905ac) |
| November 20, 11:38 PM | MVP PR merged | [PR #1](https://github.com/bracytrae/volunteer-connect/pull/1) |
| November 22, 12:12 PM | MVP documentation PR merged; initial cloud failure preserved | [PR #2](https://github.com/bracytrae/volunteer-connect/pull/2), [historical cloud attempt](CLOUD_RUN_ATTEMPT.md) |
| December 11, 11:48–11:49 AM | Real PostgreSQL test, gated workflow, credential exclusions and Sprint 2 notes committed | [afbeb18](https://github.com/bracytrae/volunteer-connect/commit/afbeb18ffa350b126b93d65810dab50407cd9af0), [0fc773a](https://github.com/bracytrae/volunteer-connect/commit/0fc773a6b2cffdf79b583653fb2bf5d3ac5c8e0b) |
| December 12, 9:44–9:52 PM | Features/cloud verification committed and merged | [504b365](https://github.com/bracytrae/volunteer-connect/commit/504b365364f9a595a8a5530467f4162e30bb013b), [PR #3](https://github.com/bracytrae/volunteer-connect/pull/3) |
| December 12, 10:09–10:13 PM | Real official-source catalog committed and merged | [PR #4](https://github.com/bracytrae/volunteer-connect/pull/4) |
| December 12, 10:45–10:51 PM | Free hosted database compatibility, records and approved cleanup evidence committed/merged | [PR #5](https://github.com/bracytrae/volunteer-connect/pull/5) |
| December 13, 12:00–12:02 AM | Final public evidence links and access limitations committed/merged | [PR #6](https://github.com/bracytrae/volunteer-connect/pull/6) |
| December 13, 9:14–9:15 PM | Request-error fixes, three regression tests and detailed rubric audit committed/merged | [PR #7](https://github.com/bracytrae/volunteer-connect/pull/7) |

The short intervals between these commits are **publication intervals**, not work durations. AI-assisted coding, existing uncommitted work, testing, pauses and waiting can all precede commits. Three near-identical November 22 documentation commits are not evidence of three separate work sessions.

## Reconstructed story-to-delivery mapping

| Work | Existing Jira evidence | Delivery evidence | Confidence / qualification |
|---|---|---|---|
| Browse, save/register, hours, dashboard | VC-7/13/16/22 and their implemented subtasks | Core MVP commit and PR #1; later full PostgreSQL/browser verification | High for delivered functionality. Original subtasks were reconciled later. |
| Search, details, recommendations, removal | VC-10/19/25/33 and their subtasks | PR #3 code, tests and cloud verification | High for shipped functionality; mapping to a historical sprint is less certain. Search retained its original Sprint 1 membership despite being deferred. |
| Tests and CI | VC-37/38 with VC-42–45 | December 11 commits and successful PR/main runs | High for automation. Original personal effort and planning estimates are not recoverable. |
| Automatic cloud deployment | VC-39/46/47 and delivery VC-28 | PR #3 and main run 49063768494; later successful main runs | High. Original November cloud failure was fixed later, not reclassified as a success. |
| Hosted database | VC-40/48/51 | Initial Cloud SQL rollout; Neon migration PR #5, portable restore check and approved SQL deletion | High for final state. Neon preserved the verified local assignment dataset, not every retired cloud-only demo row. |
| Documentation | VC-41/49/50 | README, published Confluence report, PRs #5/#6/#7 and final audit | High for current publication. Retrospectives/estimates were recorded during final review, not earlier meetings. |

Complexity estimates in existing descriptions can be treated as **retrospective estimates**. They are not original sprint estimates, elapsed hours or native Jira field values. No personal-availability inference or external booking feature is inferred from the interest recommender or save button.

## Retrospective reconstructed from evidence

The following are engineering conclusions based on observed results, not invented personal recollections:

- **MVP:** Local Docker success and a generated cloud URL did not establish hosted database functionality; the November database error supports verifying real cloud workflows separately.
- **CI/CD:** Mocked API tests needed a real PostgreSQL integration check; `needs: test`, candidate smoke checks and documented rollback provide release safeguards.
- **Features and polish:** Official-source programs made the directory useful; saved interest was clearly distinguished from actual signup. Free database migration needed data/restore checks and honest quota/cost documentation. The final audit caught malformed/oversized request handling and added regressions.
- **Developer-reported observation:** “mapping out my plan for developing the software” was challenging. Smaller stories with acceptance criteria are a proposed improvement, not another quotation or a claimed earlier action.

## Reconstructed Codex-assisted session time

The developer correctly pointed out that Codex activity provides a time source beyond Git commits. A December 13 review of this chat's recorded turn metadata found **25 completed turns totaling 8,188.012 seconds: 2 hours, 16 minutes, 28 seconds (about 2.27 hours)**. This frozen snapshot ends with the completed clarification at **December 13, 2026, 9:31:31 PM America/Chicago**; the time-recording request itself and later work are excluded.

| Local date | Completed-turn elapsed time allocated to that date |
|---|---:|
| December 11 | 21 minutes, 45.461 seconds |
| December 12 | 1 hour, 23 minutes, 58.289 seconds |
| December 13 | 30 minutes, 44.262 seconds |
| **Total** | **2 hours, 16 minutes, 28.012 seconds** |

Method: sum Codex's recorded `durationMs` for completed turns only. Exclude all gaps between turns, including the school/overnight pauses. Exclude two failed turns, one interrupted turn and the current in-progress request. Split a completed turn crossing local midnight between its two calendar dates. The [sanitized session evidence CSV](evidence/codex-session-times.csv) contains the 25 start/end/duration records without chat text, credentials, private URLs or internal chat identifiers. Source timestamps are recorded to whole seconds, while duration is recorded to milliseconds; tiny differences between subtracting the displayed timestamps and recorded duration are expected.

**What this measures:** reconstructed Codex-assisted elapsed session time for this chat, including implementation, testing, deployment, documentation, project Q&A and tool/build/approval waits occurring inside completed turns. It is **not a measurement of the student's hands-on hours**, active coding time or full project effort. The record does not prove the student was present throughout each turn. One failed turn contained migration work; excluding it means the total omits some real assisted activity. The earlier MVP work predates this chat, and mixed CI/CD/feature turns cannot be apportioned reliably between sprints from these metadata alone.

This is a useful, source-based disclosure for the time section. It does not retroactively create contemporaneous per-issue work logs or satisfy a requirement for measured personal hours without instructor acceptance. Previously unknown personal hours remain unknown; the newly recovered session metric should be presented alongside that limitation.

## Facts that cannot be inferred reliably

| Missing item | Accurate record / next step |
|---|---|
| Student's actual hours per issue or sprint | **Unknown.** The recorded Codex session metric above supports assisted elapsed time, not a personal timesheet. A later developer-supplied estimate must be labeled retrospective. Do not substitute commit gaps, story points or unattended agent time for measured student effort. |
| Original Sprint 1/3 execution calendar | **Unconfirmed.** Use the activity windows above as reconstructed evidence; do not overwrite native dates as though they were original. |
| Independent code-review approval | **Not established.** PR #7 records present-day AI-assisted review; it is not a peer's approval. |
| Public Jira availability | **Not an inference question.** The existing team-managed type does not support anonymous access; an instructor-approved alternative or separately planned eligible migration is needed. |
| Instructor acceptance or final grade | **Unknown.** Evidence and a reconstructed timeline cannot establish an exception or guarantee an A. |

This reconstruction supplements the [rubric audit](RUBRIC_AUDIT.md) and [submission checklist](FINAL_SUBMISSION.md). It strengthens traceability while leaving genuinely missing records visible.
