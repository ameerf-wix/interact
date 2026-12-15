import type { SplitTextOptions, SplitType } from './types';
/**
 * Resolve a global-or-per-type wrapper option to the value for a given type.
 *
 * When the option is a plain object whose keys include at least one split-type
 * key, it is treated as a per-type config and the value for `type` is returned
 * (or `undefined` if that type is not in the config). Otherwise the whole
 * value is returned as a global option that applies to all types.
 */
export declare function resolveWrapperOption<T>(option: T | Partial<Record<SplitType, T>> | undefined, type: SplitType): T | undefined;
/**
 * Create a wrapper `<span>` for a single split item.
 *
 * @param content - Text string or a child `Node` to place inside the span.
 * @param type    - Split category (`chars`, `words`, `lines`, `sentences`).
 * @param index   - Zero-based position within the type's collection.
 * @param options - The parent `splitText` options.
 */
export declare function createWrapper(content: string | Node, type: SplitType, index: number, options: SplitTextOptions): HTMLSpanElement;
/**
 * Set inherited `--*-count` custom properties on the split content wrapper for
 * each built type (total span count in the element). Called after mount, not
 * from {@link createWrapper}, so each type is written once and inherited by all spans.
 */
export declare function applyPartCounts(wrapper: HTMLElement, spansByType: Partial<Record<SplitType, HTMLSpanElement[]>>, options: SplitTextOptions): void;
/**
 * Inject the package's base stylesheet once per document.
 *
 * Prefers `adoptedStyleSheets` (Constructable Stylesheets API) for efficiency.
 * Falls back to a `<style>` element for environments that don't support it
 * (e.g. older jsdom versions used in tests).
 */
export declare function injectBaseStyles(doc?: Document): void;
//# sourceMappingURL=wrappers.d.ts.map