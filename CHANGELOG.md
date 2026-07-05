---
this_file: CHANGELOG.md
---

# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[semantic versioning](https://semver.org/) driven by git tags.

## [1.0.0] - 2026-07-05

First tagged release. The plugin now composes correctly and ships without a
build step.

### Fixed

- **Bundled extensions now actually run.** `remark-gfm` and `remark-frontmatter`
  were being attached from inside the transformer, which runs after parsing —
  so GFM tables, task lists, and autolinks were never truly parsed. They are now
  attached at registration time, before `remark-parse` runs. A regression test
  (`www.example.com` becoming a link) locks this in.

### Changed

- Dropped the Babel + Jest + `dist/` build. The package is pure ESM and runs on
  Node 18+ directly; it now ships `src/` and resolves through `exports`.
- Tests migrated from Jest to the built-in `node:test` runner — zero test
  dependencies beyond the remark packages the fixtures exercise.
- ESLint migrated to the flat config (`eslint.config.js`, ESLint 9).
- Modernized `package.json`: `exports`, `types`, `engines`, `files`, keywords,
  and repository metadata.
- CI drops the build step, adds Node 22 to the matrix, and runs `node --test`.

### Added

- `src/index.d.ts` — hand-written TypeScript declarations.
- `.github/workflows/npm-publish.yml` — token-gated publish on `v*` tags.
  Requires an `NPM_TOKEN` repository secret; the publish step is skipped until
  it is set.
- A real README with usage, the magic-record contract, options, and links to
  `twardown-py` and `twardown-docs`.

### Removed

- `remark-lint` dependency. It was bundled with no rules configured, so it did
  nothing. The `lint` option is gone with it.
