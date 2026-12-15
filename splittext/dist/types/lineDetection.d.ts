import type { SplitTextOptions } from './types';
/**
 * A line as detected from a single text node: an ordered list of character
 * strings that share the same rendered line.
 */
interface DetectedLine {
    /** Characters belonging to this line. */
    chars: string[];
    /** The text node these characters come from. */
    node: Text;
}
/**
 * Detect rendered lines within a single text node using `Range.getClientRects()`.
 *
 * The algorithm iterates character-by-character, growing a range from the node
 * start to each character position and counting the number of rects returned.
 * Each additional rect indicates a new rendered line.
 *
 * **Safari compatibility:** Safari's `getClientRects()` is sensitive to markup
 * whitespace (raw newlines and multiple spaces each produce an extra rect).
 * The function unconditionally normalises whitespace before measurement and
 * restores the original text afterwards.
 */
export declare function detectLinesFromTextNode(textNode: Text): DetectedLine[];
/**
 * Detect all rendered lines within `element` by walking its text nodes and
 * applying Range-based line detection to each.
 *
 * Returns an array of trimmed line strings in document order.
 *
 * Notes:
 * - Line detection reads layout (via `getClientRects`) and therefore must run
 *   **before** any DOM mutation that would reflow the element.
 * - When inline elements wrap across line breaks (e.g. a `<span>` that opens on
 *   one line and closes on the next), each text node's lines are detected
 *   independently; merging segments across element boundaries is out of scope.
 */
export declare function detectLines(element: HTMLElement, options?: Pick<SplitTextOptions, 'ignore'>): string[];
export {};
//# sourceMappingURL=lineDetection.d.ts.map