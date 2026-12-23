<p align="center">
  <img src="../quartz/static/arbolog.svg" alt="Arbolog logo" width="160">
</p>

# Arbolog documentation

User documentation of [Arbolog](https://github.com/AstonRendar/arbolog), Markdown notes that
live in a Git repository. Read it at <https://astonrendar.github.io/arbolog-docs/>.

This repository is an Arbolog vault: the notes are Markdown files, published with
[Quartz](https://quartz.jzhao.xyz/).

## Languages

English is at the root of the vault, Spanish in `es/` and Catalan in `ca/`. Each is published as its
own site: `/arbolog-docs/`, `/arbolog-docs/es/` and `/arbolog-docs/ca/`.

- Every translated note says which English note it translates in its `translation-of` property. The
  language switcher uses it.
- Note names are translated and never repeated across languages, so `[[links]]` also work when the
  vault is open in Arbolog.
- A change to an English note goes with the same change in its translations.

`node .github/scripts/check-vault.mjs` checks all of it, and runs on every pull request.
