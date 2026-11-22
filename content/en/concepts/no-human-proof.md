## Statement

As of 2026-11-22, there is no human-reviewed, complete natural-language proof of the theorem this development claims {{status:unverified}}. Specifically:

1. **The author released only Lean code.** The announcement says that AI-generated text already exceeds 250,000 pages, but that posting such an unreadable long text would be inappropriate, so the author decided to release only Lean; that text has not been released anywhere ([[unpublished-long-text]]) {{status:unverified}}. The announcement says that the author intends to simplify the argument and write it up properly later.
2. **All guides were drafted by AI or written with heavy AI assistance, and none has been externally reviewed.** This includes the main-line paper used on this site {{status:unverified}}.
3. **Every guide states its own gaps.** None writes the whole argument to the point where it can be checked line by line by a referee independently of the code {{status:unverified}}.

At the same time, the machine check of the whole development is reported to pass by several parties {{status:third-party}}. This raises one of the focal questions of the discussion: how to regard a proof that “can be verified by machine but cannot yet be read by anyone”.

## Intuition

The usual order is: first a paper, which referees understand and accept, and a formalisation, if any, much later. Here the order is reversed: first a machine-checkable proof, and only afterwards attempts to write it up as a paper. A machine check answers “does the written statement have a proof”; it does not answer “why does the proof work, which ideas does it use, what is new”, which only someone who has understood the proof can answer ([[what-a-build-establishes]]).

No referee can check 17 million lines of Lean; the reconstructions are attempts to write the missing paper after the fact. They have put the skeleton of the argument and most of its mechanisms into mathematical language, but the deepest parts — several internal packages of the geometric core and the statements without a known reference — still have proofs only in Lean. This is why the site labels “has the mathematics been traced” separately from “has a machine accepted it”.

## Examples

**Comparing sizes.** The archive has 17,374,215 lines; the main-line paper has 67 pages. Read as a “compression”, each page corresponds to about \(17{,}374{,}215/67\approx2.6\times10^5\) lines of code. The abstract of the main-line paper infers that human review is a task of “fewer than 70 pages”; but on the same page it concedes that seven internal packages have not been written out, so the page count estimates the reconstructed part, not the length of a complete proof {{status:unverified}}. In the discussion, estimates of how long a complete readable proof would be range from a few thousand to tens of thousands of pages, all explicitly guesses {{status:unverified}}.

**Statements proved only in Lean.** An issue of the community repository asked whether a “rank-uniform local Bessel estimate” (`WLoc1`) has a reference; the only answer was to point to its proof in Lean {{status:unverified}}. The code-map guide lists ten statements on the chain for which its author knows no reference, for instance the integrality of corrected theta kernels at inert primes (`IntInert`) and the seesaw identity along the whole chain (`unfoldings_of_chain`); they are listed one by one in the appendix [Ten statements without a known reference](#/book/ap-noref) {{status:unverified}}.

## Evidence and scope

The main existing texts, and the gaps they state themselves:

| Text | Length | Coverage | Stated gaps |
|---|---|---|---|
| Main-line paper | 67 pages | the whole route, five steps and four load-bearing points | seven internal packages not fully read; literature boundary not compared with sources; geometric core only reconstructed from the Lean text |
| Zeta-case guide | 164 pages | \(\zeta\) only | everything is reduced to one main inequality, whose assembly and several inputs are quoted from Lean and not proved in the text |
| Code-map guide | 54 pages | the whole chain, with files and lines for each step | complete proofs only for the elementary links; Galois representations, the covolume bound and near-orthogonality only stated or sketched |
| Long exposition | 137 pages | a four-part exposition by theme | the deep construction theorems are only identified in the source |
| Attribution note | 73 pages | an overview in classical language and the attribution of ideas | says it was mostly written by AI and cannot guarantee faithfulness to the code |
| Architecture guide | 11 pages | overview of the whole route | says it is not a referee report |

All of these were written with heavy AI involvement, and none has been externally reviewed {{status:unverified}}. A 940-page attempt at GRH announced the same day follows an entirely different route, does not mention this development and has already been reported to have problems; it is not a guide to this development.

## Role in this problem

This is the reason this site exists, and it determines how the site is written. The site uses the main-line paper as its skeleton, compares it with the other reconstructions, lets the code decide discrepancies, and labels every claim with one of the [[three-state-summary|three states]]. Every step that has a proof only in Lean and has not been written as a checkable argument by any reconstruction is labelled not traced, and the page says what is missing. Most of the geometric core in Parts IV to VII is in this situation; Parts I, II, III, VIII and IX can essentially be proved completely ([[status-by-step]]).

## Common pitfalls

- **Taking the machine check for a human-readable proof.** The former is reported by several parties; the latter does not yet exist.
- **Taking the guides for reviewed proofs.** Each guide is an account drafted or assisted by AI, and each states what it has not read.
- **Thinking the 250,000 pages are the proof in words.** The text has not been released; the common guess in the discussion is that it is a file-by-file informalisation of the Lean code rather than a paper that preceded it {{status:unverified}}.
- **Reading the joint statement as acceptance by mathematicians.** The joint statement concerns the correctness of the formalisation only, not mathematical understanding.

## Sources

- Announcement (alpoge-remark), p. 1 (the intention to write up the argument), p. 2 and footnote 2 (the 250,000 pages; only Lean released).
- Main-line paper (paper-adriazola-route) abstract (the estimate of fewer than 70 pages), §1.3 (the seven internal packages), §11; zeta-case guide (paper-rubinstein-zeta), introduction to Part I and §I.9; code-map guide (paper-jaswal-zenodo) Table 1; long exposition (paper-kramer-unpacking); attribution note (paper-zhang-ihes); paper-naskrecki-guide.
- `WLoc1`: repo-community-issue59.
- Discussion and press: news-nature, zulip-main (estimates of the length of a readable proof, guesses about the nature of the long text), zm-morrison-no-doubts, zm-loeffler-statement-scope.
- The independent attempt of the same days: paper-masullo-music, blog-vakil-masullo.
