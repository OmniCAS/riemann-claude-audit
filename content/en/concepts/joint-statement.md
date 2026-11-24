## Content

On 21 November 2026 the Lean community blog published a “joint statement by the Lean and Mathlib communities”, endorsed by the Lean FRO and the Mathlib Initiative. It is the most quoted text about this development, and the most debated. This page records what it says, where its wording differs from the verification record, and the two debates it started. All dates and times are UTC.

### What the statement says

The statement expresses “full confidence” in the formal correctness of the proof, calls the proof correct, and reports the checks question by question along the [[buzzard-four-questions|four questions]]: the statement is Mathlib's `RiemannHypothesis`; the code compiles, and many people reproduced the same export; a statement file importing only Mathlib was written and compared with two tools, the comparator and `con-leche --compare`; the export was checked by several kernels including the official one, among them con-leche and con-ron, which have correctness proofs relative to set theory; all checks were run on an export that executes no code. The statement speaks only of the Riemann Hypothesis, not of the generalised one.

### Wording and the verification record

The statement says more than the most systematic verification record of the same days. The table puts the two side by side, with the record in its state of 22 November, 16:20; this book follows the record.

| Matter | The statement | The verification record and other sources |
|---|---|---|
| the official kernel | listed among the checkers of the full export | the official kernel replayed all compiled modules one by one and accepted them; its pass over the full export has been running single-threaded since 20 November, with no result yet ([[official-kernel-pending]]) |
| reproducing the export | many people reproduced the same export | the community's verification notes (morning of 22 November) say the export had been reproduced once; the sandbox rebuild in the record reproduced it once more; documented independent reproductions number two or three |
| con-leche's guarantee | a proof relative to set theory; cannot accept a false proof | the checker's author explains that the guarantee depends on a variant of set theory and on the Lean compiler and runtime ([[verified-compare-meaning]]) |
| scope | the Riemann Hypothesis only | the announcement, the verification record and the community repository say RH and GRH for Dirichlet L-functions; three of the five final statements are forms of GRH, and Mathlib has no definition of GRH ([[claimed-theorem]]) |

A science magazine also reported that the comparator run “has been completed”, which disagrees with the record: what had completed were the stages of statement comparison and axiom checking, while the kernel stage was still running.

### The gold-standard debate

The four questions were treated as the standard for testing a formal proof before the announcement, and the answer to the third and fourth was written as one command: `lake comparator` in paranoid mode. When the statement was published, that command had not finished. One side held that, since the four questions were treated as the gold standard, one should not change course on the spot but wait for the command to finish before issuing a statement; the person who said so added that he had no doubt about the correctness of the proof. The other side held that the checks already done went beyond what the command could do: two statement comparisons, one of them by verified code; several proof checks, two of them by verified checkers; all that was missing was packaging them into one command. The maintainer of the verification record said on 22 November that the two passed `--compare` runs were arguably stronger evidence, and that the reasons for finishing `lake comparator` were mostly cultural.

### Name and tone

The other debate was procedural. Some held that a statement published in the name of “the communities”, but in fact endorsed by two institutions, does not speak for every member, and that it should have said endorsed by the institutions, or collected signatures as an open letter; others thought the tone of “celebration” and “congratulations” should give way to more neutral wording. Supporters replied that the statement concerns only the formalisation and is not a judgement on the mathematics as a whole.

## Evidence and scope

This page records what was said and does not decide who is right. For the status labels of this book the conclusion is: the checks that the statement and the record report as passed were done by others and are labelled “third-party”; the official kernel's check of the full export and the kernel stage of `lake comparator` have no result in the record we cite, and are labelled “not traced” by the status conventions {{status:unverified}}, to become third-party once a passing record exists. All this lies on the axis of machine checking; however the statement is worded, the status on the axis of written proof is unchanged ([[three-state-summary]]).

## Role in this problem

The joint statement is the public's main source on how this development has been checked; read it side by side with [the state of verification](#/verification-status) and [third-party checks](#/third-party). Its frame comes from [[buzzard-four-questions]]; what its description of con-leche means exactly is in [[verified-compare-meaning]]; the events day by day are in [the timeline](#/timeline).

## Sources

- The joint statement: blog-lean-joint-statement (Lean community blog, 2026-11-21 13:55 UTC).
- Verification records: the MIT verification record (verify-mit-sutherland), state of 2026-11-22 16:20 UTC; the community's verification notes (repo-community-notes, version of the morning of 11-22).
- The report that the comparator run had completed: news-sciam-2.
- con-leche's guarantee: zm-breitner-guarantees.
- The gold-standard debate: zm-brasca-gold-standard (2026-11-21 09:14 UTC); zm-breitner-best-abilities (2026-11-21 10:09 UTC); zm-sutherland-cultural (2026-11-22 16:50 UTC).
- Name and tone: zm-mellit-procedural (2026-11-22 11:36 UTC); zm-dedeo-tone (2026-11-22 13:44 UTC); zm-loeffler-statement-scope (2026-11-22 11:06 UTC).
- Compiled in: this project's independent research report (2026-11-22, unpublished), sections 2–4.
