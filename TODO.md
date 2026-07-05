---
this_file: TODO.md
---

# TODO

Bigger ideas for twardown-js, beyond the 1.0.0 modernization.

- [ ] Read `this_file` from the parsed YAML node instead of string-splitting the
      raw file, so indented or quoted frontmatter validates correctly.
- [ ] Optionally _check_ that the `this_file` value matches the file's actual
      path (a lint rule, opt-in), not just that the key exists.
- [ ] Generate `src/index.d.ts` from JSDoc via `tsc --emitDeclarationOnly` in CI
      so the hand-written types can't drift from the implementation.
- [ ] Add a conformance test suite shared with `twardown-py`, driven by fixtures
      in `twardown-docs`, so both implementations answer the same spec.
- [ ] Publish to npm once the `NPM_TOKEN` secret is configured (see
      `.github/workflows/npm-publish.yml`).
- [ ] Consider bundling code highlighting (e.g. `rehype`-side) once the flavour
      spec pins a highlighter.
