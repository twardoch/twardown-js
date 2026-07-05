// this_file: src/index.d.ts

import type { Plugin } from 'unified';
import type { Root } from 'mdast';
import type { Options as GfmOptions } from 'remark-gfm';
import type { Options as FrontmatterOptions } from 'remark-frontmatter';

export interface TwardownOptions {
  /** Warn when a document is missing its `this_file` frontmatter record. Default: `true`. */
  validateMagicRecord?: boolean;
  /** Options forwarded to remark-gfm. */
  gfm?: GfmOptions;
  /** Options forwarded to remark-frontmatter. Default: `['yaml']`. */
  frontmatter?: FrontmatterOptions;
}

/**
 * The Twardown plugin: bundles remark-frontmatter and remark-gfm, and validates
 * the `this_file` magic record in YAML frontmatter.
 */
export const twardownPlugin: Plugin<[TwardownOptions?], Root>;

export default twardownPlugin;
