Events in order of time (UTC): the announcement and the source, the build and the independent checkers on the first day, the community repository and the joint statement, the guides and reconstructions, the MIT verification record and our own checks. This page records documented facts only, and keeps machine checking and mathematical tracing strictly apart: on the machine-checking axis, certified by our comparator check and checked by third parties (not reproduced by us); on the written-proof axis, text reconstruction, code review and not traced. How the sources word the same fact is on [the state of verification](#/verification-status). The original source of every entry is listed by date in the sources of this page.

## At a glance

| Time (UTC) | Event | Status |
|---|---|---|
| 2026-10-06 to 11-16 | The announcement lists a 20-step timeline of the discovery, from a Stepanov determinant to GRH | {{status:unverified}} |
| 11-15, late night | When the announcement says the result was found (the news says 11-16; late at night across midnight, so no contradiction) | {{status:unverified}} |
| 11-20 12:52 | The announcement PDF is made; the Lean source in 14 parts is released the same day | {{status:code-review}} |
| 11-20 13:58 | The main discussion thread opens on the Lean Zulip; builds start on two machines | — |
| 11-20 15:01–15:06 | The challenge importing only Mathlib is written; the first mirror with a comparator configuration is set up | — |
| 11-20 16:43 | MIT finishes building all 175,187 modules (eight 192-core machines, about an hour) | {{status:third-party}} |
| 11-20 about 18:17 | `leanchecker` per-module kernel replay passes \(175,187 / 175,187\) | {{status:third-party}} |
| 11-20 about 18:18 | A separate 940-page attempt at GRH by a different route is published | — |
| 11-20 18:41 / 19:03 | The official default and paranoid kernels start on the full export (single-threaded); the kernel phase of `lake comparator` starts | {{status:third-party}} |
| 11-20 19:05 | nanoda accepts the full export; the statement comparison and axiom check of `lake comparator --paranoid` pass | {{status:third-party}} |
| 11-20 20:40–22:06 | con-leche, con-leche `--compare` (all five justified by the solution), con-agua and other independent checkers accept; another from-scratch build plus nanoda passes | {{status:third-party}} |
| 11-20 23:25 | Of the four methodological questions, “was the meaning of the statement changed” is judged not yet settled | — |
| 11-21 01:07 | A Lean community maintainer says essentially no doubt about correctness remains and turns to understanding and clean-up | — |
| 11-21 03:24 | The mirror moves to leanprover-community and becomes the community repository | — |
| 11-21 07:58 | The export of another independent build is byte-identical to MIT's | {{status:third-party}} |
| 11-21 12:46 | A machine proof that the development's primitive-character statement is equivalent to an independently written GRH statement | {{status:third-party}} |
| 11-21 13:55 | The community blog publishes the joint statement | {{status:third-party}} |
| 11-21 18:07 / 19:32 | MIT finishes `lake build Main` in a sandbox; the sandbox export is byte-identical to the published one | {{status:third-party}} |
| 11-21 20:03 / 20:28 | A 164-page guide for \(\zeta\) alone and a 73-page attribution note are published | {{status:paper}} |
| 11-21 21:14 | Last commit of the main-line paper (a 67-page end-to-end reconstruction) | {{status:paper}} |
| 11-21 23:02 | MIT: con-ron `--compare` passes | {{status:third-party}} |
| 11-22 02:29–04:16 | MIT: combined with an independent formalisation of Robin's criterion, giving Robin's and Lagarias's inequalities without \(\zeta\) | {{status:third-party}} |
| 11-22 13:22 | con-leche `--compare` with independently written RH and GRH statements as the challenge passes (a single report) | {{status:third-party}} |
| 11-22 14:09 | The community repository moves to Lean and Mathlib v4.36.0 and deletes 15,068 unreachable files; the statement files are unchanged | {{status:third-party}} |
| 11-22 | We download and check the hashes, review the source statically and check the endgame with comparator | {{status:certified}} |
| 11-22 16:20 | Latest update of the MIT record: the full `lake comparator` run and the official kernel on the full export are still running | {{status:third-party}} |
| 11-22 16:50 | A verifier: the two `--compare` passes are arguably stronger evidence, and the reasons for running `lake comparator` are mostly cultural | — |

## Discovery and announcement

The announcement is a four-page note without a proof. It claims a proof of the Riemann Hypothesis found in collaboration with an AI system, extended to the Generalised Riemann Hypothesis for Dirichlet L-functions, and says the argument is formalised in Lean 4 without assumptions; pages 3–4 give a 20-step timeline of the discovery (10-06 to 11-16) {{status:unverified}}. It says the AI-generated text runs to more than 250,000 pages and that only the Lean code is released; that text has not been released to this day {{status:unverified}}. The Lean source released with it consists of 14 concatenated parts: 175,187 files, 17,374,215 lines, no comments, no licence, no commit identifier, and all timestamps in the tar are epoch 0 {{status:code-review}}.

## The first day: builds and independent checkers

On the day of the release several people built all modules independently, and `#print axioms` for the five theorems shows only the three standard axioms {{status:third-party}}. Per-module kernel replay, nanoda on the full export, con-leche and its `--compare`, con-agua, Pestka, nanoclo, tenet and other independent checkers reported acceptance in turn {{status:third-party}}. The official kernel's pass over the full export and the kernel phase of `lake comparator` started that evening, single-threaded {{status:third-party}}. The discussion that night judged three of the four methodological questions met and the fourth (whether the meaning of the statement was changed) still to be settled {{status:unverified}}.

## The community repository and the joint statement

The first mirror with a comparator configuration moved to leanprover-community on 11-21 and became the community repository; its first commit is the archive verbatim {{status:code-review}}. Later commits delete files the proof does not use and shorten proofs; on 11-22 it moved to Lean and Mathlib v4.36.0 and the module system, with `Challenge.lean` byte-identical {{status:third-party}}. The differences between the two versions are on [the original code and the community version](#/community-version).

On 11-21 the community blog published a joint statement expressing “full confidence” in the correctness of statement and proof, and listing the official kernel among the checkers of the full export; it covers RH only {{status:third-party}}. Its wording is stronger than the MIT record, and its name and tone gave rise to a procedural dispute; see [the state of verification](#/verification-status).

## Reconstructions and guides

From the evening of 11-20 to 11-22 more than ten guides, reconstructions and blueprints appeared: an 11-page architecture guide and a popular book in Chinese and English (11-20), a 54-page reader's guide giving code locations at every step and a 137-page exposition (11-21 to 22), a 164-page guide for \(\zeta\) alone and a 73-page attribution note (evening of 11-21), and the site's main-line paper, a 67-page end-to-end reconstruction last committed at 21:14 on 11-21 {{status:paper}}. All were written with heavy AI involvement and none has been reviewed externally; there is as yet no human-reviewed complete natural-language proof {{status:unverified}}. The separate 940-page attempt at GRH published the same day follows an entirely different route and is not a guide to this development {{status:unverified}}. The texts and the parts they cover are listed under [papers](#/papers).

## The MIT verification record (as of 2026-11-22 16:20 UTC)

The archive hash the record checks agrees with the one we downloaded {{status:code-review}}. The state of each step at that time {{status:third-party}}:

| Step | State |
|---|---|
| Build of all 175,187 modules with `lean` | passed, 0 errors |
| `#print axioms` for the five theorems | passed: `[propext, Classical.choice, Quot.sound]` |
| `leanchecker` per-module kernel replay | \(175,187 / 175,187\) passed |
| nanoda (full export) | accepted |
| lean4lean (per module) | passed |
| con-leche (full export) and con-leche `--compare` | accepted; all five theorems justified by the solution |
| con-ron `--compare` | accepted (11-21 23:02) |
| Offline sandbox `lake build Main` | passed; the export is byte-identical to the published one |
| Combination with the formalisation of Robin's criterion | Robin's and Lagarias's inequalities without \(\zeta\) |
| Official default and paranoid Lean kernels (full export) | **running, no result yet** |
| Full `lake comparator` (v4.36.0) run | **running**: statement comparison and axiom check passed, kernel phase not finished |

The item-by-item details of an earlier snapshot (2026-11-22 04:35 UTC) are on [third-party checks](#/third-party).

## Our checks (2026-11-22)

We downloaded the announcement and the 14 parts and hashed each; the hash of the concatenation agrees with the value in the MIT record {{status:code-review}}. We read the build configuration and all metaprogramming, and scanned all files for risky constructs; we found no swapped definition, no extra hypothesis and no construct that can bypass the kernel {{status:code-review}}. We checked the endgame with comparator: from the single statement of half-plane non-vanishing it derives RH and the two critical-line statements; comparator accepts with exit code 0 and the only axioms are `propext`, `Classical.choice`, `Quot.sound` {{status:certified}}. This check does not cover the deep statement itself, whose validity in the Lean kernel rests only on the third-party checks of the whole development {{status:third-party}}. See [our comparator check](#/our-check).

## Still awaited

The final results of the official Lean kernel on the full export and of the full `lake comparator` run; a comparator run on the v4.36 community version; a local reproduction of the third-party checks; the reading of the seven internal packages of the main-line paper and the item-by-item comparison of its literature boundary; a human-reviewed complete natural-language proof {{status:unverified}}. See [open questions](#/open-questions).

## Sources

- Announcement: Levent Alpöge, *`remark.pdf`*, PDF CreationDate 2026-11-20 12:52:48 UTC, <https://alpo.ge/remark.pdf> (footnote 2 on page 2: the text of about 250,000 pages; pages 3–4: the 20-step timeline).
- Archive: Lean 4 source `lean.tar.gz`, <https://alpo.ge/lean.tar.gz.part01> … `part14`, SHA-256 `9631b4f020199e580ba86178cb56c6e9b09f690c2369a80dc4334aa93f49c7fc`.
- Lean Zulip main thread “Discussion: Alpöge Proves the Riemann Hypothesis”: opening post (Jack McCarthy, 11-20 13:58, <https://leanprover.zulipchat.com/#narrow/channel/113488-general/topic/Discussion.3A.20Alp.C3.B6ge.20Proves.20the.20Riemann.20Hypothesis/near/642224678>); how to write the challenge (Floris van Doorn, 11-20 15:01, <https://leanprover.zulipchat.com/#narrow/channel/113488-general/topic/Discussion.3A.20Alp.C3.B6ge.20Proves.20the.20Riemann.20Hypothesis/near/642244078>); first full build (Andrew Sutherland, 11-20 16:55, <https://leanprover.zulipchat.com/#narrow/channel/113488-general/topic/Discussion.3A.20Alp.C3.B6ge.20Proves.20the.20Riemann.20Hypothesis/near/642277830>); nanoda accepts (11-20 19:09, <https://leanprover.zulipchat.com/#narrow/channel/113488-general/topic/Discussion.3A.20Alp.C3.B6ge.20Proves.20the.20Riemann.20Hypothesis/near/642313194>); summary of independent checkers (Szymon Teżewski, 11-20 22:06, <https://leanprover.zulipchat.com/#narrow/channel/113488-general/topic/Discussion.3A.20Alp.C3.B6ge.20Proves.20the.20Riemann.20Hypothesis/near/642355040>); status of the four questions (Kevin Buzzard, 11-20 23:25, <https://leanprover.zulipchat.com/#narrow/channel/113488-general/topic/Discussion.3A.20Alp.C3.B6ge.20Proves.20the.20Riemann.20Hypothesis/near/642370013>); on to understanding and clean-up (Kim Morrison, 11-21 01:07, <https://leanprover.zulipchat.com/#narrow/channel/113488-general/topic/Discussion.3A.20Alp.C3.B6ge.20Proves.20the.20Riemann.20Hypothesis/near/642386327>); move to the community repository (11-21 03:24, <https://leanprover.zulipchat.com/#narrow/channel/113488-general/topic/Discussion.3A.20Alp.C3.B6ge.20Proves.20the.20Riemann.20Hypothesis/near/642409652>); byte-identical export (Ishaan Dixit, 11-21 07:58, <https://leanprover.zulipchat.com/#narrow/channel/113488-general/topic/Discussion.3A.20Alp.C3.B6ge.20Proves.20the.20Riemann.20Hypothesis/near/642441508>); release of the guide and the note (Michael Rubinstein 11-21 20:03, Robin Zhang 11-21 20:28); “mostly cultural” (Andrew Sutherland, 11-22 16:50, <https://leanprover.zulipchat.com/#narrow/channel/113488-general/topic/Discussion.3A.20Alp.C3.B6ge.20Proves.20the.20Riemann.20Hypothesis/near/642680277>).
- The four methodological questions: Kevin Buzzard, “…and the proof is checked in Lean”, 2026-11-12, <https://xenaproject.wordpress.com/2026/11/12/and-the-proof-is-checked-in-lean/>.
- Community repository: <https://github.com/leanprover-community/riemann-hypothesis>, first commit `40e56bab026552e089d7afcfeff08d2defb9c005`; issue #34 (11-21 12:46, <https://github.com/leanprover-community/riemann-hypothesis/issues/34>); PR #88 (11-22 13:22, <https://github.com/leanprover-community/riemann-hypothesis/pull/88>); PR #66 (merged 11-22 14:09, <https://github.com/leanprover-community/riemann-hypothesis/pull/66>).
- Community blog: joint statement “Lean verification of the Riemann Hypothesis”, 2026-11-21, <https://leanprover-community.github.io/blog/posts/riemann-hypothesis/>.
- The MIT verification record: Andrew Sutherland, <https://math.mit.edu/~drew/grh/>, its state of 2026-11-22 16:20 UTC; the earlier snapshot is 04:35 UTC.
- Guides and reconstructions: the main-line paper, J. Adriazola, *An End-to-End Reconstruction of the Alpöge–Claude Route to the Riemann Hypothesis* (repository <https://github.com/jimjamzola/RH-Alpoge-Reconstruction>, commit `932c30f8c4d7eb5f36fd2f87438cd984bf7e553c`, 2026-11-21 21:14 UTC); the zeta-case guide of M. Rubinstein et al.; the reader's guide of M. Jaswal (Zenodo); the exposition of B. Kramer (Zenodo); the attribution note of Robin Zhang (IHES); the architecture guide of B. Naskręcki; the popular book of The Omega Institute. Bibliographic entries under “Reconstructions and guides” in the [papers](#/papers).
- The other GRH attempt: A. M. Masullo, *The Music of the Primes*, 2026-11-20, published through Ravi Vakil's blog post “Hurried Announcement” (<https://math216.wordpress.com/2026/11/20/hurried-announcement-alessandro-masullo-grh/>).
- The news account of the date of discovery: Quanta Magazine live updates, <https://www.quantamagazine.org/updates/transformation/>.
- Ours: review report (2026-11-22, unpublished); `lean/comparator/endgame.json` and `lean/comparator/endgame-axioms.txt` in this repository.
