import type { SplitTextOptions } from './types';
/**
 * Segment `text` into grapheme clusters (characters), respecting emoji and
 * multi-codepoint sequences.
 */
export declare function segmentChars(text: string, options?: Pick<SplitTextOptions, 'segmenter'>): string[];
/**
 * Segment `text` into word tokens, filtering punctuation/whitespace-only
 * segments via `isWordLike`.
 */
export declare function segmentWords(text: string, options?: Pick<SplitTextOptions, 'segmenter'>): string[];
/**
 * Segment `text` into all word-granularity tokens (including non-word-like
 * segments such as whitespace and punctuation). Used by the DOM builder to
 * preserve inter-word spacing via text nodes.
 */
export declare function segmentWordsAll(text: string, options?: Pick<SplitTextOptions, 'segmenter'>): Array<{
    segment: string;
    isWordLike: boolean;
}>;
/** Return `true` when `segment` contains only whitespace characters. */
export declare function isWhitespaceOnly(segment: string): boolean;
/**
 * Merge word-granularity segments into animation tokens by gluing punctuation
 * (and intra-token hyphens etc.) to adjacent words and attaching inter-word
 * whitespace to the preceding token.
 */
export declare function buildAdjacentWordTokens(segments: Array<{
    segment: string;
    isWordLike: boolean;
}>): string[];
/**
 * Segment `text` into sentences using `Intl.Segmenter` with
 * `granularity: 'sentence'`. Trailing whitespace within each segment is
 * preserved so that adjacent sentence spans render with correct spacing
 * (`.split-s` uses `white-space: pre`).
 */
export declare function segmentSentences(text: string, options?: Pick<SplitTextOptions, 'segmenter'>): string[];
/**
 * Walk all text node descendants of `root`, invoking `callback` for each.
 * Skips `<script>`, `<style>`, and elements matched by the `ignore` option.
 * A `TreeWalker` on a finite DOM visits each node exactly once and terminates
 * naturally — no artificial cap is needed.
 */
export declare function walkTextNodes(root: HTMLElement, callback: (node: Text) => void, ignoreOption?: SplitTextOptions['ignore']): void;
/**
 * Flatten all element descendants of `element` that are deeper than `maxDepth`
 * levels by replacing them with a text node containing their `textContent`.
 *
 * Depth is counted from `element` (depth 0). Direct children are depth 1.
 * Elements at depth ≤ `maxDepth` are preserved; elements at depth > `maxDepth`
 * are replaced in-place with a plain text node. Mutates `element` directly.
 *
 * @param element  - Root element (depth 0).
 * @param maxDepth - Maximum element depth to preserve (e.g. 2 keeps direct children and grandchildren).
 * @param ignore   - Selectors or predicate matching elements to leave completely untouched.
 */
export declare function flattenBeyondDepth(element: HTMLElement, maxDepth: number, ignore?: SplitTextOptions['ignore']): void;
/**
 * Return the plain text content of `node`. Equivalent to `node.textContent`
 * but strips leading/trailing whitespace from the result.
 */
export declare function getTextContent(node: HTMLElement | Text): string;
/**
 * Return the plain text content of `element`, excluding text from nodes
 * matched by `ignore`. Falls back to `getTextContent` when no `ignore`
 * option is provided.
 */
export declare function getFilteredTextContent(element: HTMLElement, ignore?: SplitTextOptions['ignore']): string;
//# sourceMappingURL=utils.d.ts.map