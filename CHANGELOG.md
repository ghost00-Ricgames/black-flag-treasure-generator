# Changelog

## v0.2.2 — Fix red Compatibility Unknown label

- Add `compatibility.verified: "14.371"` to the module manifest.
- Remove unnecessary `compatibility.maximum` restriction, per Foundry package-management guidance.
- Add a release-time manifest metadata assertion to guard future releases.
- No change to gameplay logic or persisted treasure budgets.


## v0.2.1 — Foundry 14.371 compatibility and resilience

- Audited Foundry 14.371 Stable 13 security-related breaking changes; this module does not use the affected APIs.
- Strengthened the validation of persisted treasure budgets before spending or saving rewards.
- Prevented a corrupt/malformed stored budget from silently causing a new complete bundle to be rolled.
- Refuse to save hidden treasure to a budget Journal that has non-GM default ownership.
- Preserved valid v0.2.0 budget storage and GMG table runtime integration.
- Added a v14.371 regression test for damaged budget data and Journal privacy; retained 840 budget preservation and 49 mocked generation scenarios.
- No licensed GMG compendium content is included in the release.

## v0.2.0 — First GitHub release

- GMG level-range full-bundle generation using official installed RollTables.
- Encounter (one of twenty shares), Adventure (four shares), and Full Bundle preview modes.
- GM-only Journal budget persistence and optional private output.
