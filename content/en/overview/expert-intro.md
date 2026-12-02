This column is for mathematicians who already know one of the fields involved. The proof falls into blocks, each using the tools of one field; for each kind of reader a direction page states what the block proves, how it connects to the other blocks, which standard results it uses, where it looks new, where to start reading, and which steps nobody has yet written a readable proof of. A last page lists the statements for which no text gives a readable proof, and the questions we would put to experts.

## What the column contains

Each direction page has the same six sections:

1. What this block proves: exact statements in mathematical language, with all hypotheses;
2. Interface with the other blocks: what it takes from the other blocks and what it gives them;
3. Standard results used: their sources, and whether the code uses the original result, a weaker form or a variant;
4. Where it looks new: steps for which neither the code nor the main-line text has a source;
5. Where to start reading: chapters and pages of the book;
6. Steps with no readable proof yet: these go into the [reading list](#/expert-questions).

The pages use the notation of the text. On a first reading, read [The proof at a glance](#/book/g-idea) ([[argument-architecture]]) and [The three theorems and the main inequality](#/book/l-main) ([[main-inequality]]) first, then [Three theorems: what cancels, and one half](#/ideas-cancellation) among the first seven pages of “Key ideas”, and then choose a direction.

## The five directions

1. [Analytic number theory](#/expert-analytic): the one-sided criterion, the choice of \(d\), the two cut-offs and the prime number theorem, the existence of the data, and the exponent \(\tfrac12\) from the main inequality.
2. [Complex multiplication and formal groups](#/expert-cm): the divisibility of derivatives of theta functions of CM elliptic curves at the non-split primes, its count and its attainment.
3. [Unitary groups and the theta correspondence](#/expert-unitary-theta): chains of lifts between unitary groups and composite lifts along definite ones, the seesaw identity, divisibility and size of the composite lift (Theorem A), and the norm of one lift and the factorisation of the chain (the first half of Theorem C).
4. [Automorphic forms and Poincaré series](#/expert-automorphic): the second moment of the Poincaré map and the spanning theorem (Theorem B), and the trace formula used for the equality of multiplicities.
5. [Galois representations and p-adic Hodge theory](#/expert-galois): congruences between lifts, the bound for denominators, Selmer groups and twists (the second half of Theorem C).

There is also the page [Reading list and questions for experts](#/expert-questions).

## The statuses

The label after a statement is the status that the page of the text treating the same statement gives to it, so the reader sees the same label in both places ([Status labels and how to read the site](#/statuses)). In most cases this is the status of that page; when a page also carries a classical theorem, or a theorem it only states, that theorem is labelled by its own status, as in the [statement graph](#/statement-graph). In this column:

- {{status:proof}}: the book gives a complete proof, checked against the statements of the code. Most pages of the reduction and of “the main inequality from the three theorems” (chapters 11–25) carry this label.
- {{status:sketch}}: the book gives the frame of a proof, with some steps only stated, marked where they occur.
- {{status:statement}}: the book has read only the statement, that is, the declaration in the code, the index of results that comes with the code and the notes on the literature in the file heads, and gives no argument. Chapters 26–68 are mostly outline pages for now, and this column describes them at this level. Constants and quantifiers are written as in the code; internal definitions (labels, traces, regularity of twists and so on) are explained only as far as needed to read the statement.
- {{status:classical}}: a result from the literature; when the code reproves only a weaker form, the section “Standard results used” says so.

A label qualifies only the statement it is attached to; a conclusion is no more reliable than the weakest step it uses. Which statement of chapters 11–25 uses which is shown in the [statement graph](#/statement-graph). Machine checks are not a label of individual statements: which checks by others the formalisation has passed is told only in the chapter [This formalisation and the community's checks](#/book/g-claim). This column neither says nor implies that there is a proof of the Riemann Hypothesis: the formalisation has passed machine checks by others, and the mathematical argument has no peer-reviewed written proof yet.

## Common notation

The parameters are a multiple \(q_0\) of \(18480\) and a prime \(d\equiv q_0/2-1\pmod{q_0}\); \(K=\mathbb Q(\sqrt{-d})\), \(\chi_d=(\cdot/d)\). For a large integer \(x\), the data give scales \(x<x_1<b\), \(a=xb\), the number of lifts \(m\in[\sqrt x,2\sqrt x]\), ranks \(r\in[x^5,3x^5]\), \(k=r+1-m\), \(t=5r\), the CM field \(E=K(\zeta_{q_1})\) with the group \(\Phi\) of its \(f\) infinite places, the \(a\)-places \(\Phi_a\) and \(b\)-places \(\Phi_b\), the weight \(\kappa\), the primes \(M=p_0p_1\) and the level \(N\), and the period \(\Omega\). The dimension of the target \(\mathcal T\) is \(D\), the main amount is \(h\), the remainder is \(\mathrm{rem}\), and the unit of errors is \(fa\log^3b\). The sizes of the quantities are in [[sizes-of-data]], and the symbols with their Lean names in [[symbol-table]].

## Discussion

Please write discussion in the comment thread of the chapter concerned: comments on a concept page go to the thread of its chapter. Wider collaborative digestion and dissection by the mathematical community take place on the public GRH Polymath Zulip forum (see Sources).

## Sources

- The statements of the direction pages are taken from `INDEX.md`, `GUIDE.md` and the file heads of repo-grh-lean at commit `72fead10`, and from Liu, *The Rhythm of Primes* ([paper-liu-rhythm](#/paper/paper-liu-rhythm)), §2 and Parts II–VI; the parts marked “statement only” have not been checked against proofs.
- The first-read outline: Rubinstein, *An outline of the shortened proof* ([paper-rubinstein-outline](#/paper/paper-rubinstein-outline)); the workbook: Nelson, *GRH via exercises* ([paper-nelson-workbook](#/paper/paper-nelson-workbook)) and its hosted 9-page overview ([paper-nelson-overview](#/paper/paper-nelson-overview)).
- Public community discussion: the GRH Polymath launch post ([blog-tao-polymath](#/paper/blog-tao-polymath)) and public forum ([zulip-rh-polymath](#/paper/zulip-rh-polymath)).
- The definition and order of the statuses: [Status labels and how to read the site](#/statuses).
