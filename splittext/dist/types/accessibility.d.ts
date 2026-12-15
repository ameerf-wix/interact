import type { SplitTextOptions } from './types';
export declare const WRAPPER_ATTR = "data-splittext-wrapper";
export declare const SR_ONLY_ATTR = "data-splittext-sr";
/**
 * Wrap all current children of `container` in an inner div and optionally add
 * screen-reader-accessible copy of the original text.
 *
 * @param container    - The target element whose children will be wrapped.
 * @param originalText - Plain-text representation of the original content.
 * @param options      - Parent `splitText` options.
 * @returns The inner wrapper div containing the split content children.
 */
export declare function applyAccessibility(container: HTMLElement, originalText: string, options: Pick<SplitTextOptions, 'aria' | 'preserveText'>): HTMLDivElement;
/**
 * Remove accessibility structures added by `applyAccessibility` — the
 * screen-reader span, aria-label, and inner wrapper — before restoring
 * `innerHTML` via `originalHTML`.
 */
export declare function removeAccessibility(container: HTMLElement): void;
//# sourceMappingURL=accessibility.d.ts.map