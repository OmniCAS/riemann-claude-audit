# Placeholders and trivial slots

A proposition defined to be the trivial statement carries no information. Such placeholders are harmless for soundness, but they mark statements that were once assumed and later removed from the argument, and a reader should know which classical results are in fact not used {{paper}}.

## The two trivial literature slots

- **(L132)**: in the theta and Siegel–Weil group, given by the trivial proof, filling the component "simple pole of Siegel Eisenstein series" of the unitary-group bundle B7. Downstream it reaches only the lemma deriving the doubling method from rapid decay of cusp forms and the continuation of Siegel Eisenstein series, and that lemma's proof ignores it. So nothing uses it; the simple-pole property (Kudla–Rallis, Tan) is not an input of the final argument {{paper}}.
- **The second slot** is not one of the 185: a predicate that is trivial for all values, whose only use is the condition "the cuspidal Galois representations attached to a lattice datum are unramified". That condition has a descriptive name but is identically true; a reader of Part IV should not read the corresponding hypothesis as an unramifiedness condition {{paper}}.

## Trivial conjuncts

The only trivial conjunct inside a literature input is in the doubling method (L123): the middle one of its three assertions is the trivial proposition, and by comparison with the simple-pole property it is the slot where that statement used to sit {{paper}}. Outside the literature, trivial conjuncts or components defined as the trivial statement also occur in: a statement on dimensions and heights on Grassmannians, two product-convergence conditions, the largeness conditions for families of lattice data and for the families of Part IV, several class and rank conditions, and components of two hypothesis records; they are inert in the same way {{paper}}.

We found 12 definitions in the source of the form "`Prop := True`" or beginning with `True ∧`, consistent with this {{code-review}}. None of this affects the correctness of the final theorems in the sense of the kernel; it only shows that intermediate names cannot be read as the classical theorems {{paper}}.

## Discarded hypotheses

Several auxiliary lemmas of the module take literature propositions as hypotheses and then do not use them: the lemma producing (L85) has twelve hypotheses ((LLC⁻), the local converse theorem, depth-zero induction, Brauer, Chevalley's unit theorem, Artin reciprocity, the Langlands classification, the Zelevinsky ring structure, the geometric lemma, Bernstein–Zelevinsky finiteness), and its conclusion is its first hypothesis, returned unchanged; the lemma producing (L68) has three hypotheses and returns the third; the lemma producing (L59) discards its three hypotheses {{paper}}. So the appearance of a literature result among the hypotheses of a lemma of the module does not by itself show that it is used {{paper}}.
