This route combines many known tools. Which parts are new is a question on which the reconstructions and the commentators come close to each other without fully agreeing. Below are first the parts that all accounts call new, then the standard parts and the disputed judgements, and finally a summary of expert positions and criticism. All these judgements come from guides, reconstructions and public comments that have not been peer-reviewed; they are not conclusions about whether the argument is correct, and the argument still has no complete proof reviewed by people ([[no-human-proof]]).

## What all accounts call new

The reconstructions that read the code agree that what is new is the use of a chain of theta lifts in place of Stepanov's multiplicity, made to yield a real gain in an estimate for primes ([a chain of theta lifts in place of multiplicity](#/ideas-chain-slopes)) {{status:reconstruction}}. The closest precedent is Rallis's tower of lifts ([[theta-towers-stable-range]]), but the spaces along the chain are all definite and the classical stable-range theorems cannot be carried over directly; an end-to-end reconstruction says it found no precedent for the chain, for the choice of its length, or for the weakening of Vandiver. A guide that treats only \(\zeta\) sums up the novelty as a combination: iterated lifts as the source of multiplicity, a comparison of divisibility with size through slopes of lattices exact up to the linear term, and from it a one-sided bound for \(G\).

A guide that matches the code line by line lists ten statements along the chain for which it found no reference ([[ten-no-reference-statements]]): a one-sided inequality “divisibility does not exceed size” on the 2-power cyclotomic tower, proportionality of theta integrals on non-quasi-split unitary groups, the seesaw identity along the whole chain, integrality of the modified theta kernel at inert primes, near-orthogonality of different chains of lifts, the cost bound for all the lifts, control of the loss of integrality at twisted places by lengths of \(\text{Ш}\), a lower bound for average heights in signature \((p,q)\), a polynomial bound for the plus part, and an effective finiteness bound for \(H^2\). All are proved in the development but have no published counterpart {{status:statement}}; the same guide notes that two statements are weaker than their versions in the literature, one of them not being a local Langlands correspondence. An attribution note deliberately makes no judgement of old and new and only traces the sources of each part, from Landau, Turán and Weil to Bost, Kudla, Rallis, Chowla–Selberg, Kato and Ferrero–Washington; a long exposition makes no judgement either.

## What is standard

