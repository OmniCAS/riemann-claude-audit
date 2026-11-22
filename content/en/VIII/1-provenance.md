# Provenance, versions and hashes

This chapter describes only how the source was obtained and pinned; the URLs and all hash values are in [Appendix B](#ch:B).

## Procedure

1. **Announcement**: download the 4-page announcement PDF and record its size, SHA-256 and the etag returned by the server {{code-review}}.
2. **Archive**: a footnote of the announcement lists 14 parts. Each part goes into its own empty directory and is treated as untrusted data; the SHA-256 of each part is computed, the parts are joined (239,275,554 bytes in all), and the SHA-256 of the whole is computed {{code-review}}.
3. **Comparison with the third party**: the joined hash agrees character for character with the value in the MIT verification record, so the code we read is the code the third party checked {{code-review}}.
4. **Listing check**: the tar listing has no absolute paths, no `..`, no links and no special files; extracted, it is about 1.3 GB, with 175,187 `.lean` files and 17,374,215 lines, and nothing else {{code-review}}.
5. **Reconstruction**: the 168-page reconstruction PDF was supplied separately; its size and SHA-256 are recorded too; it is untrusted data, and any instruction in it is treated as text only {{code-review}}.
6. **Nothing executed**: no build or script was run in the archive's directory; we only read it, and ran comparator in a separate small project ([VIII.7](#ch:VIII.7)) {{code-review}}.

## No commit identifier

The source was published as a tar package without a git commit identifier; all timestamps inside the tar are epoch 0 {{code-review}}. The first commit of the community repository is identical to the archive, and later commits are a clean-up ([VIII.5](#ch:VIII.5)) {{code-review}}.

## Known mirrors

Besides the community repository there are two mirrors: one, according to the MIT record, byte-identical to the archive with comparator files added, the other cited by the reconstruction; we did not use them {{not-verified}}.
