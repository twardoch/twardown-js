// this_file: src/index.js

/**
 * Twardown for unified/remark.
 *
 * One plugin, sensible defaults. It attaches the extensions that make up the
 * Twardown Markdown flavour and adds the flavour's own rule: every document
 * carries a `this_file` magic record in its YAML frontmatter.
 *
 * Bundled extensions (order matters):
 *   1. remark-frontmatter — teaches the parser about the leading `---` block,
 *      so it becomes a `yaml` node instead of a stray heading. Must load
 *      before anything reads the frontmatter.
 *   2. remark-gfm — GitHub Flavored Markdown: tables, task lists, strikethrough,
 *      autolinks.
 *
 * @module twardown-js
 */

import remarkFrontmatter from "remark-frontmatter";
import remarkGfm from "remark-gfm";

/**
 * @typedef {Object} TwardownOptions
 * @property {boolean} [validateMagicRecord=true] Warn when a document is missing
 *   its `this_file` frontmatter record.
 * @property {import('remark-gfm').Options} [gfm] Options forwarded to remark-gfm.
 * @property {import('remark-frontmatter').Options} [frontmatter] Options
 *   forwarded to remark-frontmatter. Defaults to `['yaml']`.
 */

/**
 * The Twardown plugin.
 *
 * Attaches its bundled extensions to the processor at registration time — not
 * inside the transformer — so that `remark-parse` sees them before it parses.
 * (Adding plugins from within a transformer is too late: parsing has already
 * happened, and the extensions silently do nothing.)
 *
 * @this {import('unified').Processor}
 * @param {TwardownOptions} [options] Plugin options.
 * @returns {import('unified').Transformer} A transformer that validates the
 *   magic record.
 */
export function twardownPlugin(options = {}) {
  const opts = {
    validateMagicRecord: true,
    gfm: {},
    frontmatter: ["yaml"],
    ...options,
  };

  // Attach bundled extensions now, while `this` is the processor being built.
  this.use(remarkFrontmatter, opts.frontmatter);
  this.use(remarkGfm, opts.gfm);

  return function transformer(_tree, file) {
    if (opts.validateMagicRecord) {
      validateMagicRecord(file);
    }
  };
}

/**
 * Check that a file opens with YAML frontmatter carrying a `this_file` record,
 * emitting a `file.message` for each problem found. Warnings only — Twardown
 * never rejects a document, it just points at what is missing.
 *
 * @param {import('vfile').VFile} file The file being processed.
 * @returns {void}
 */
function validateMagicRecord(file) {
  const lines = String(file).split("\n");

  if (lines[0]?.trim() !== "---") {
    file.message("Missing YAML front matter");
    return;
  }

  // The closing delimiter is the next `---` on its own line.
  const endIndex = lines.findIndex((line, i) => i > 0 && line.trim() === "---");
  if (endIndex === -1) {
    file.message("Invalid YAML front matter: missing closing delimiter");
    return;
  }

  const frontMatter = lines.slice(1, endIndex);
  const hasMagicRecord = frontMatter.some((line) =>
    line.trim().startsWith("this_file:"),
  );
  if (!hasMagicRecord) {
    file.message("Missing magic record (this_file) in front matter");
  }
}

export default twardownPlugin;
