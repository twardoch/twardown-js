---
this_file: README.md
---

# twardown-js

One `unified` plugin that comes pre-loaded. Drop it into a remark pipeline and
you get GitHub Flavored Markdown, YAML frontmatter, and one house rule: every
document must name itself.

Twardown is an opinionated Markdown flavour. It has already made the choices —
tables, task lists, strikethrough, frontmatter — so your pipeline doesn't have to
stitch four plugins together in the right order. This is its JavaScript
implementation; [`twardown-py`](https://github.com/twardoch/twardown-py) is the
Python one, and [`twardown-docs`](https://github.com/twardoch/twardown-docs) is
the spec both of them answer to.

## Install

```bash
npm install twardown-js
```

Node 18 or newer. Pure ESM, no build step.

## Use

```js
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkStringify from "remark-stringify";
import { twardownPlugin } from "twardown-js";

const file = await unified()
  .use(remarkParse)
  .use(twardownPlugin)
  .use(remarkStringify)
  .process("---\nthis_file: notes.md\n---\n\n# Hello");

console.log(String(file)); // GFM + frontmatter, round-tripped
console.log(file.messages); // [] — nothing to complain about
```

`twardownPlugin` attaches its bundled extensions to the processor when you call
`.use()`, so `remark-parse` sees them before it parses. Load order is handled for
you: frontmatter first (so a leading `---` block is read as YAML, not a heading),
then GFM.

## The magic record

Twardown expects every document to open with YAML frontmatter carrying a
`this_file` key — the path of the file, written inside the file:

```markdown
---
this_file: src/notes.md
---

# Notes
```

When it's missing, the plugin adds a warning to `file.messages`. It never throws
and never rewrites your document — it points at what's absent and leaves the
decision to you.

```js
const file = await processor.process("# No frontmatter here");
file.messages[0].reason; // 'Missing YAML front matter'
```

## Options

| Option                | Type      | Default    | What it does                             |
| --------------------- | --------- | ---------- | ---------------------------------------- |
| `validateMagicRecord` | `boolean` | `true`     | Warn when `this_file` is missing.        |
| `gfm`                 | `object`  | `{}`       | Passed straight to `remark-gfm`.         |
| `frontmatter`         | `array`   | `['yaml']` | Passed straight to `remark-frontmatter`. |

Turn off the house rule when you just want the bundled extensions:

```js
.use(twardownPlugin, { validateMagicRecord: false })
```

## Related

- [twardown-docs](https://github.com/twardoch/twardown-docs) — the flavour's spec, guides, and examples.
- [twardown-py](https://github.com/twardoch/twardown-py) — the same flavour as a Python-Markdown extension.

## License

MIT — see [LICENSE](LICENSE).