The endgame uses only functional equations and Euler factors ([the endgame](#/book/s-endgame)). Bost's slope inequality, the Harder–Narasimhan filtration, the Siegel mass formula, the Chowla–Selberg formula, Stickelberger's theorem and the Ferrero–Washington theorem are all classical {{status:classical}}. The step of host fields and auxiliary primes uses standard tools such as mean-square and zero-density estimates, and several reconstructions say it is not circular. One of the deep inputs on the Galois side is Kato's Euler system: a number theorist working on Euler systems and \(p\)-adic L-functions pointed out on the forum that the form used in the development is of the known strength of Kato's theorem, the relevant L-values being at \(s=1\), far enough from the centre not to vanish ([[euler-systems]], [[one-character-congruence-oc]]).

## Disputed judgements

The windowed Landau criterion belongs to the classical tradition of Landau, Guinand–Weil and Turán's power-sum method, and each of its steps has a source ([[windowed-landau-criterion]], [[turan-power-sum]]). What has no known reference as a whole is a different step: turning “divisibility at most size” for a family of CM fields along the \(2\)-power cyclotomic tower, through an identity and one averaging, into a one-sided upper bound for \(G_\psi\).

> Accounts differ. Is the weakening of Vandiver new? The announcement and two reconstructions regard it as a statement without precedent; one guide says only that it is proved in Lean and mentions partial published quantitative bounds ([[vandiver-weakening-idea]], [[algebraic-k-theory]]).

> Accounts differ. What role do Behrend sets play? A number theorist said on the forum that one part of the proof, by the context the part on Behrend sets, may be its most original; the announcement itself says that the Behrend trick is evidently unnecessary. Several reconstructions say it is used to choose places in the Iwasawa tower, while a dependency index shows that the development's own Behrend sets are not on the path actually used. One reconciling reading: what is used is Mathlib's Behrend sphere construction, and the development's own definitions are an early formulation ([[behrend-construction]], [[window-lemma]]).

There are also places where announcement and code do not match: no counterpart was found in the code for the Stepanov determinant of step 1 or for the “\(\tfrac23\)”, and for the path quadric of step 3 only partial counting identities were found; all accounts take these to be early ideas ([[announcement-comparison]], [[accounts-discrepancies]]).

## At a glance

| Ingredient | Judgement |
|---|---|
| The endgame | standard |
| The windowed Landau criterion | a tool of the classical tradition, each step with a source |
| From divisibility along the tower to a one-sided bound for \(G_\psi\) | no known reference for the deduction as a whole |
| The inert-prime identity and the balance identity | elementary orthogonality of characters, new in its use |
| Bost's slope inequality and the Harder–Narasimhan filtration | standard |
| A chain of theta lifts in place of multiplicity, with a real gain | new, all accounts agree |
| The chain length \(m\approx\sqrt x\) | new, all accounts agree; the arithmetic of the balance is elementary |
| Integrality of the theta kernel at inert primes, near-orthogonality of different chains, the cost bound for all lifts | no reference found |
| The choice of host field and auxiliary primes | standard tools, not circular |
| The window bound for \(\text{Ш}\), the weakening of Vandiver | new according to most, one account with reservations |
| Kato's input | of known strength |
| Behrend sets | disputed |

For the evidence behind each row see [ten statements without a known reference](#/book/ap-noref) and [the texts compared](#/book/ap-comparison).

## Expert positions and criticism

An analyst wrote in a blog comment that the traditional view is that purely analytic methods are not enough, the main routes lying in automorphic forms, algebraic number theory and arithmetic geometry; this proof seems to use all of them, and digesting it will take time. This is not a criticism, but it shows how wide the gap is between the elementary Stepanov analogy and the machinery actually needed. According to a news report, a number theorist who coordinates the verification said that nobody can yet say what the mathematical reason behind the argument is ([the state of verification](#/book/ap-status)). Another number theorist, quoted in the press, called the released text garbled; a further one is reported to have criticised nonsensical statements in the announcement, a report whose context has not been checked. The announcement itself expects the argument to simplify greatly.

Criticism also points at specific places {{status:statement}}. The exponent of step 2 of the announcement cannot be confirmed on the simplest example ([new “integers”](#/ideas-cm-integers)); the finite-field toy of the announcement's footnote does not hold as written ([further](#/ideas-explorations)); a popular article points out that the proof gives no spectral interpretation of the zeros, that is, no Hilbert–Pólya operator ([[hilbert-polya-idea]]); readings written by AI cite declarations that are not among the dependencies. On the forum some also guessed that one or two tenths of the content is new, or estimated it from the rate of repeated code lines; none of this is a mathematical judgement.

## Sources

- Main-line paper (paper-adriazola-route) §1 and §10 (Rallis's tower of lifts as the closest precedent; “We could not find a precedent for the chain of theta lifts”; no precedent for the choice of chain length or for the weakening of Vandiver).
- Code-map guide (paper-jaswal-zenodo) Table 1 (the ten statements without reference), Remark 3.7 (“We know of no reference for the deduction as a whole”, about turning divisibility at most size along the \(2\)-power cyclotomic tower into a one-sided bound for \(G_\psi\), not about the windowed criterion); Row0b and RecTExists weaker than the literature, the latter not a local Langlands correspondence.
- Zeta-case guide (paper-rubinstein-zeta) §I.9 (the reconciling reading on Behrend), §I.11 (the novelty is a combination; the weakening of Vandiver proved in Lean, partial published quantitative bounds by Soulé).
- Attribution note (paper-zhang-ihes) §0 and Figures 1–4 (only traces sources; the windowed criterion in the tradition of Landau, Guinand, Turán and Weil); long exposition (paper-kramer-unpacking) makes no judgement of old and new.
- Behrend: post by Bartosz Naskręcki in the Lean Zulip #general main thread, 2026-11-20 22:18 (zulip-main; the part meant is given as a screenshot, not seen by this book); announcement (alpoge-remark) timeline item 19 and footnote 7 (the Behrend trick “evidently unnecessary”); the dependency index of Jinho Noh (data-noh-backbone) shows that the development's own Behrend sets are unused.
- David Loeffler, Lean Zulip #general, 2026-11-21 08:08 (zm-loeffler-kato): KatoTwoW is of the known strength of Kato's theorem.
- Terence Tao, blog post of 2026-11-20 and his reply 699598 (blog-tao, forum-tao-comments).
- Kevin Buzzard: as reported by Al Jazeera, 2026-11-21 (news-aljazeera). Andrew Granville: Nature's report (news-nature), calling what was released “garbled”. Maksym Radziwiłł: as paraphrased by Quanta (news-quanta), context not checked.
- Announcement (alpoge-remark): timeline items 1, 3, 14; the expected great simplification. Announcement and code compared: [[announcement-comparison]].
- Bret Kerr, “The Proof With No Hamiltonian”, Substack, 2026-11-23, https://bretkerr.substack.com/p/the-proof-with-no-hamiltonian.
- Rough estimates on the forum: Joseph Myers (zulip-main, 2026-11-20 23:44, by his own account a wild guess, 10–20%); Ethan Bodzioney (rate of repeated lines 79.1%, a crude method). AI readings citing declarations outside the dependencies: the post by Jonas Whidden and the check by Ishaan Dixit (zulip-main, 2026-11-21 00:14 and 03:01).
