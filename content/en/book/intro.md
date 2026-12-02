This is a book about the Riemann Hypothesis. The hypothesis asserts that the non-trivial zeros of the Riemann zeta function \(\zeta\) all lie on the line \(\operatorname{Re}s=\tfrac12\); equivalently, the number of primes up to \(x\) differs from \(\operatorname{li}(x)\) by \(O(\sqrt x\log x)\). The book is about two things: the problem itself, and the argument of a Lean 4 proof published in November 2026. That proof claims the Riemann Hypothesis, and that no Dirichlet L-function vanishes in \(\operatorname{Re}s>\tfrac12\); it has passed machine checks, but its argument has no refereed written proof. The book explains the argument and does not treat the hypothesis as proved.

The book is about the readable edition of this proof, about 300,000 lines, pinned at a fixed commit ([versions and pins](#/book/f-versions)). It follows a main-line text written section by section for this edition, and where a text and the code disagree, the code decides; the texts used are listed in [the papers](#/papers).

## The shape of the argument

The argument has six steps, told on one page in [Chapter 11](#/book/g-idea). Take a multiple \(q_0\) of \(18480\) and a prime \(d\equiv q_0/2-1\pmod{q_0}\), and let \(K=\mathbb Q(\sqrt{-d})\). The prime remainder \(R_{q_0}(x)\) is a smoothed prime sum that counts only the primes not split in \(K\), that is, the inert primes and \(d\), minus its main term; the one-sided criterion says that it is enough to prove \(R_{q_0}(x)\le x^{-1/2+\varepsilon}\) for every \(\varepsilon>0\). For a large integer \(x\), the proof takes a family of vectors, the images of automorphic forms on an indefinite unitary group under a chain of \(m\approx\sqrt x\) theta lifts (with integrality read on the definite unitary group at the end of the chain), whose coordinates are divisible because derivatives of theta functions of elliptic curves with complex multiplication by \(K\) are divisible at the inert primes. The Gram determinant of this family is bounded from both sides: Theorems A and B give the upper bound, Theorem C the lower bound. The main amount cancels between the two, and what is left is the main inequality \(m\,\mathrm{rem}\le f\,a\log^5b\); dividing by \(m\) gives the exponent \(-\tfrac12\).

## How the book is organised

The book has 85 chapters, numbered from 0, and Appendices A–D; they fall into fourteen parts, in the order in which they are meant to be read. Each part opens with the background chapters it needs, followed by the chapters of the main line.

- [Guide](#/book/part-guide) (Chapter 0): [[guide-what-is-rh]], [[guide-book-plan]] and [[guide-how-to-read]].
- [Preliminaries](#/book/part-prelim) (Chapter 1): complex analysis and integral transforms, including Landau's theorem, on which the one-sided criterion rests.
- [The problem itself](#/book/part-problem) (Chapters 2–10): the zeta function and its functional equation, the critical line and the counting of zeros, the prime number theorem and the explicit formula, equivalent forms, what is known, Dirichlet L-functions and the generalised hypothesis, the analogue over finite fields, the historical approaches. These chapters are written as a textbook and do not depend on the later chapters on the proof.
- [The idea of the proof](#/book/part-idea) (Chapters 11–13): the whole argument in six steps; the tradition of size against divisibility, from Chebyshev and Stepanov to a Gram determinant; the slope inequality.
- [The reduction](#/book/part-reduction) (Chapters 14–17): from the final statements to the one-sided criterion, and the choice of \(d\).
- [Lattices and the main inequality](#/book/part-lattices) (Chapters 18–25): heights and the product formula, twisted lattices, the admissible data, prime sums and the remainder, the exact statements of Theorems A, B, C and the main inequality, the second cut-off and the one-sided bound.
- [Derivatives of theta functions](#/book/part-derivatives) (Chapters 26–32): the divisibility at the inert primes and its count.
- [Upper bound: a composite lift](#/book/part-upper) (Chapters 33–41): Theorem A.
- [Spanning: a second moment](#/book/part-spanning) (Chapters 42–50): Theorem B.
- [Lower bound: the determinant and one lift](#/book/part-determinant) (Chapters 51–58) and [Lower bound: congruences](#/book/part-congruences) (Chapters 59–68): Theorem C.
- [Known results in the background library](#/book/part-library) (Chapters 69–80): the results that the code classes as known and proves for itself, and the form it uses.
- [This formalisation](#/book/part-formalization) (Chapters 81–84): what is claimed and the community's checks, the five final statements, the two editions, the least one needs to read a Lean statement.
- [Appendices](#/book/part-appendix) (A–D): symbols and Lean names, statements and declarations, the texts compared and where they differ, the original route.

The reduction and the lattices have complete proofs, taking as given only Theorems A, B, C and the classical results cited on each page; Chapters 26–68, on the three theorems, have 181 pages, of which about 125 are not written yet and show as outline pages. The header of every page carries a status saying how far the page explains its content: proved in the book, reconstructed from a text, an outline of the argument, statement only, classical, or definition; a step that a proof does not give is marked where it occurs.

## How to read it

A reader who wants the whole argument first can start with [Chapter 11](#/book/g-idea) and go on to Chapters 14–25, where every step has a complete proof (taking Theorems A, B, C as given). A reader new to analytic number theory should first read Chapters 2–8 on the problem itself. The [reading path](#/path) lists, in order, the fewest pages needed to follow the main line, each with the reason to read it at that point. Unfamiliar letters are in [symbols and Lean names](#/book/ap-symbols). The main-line text, the outline recommended as a first read and the nine-page overview of the workbook can all be read alongside in [the papers](#/papers).
