// this_file: test/index.test.js

import { test } from "node:test";
import assert from "node:assert/strict";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkStringify from "remark-stringify";
import { twardownPlugin } from "../src/index.js";

/** A processor wired up the way a consumer would use Twardown. */
function makeProcessor(options) {
  return unified()
    .use(remarkParse)
    .use(twardownPlugin, options)
    .use(remarkStringify);
}

// --- Magic-record validation ------------------------------------------------

test("reports missing front matter", async () => {
  const result = await makeProcessor().process("# Test");
  assert.equal(result.messages[0].message, "Missing YAML front matter");
});

test("reports an unterminated front-matter block", async () => {
  const input = "---\ninvalid front matter\n# Test";
  const result = await makeProcessor().process(input);
  assert.equal(
    result.messages[0].message,
    "Invalid YAML front matter: missing closing delimiter",
  );
});

test("reports front matter without a this_file record", async () => {
  const input = "---\ntitle: Test\n---\n# Test";
  const result = await makeProcessor().process(input);
  assert.equal(
    result.messages[0].message,
    "Missing magic record (this_file) in front matter",
  );
});

test("accepts a document carrying its this_file record", async () => {
  const input = "---\nthis_file: test.md\n---\n# Test";
  const result = await makeProcessor().process(input);
  assert.equal(result.messages.length, 0);
});

test("validation can be turned off", async () => {
  const result = await makeProcessor({ validateMagicRecord: false }).process(
    "# Test",
  );
  assert.equal(result.messages.length, 0);
});

// --- Parse / render fixtures ------------------------------------------------

test("parses and renders GFM tables, task lists and strikethrough", async () => {
  const input = [
    "---",
    "this_file: test.md",
    "---",
    "",
    "# Test",
    "",
    "- [x] done",
    "- [ ] todo",
    "",
    "| A | B |",
    "| - | - |",
    "| 1 | 2 |",
    "",
    "~~gone~~",
    "",
  ].join("\n");
  const output = String(await makeProcessor().process(input));
  assert.match(output, /[*-] \[x\] done/);
  assert.match(output, /\| A +\| B +\|/);
  assert.match(output, /~~gone~~/);
});

test("actually enables GFM parsing (autolink literals become links)", async () => {
  // Plain remark leaves a bare URL as text; only when remark-gfm is truly wired
  // into the parser does it become a link node. This distinguishes a real
  // composition from one where the extension was attached too late to matter.
  const input = "---\nthis_file: test.md\n---\n\nSee www.example.com here.";
  const output = String(await makeProcessor().process(input));
  assert.match(output, /\[www\.example\.com\]\(http:\/\/www\.example\.com\)/);
});

test("preserves frontmatter through a round-trip", async () => {
  const input = "---\nthis_file: test.md\ntitle: Test Document\n---\n\n# Test";
  const output = String(await makeProcessor().process(input));
  assert.match(output, /title: Test Document/);
  assert.match(output, /this_file: test\.md/);
});
