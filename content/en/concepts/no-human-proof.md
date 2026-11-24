## Statement

As of 2026-11-22, there is no human-reviewed, complete natural-language proof of the theorem the development claims. There are three reasons.

First, the author released only Lean code. The announcement says that AI-generated text already exceeds 250,000 pages, but that posting such an unreadable long text would be inappropriate, so the author decided to release only Lean and intends to simplify the argument and write it up properly later; that text has not been released anywhere ([[unpublished-long-text]]).

Second, the existing reconstructions and guides were all drafted by AI or written with heavy AI involvement, and none has been externally reviewed, including the end-to-end written reconstruction this book uses as its skeleton ([[main-line-paper]]).

Third, every text states its own gaps, and none writes the whole argument to the point where a referee could check it line by line independently of the code.

At the same time, the machine check of the whole development is reported to pass by several parties {{status:third-party}}. This raises one of the focal questions of the discussion: how to regard a proof that can be verified by machine but cannot yet be read by anyone.

The usual order is: first a paper, which referees understand and accept, and a formalisation, if any, much later. Here the order is reversed: first a machine-checkable proof, and only afterwards attempts to write it up as a paper. A machine check answers “does the written statement have a proof”; it does not answer “why does the proof work, which ideas does it use, what is new”, which only someone who has understood the proof can answer ([[what-a-build-establishes]]). The reconstructions have put the skeleton of the argument and most of its mechanisms into mathematical language, but the deepest parts, several internal packages of the geometric core and the statements without a known reference, still have proofs only in Lean.

## Examples

Compare sizes first. The archive has 17,374,215 lines and the end-to-end written reconstruction 67 pages; read as a compression, each page corresponds to about \(17{,}374{,}215/67\approx2.6\times10^5\) lines of code. The abstract of that reconstruction infers that human review is a task of “fewer than 70 pages”, but it also concedes that seven internal packages have not been written out, so the page count estimates the reconstructed part, not the length of a complete proof.

Next, statements proved only in Lean. An issue of the community repository asked whether a “rank-uniform local Bessel estimate” (`WLoc1`) in Theorem B has a reference; the only answer was to point to its proof in Lean. A step-by-step code map lists ten statements on the chain for which no reference is known, for instance the integrality of corrected theta kernels at inert primes (`IntInert`) and the seesaw identity along the whole chain (`unfoldings_of_chain`); the appendix [Ten statements without a known reference](#/book/ap-noref) lists them one by one.

## Evidence and scope

The table lists the main existing texts and the gaps they state themselves.

| Text | Length | Coverage | Stated gaps |
|---|---|---|---|
| End-to-end written reconstruction | 67 pages | the whole route, five steps and four load-bearing points | seven internal packages not fully read; literature boundary not compared with sources; geometric core only reconstructed from the Lean text |
| Guide to the case of \(\zeta\) | 164 pages | \(\zeta\) only | everything is reduced to one main inequality, whose assembly and several inputs are quoted from Lean and not proved in the text |
| Step-by-step code map | 54 pages | the whole chain, with files and lines for each step | complete proofs only for the elementary links; Galois representations, the covolume bound and near-orthogonality only stated or sketched |
| Long exposition | 137 pages | a four-part exposition by theme | the deep construction theorems are only identified in the source |
| Attribution note | 73 pages | an overview in classical language and the attribution of ideas | says it was mostly written by AI and cannot guarantee faithfulness to the code |
| Architecture guide | 11 pages | overview of the whole route | Sections 4–7 are read from the Lean source and the announcement, not re-derived |

All of these were written with heavy AI involvement, and none has been externally reviewed. Another attempt at GRH, of 940 pages and announced at the same time, follows an entirely different route and is not a guide to this development ([[unpublished-long-text]]).

## Role in this problem

This fact determines how the book is written. Machine checking and written proof are reported on two axes ([the statuses and how to read them](#/statuses)): on the machine-checking axis the whole development has third-party checks and only the endgame is certified by this book; on the written-proof axis a step that has a proof only in Lean, and that no reconstruction has written as a checkable argument, is labelled not traced, and the page says what is missing. The final theorems are therefore not traced on the written-proof axis ([[claimed-theorem]]). Most of the geometric core in [divisibility at the finite places](#/book/part-inert), [the archimedean side](#/book/part-archimedean), [Tate–Shafarevich groups and Galois representations](#/book/part-galois) and [seesaw identities and integral structures](#/book/part-seesaw) is in this situation; [the analytic frame](#/book/part-statement), the accounting of the chain, the auxiliary primes and [the assembly](#/book/part-assembly) have written proofs in the text. The status step by step is in [[status-by-step]].

## Common pitfalls

- Taking the machine check for a human-readable proof. The former is reported by several parties; the latter does not yet exist.
- Taking the guides for reviewed proofs. Each guide is an account drafted or assisted by AI, and each states what it has not read.
- Thinking the 250,000 pages are the proof in words. The text has not been released, and what it is can only be guessed ([[unpublished-long-text]]).
- Reading the joint statement as acceptance by mathematicians. The joint statement concerns the correctness of the formalisation only, not mathematical understanding.

## Sources

- Announcement (alpoge-remark), p. 1 (the intention to write up the argument), p. 2 and footnote 2 (the 250,000 pages; only Lean released).
- End-to-end written reconstruction (paper-adriazola-route): abstract (the estimate of fewer than 70 pages), §1.3 (the seven internal packages), §11; guide to the case of \(\zeta\) (paper-rubinstein-zeta), introduction to Part I and §I.9; code map (paper-jaswal-zenodo), Table 1; long exposition (paper-kramer-unpacking); attribution note (paper-zhang-ihes); architecture guide (paper-naskrecki-guide), the remark on p. 10.
- `WLoc1`: repo-community-issue59.
- Discussion and press: news-nature, zulip-main, zm-morrison-no-doubts, zm-loeffler-statement-scope (the joint statement concerns the formalisation only).
- The independent attempt of the same days: paper-masullo-music, blog-vakil-masullo.
