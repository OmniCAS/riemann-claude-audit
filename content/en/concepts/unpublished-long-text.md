## Content

### The unpublished long text

Page 2 of the announcement says that the text generated while working with the AI model already exceeds 250,000 pages; the author judged it inappropriate to publish such an unreadable text, decided to release only the Lean, and intends to simplify the argument and write it up properly later. As of 2026-11-22 this text has not been published anywhere, and no written account has appeared. So the only complete written argument for the route is the Lean archive itself, a formal proof, whose machine checks are in [third-party machine checks](#/book/ap-third-party) {{status:third-party}}; every natural-language text that exists was written by others after the archive was released ([[no-human-proof]]).

What the long text is can only be guessed. The discussion generally takes it to be more likely a file-by-file informalisation of the Lean code than a paper preceding the code. Estimates of how long a readable complete proof would be range from thousands to tens of thousands of pages, each explicitly a guess; one guide holds that the ideas of the route need nowhere near 250,000 pages; an AI-generated count puts the whole at about 390,000 pages, which nobody has checked. None of these estimates rests on anything that can be checked.

### Autoinformalisation

Every existing reconstruction and guide, the book's manuscript included, was written by using AI to read the formal proof back into natural language. The method is called **autoinformalisation**. Its strength is scale: nobody can read seventeen million lines of code line by line, while such a text can attach each step to a declaration and give the skeleton of the route. Its risk comes from the same place: the text is a reading of the code, a reading can be wrong, and the guarantee of the formal proof does not transfer to the reading. What the kernel checked is the code, not a narrative about the code.

The errors are concrete. While writing batches 1–5 of this book, 74 divergences were recorded, one of them later withdrawn ([[accounts-discrepancies]]). Most are between the manuscript and the code, but not all: a few are errors in a public reconstruction (1.10, 2.5, 4.8), one is in the book's expert note (2.6), and one is in the instructions given to the writers, where the manuscript was right (5b.5). The public reconstructions also disagree with one another. For example: one reading attributed the divisibility at inert primes to a lemma composing step by step along the chain, while in the code that lemma only bounds denominators at the level prime; a conclusion about the partner map was derived from the untwisted Artin map, did not match the twisted map of the code, and was later withdrawn; the Tate twist of a cohomology group was given with the wrong sign. Each was settled by going back to the code and reading the declarations.

The book therefore uses these texts only as guides: the code decides, several texts are compared side by side, agreement is labelled "text reconstruction" with its basis stated, and disagreement not yet settled by the code is labelled "not traced" ([the conventions for statuses](#/book/g-reading)).

### A contemporaneous proof attempt

On the day of the announcement, a separate, human-written attempt at a proof of GRH of about 940 pages was made public through a blog. It takes a completely different route (adelic theta functions, Schauder bases and a trace formula), does not mention this archive or Lean, and has been reported to have problems. It is not a natural-language version of this route, and it has nothing to do with the long text of the announcement.

## Evidence and scope

The only facts about the long text are in the announcement itself: the explanation on page 2 and its footnote. That it does not exist publicly is a negative search result: as of 2026-11-22 it was found neither in the announcement, nor in the discussion forum, the community repository or the news reports {{status:unverified}}. What is said about its nature and about the length a proof should have is speculation from the discussion.

## Role in this problem

Nobody has access to the author's long text, so whether the mathematics of the route holds can only be answered from the code: first a machine check that the code proves the stated statements ([third-party machine checks](#/book/ap-third-party)), then a human reading of the code into checkable mathematics, compared with the reconstructions. The latter is what the parts of this book on the proof route do, and how far it has got is recorded in the statuses of the pages and in [[open-questions]].

## Sources

- Announcement (alpoge-remark), page 1 (the intention to write up the argument), page 2 and footnote 2 (the 250,000 pages, releasing only the Lean); alpoge-unreleased-text in the list of papers.
- Estimates of the nature of the long text and of a readable length: zulip-main (several estimates, 2026-11-20 23:44–23:46); news-aljazeera; data-ai-informalizations (the AI estimate of about 388,000 pages, unchecked); paper-rubinstein-zeta, introduction (the ideas need nowhere near 250,000 pages).
- The risks of autoinformalisation: zulip-trust; zm-mellit-trust-chain. The gaps each text declares: paper-adriazola-route §1.3, §11; paper-jaswal-zenodo; paper-rubinstein-zeta Part I; paper-zhang-ihes (largely written by AI, by its own account).
- Examples: the book's review reports (batch 5a, item 1; the withdrawal of batch 3, item 5; batch 5b, item 5), see [[accounts-discrepancies]].
- The contemporaneous attempt: paper-masullo-music; blog-vakil-masullo; zulip-masullo.
