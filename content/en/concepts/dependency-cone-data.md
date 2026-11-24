## Content

The dependency cone is the set of all constants used, recursively, by the proof terms ([[dependency-cone]]). For this archive several parties computed dependency data at the level of the kernel from a third-party complete export {{status:third-party}}. Their ways of counting differ, so they are listed separately.

| Quantity | Number | How counted |
|---|---|---|
| dependency closure of the final theorems | 1,484,729 constants | closure at the level of the kernel; about 1.27 million from the project, about 0.2 million from Mathlib, about 10,000 from Lean's core library |
| dependency closure of the single theorem `riemannHypothesis` | 1,478,198 declarations | computed independently by another party |
| declarations of the project (kernel constants) | about 1.06 million | announcement post: 256,620 of 1,061,531 unused; data repository v0.2.1: 804,912 of 1,061,400 used. The two pairs come from different versions and do not add up exactly |
| files containing no used declaration | 28,897 | about 16% of the 175,187 files |
| Mathlib constants used | 204,488 | of Mathlib's 569,189, from 5,081 of its 8,173 modules |
| theorems with exactly the same statement as another used theorem | 167,256 | at most 606,568 redundant lines, about 5.6% of the used lines |
| dominator structure | one result dominates about a third of the used declarations | it is the non-emptiness of the master list of hypotheses on the definite side ([[master-hypothesis-list]]); another data set says that the step deriving non-vanishing for all characters from the weak local–global statement dominates 77.4% of the used lines |

A further dependency graph built from the compiled proof terms gives about 795,000 used declarations and 446 statements named as "published", close to the counts of the table.

### Dead code

Code outside the dependency cone does not affect correctness, but it enlarges what has to be read. The two meanings of "dead code" (mathematically unneeded, deletable) are on [[dependency-cone]]. The estimates are:

1. a safe trim, the part that can be deleted with the build still passing, of about 9%;
2. unused project declarations, about 24%: for this proof they are mathematically unneeded; but some of them are still needed to build, so as an estimate of what is deletable this is an upper bound;
3. about 241,000 theorems with the same type as some earlier theorem; deduplication at the level of the export shrinks it by about 20%, and the deduplicated export still passes the statement comparison;
4. about 4,660 `example` declarations in the source, some of them merely `example : True`; and some structures of hypotheses are never constructed.

The community repository trimmed in this direction twice: 10,905 unreachable files deleted from the original version, and 15,068 when upgrading to v4.36; the text of the five statements did not change ([the original code and the community version](#/community-version)).

## Evidence and scope

All these figures come from third parties; the book has not reproduced them {{status:third-party}}. The totals of different sources differ by thousands to tens of thousands, because they count differently: closing values only or types as well, for one theorem or for all five, with or without automatically generated auxiliary declarations. "Used" is relative to one given proof term: a declaration absent from the dependency cone can be deleted without affecting this proof; a declaration present in it is not thereby mathematically indispensable, since another proof might not need it.

## Role in this problem

The dependency cone gives the real scope of a human reading: about eight hundred thousand used declarations, not the whole million and more of the import closure ([[import-closure]]). The dominator structure tells a reader where to start: a part dominated by a few results can be understood as a whole. Whether a misnamed intermediate statement really lies in the cone must also be decided with it, for instance whether a definition of a trivial proposition is used ([[weakened-elements]]).

## Sources

- data-shore-dependencies (v0.2.1, CC0, computed from MIT's export: the 1,484,729 constants and their parts, 804,912 used of 1,061,400 project declarations, the 28,897 files, the 167,256 theorems with identical statements and the redundant lines, the use of Mathlib, the dominator structure); the announcement in zulip-main at 2026-11-21 04:15 UTC (256,620 of 1,061,531 declarations unused).
- verify-rubinstein (the dependency closure of `riemannHypothesis`, 1,478,198 declarations).
- data-kanani-explorer and zulip-depmap (about 795,000 used declarations, 446 "published" statements, one result dominating about 34% of the used declarations).
- Estimates of dead code: repo-community-issue3 (safe trim about 9%); zc-clary-dedup (theorems of identical type and deduplication); two messages in zulip-main at 2026-11-21 01:51 UTC and 2026-11-20 17:16 UTC (the number of `example` declarations; structures never constructed).
- The community's trimming: repo-community-pr66; the statistics of the changes after the first commit of the community repository are in [the original code and the community version](#/community-version).
