import type { SplitTextOptions, SplitType } from './types';
/** Canonical coarse-to-fine order for split-type nesting. */
export declare const SPLIT_TYPE_ORDER: readonly SplitType[];
/** Running index offsets per split type (mutated during nested builds). */
export type IndexOffsets = Record<SplitType, number>;
export declare function createIndexOffsets(): IndexOffsets;
/**
 * Deduplicate and sort split types to canonical hierarchy order.
 * Input order is ignored.
 */
export declare function normalizeSplitTypes(types: SplitType[]): SplitType[];
export type NestedBuildResult = {
    nodes: Node[];
    spansByType: Partial<Record<SplitType, HTMLSpanElement[]>>;
};
/**
 * Build a nested DOM fragment for `text` at the given canonical `types` list.
 * `lines` must be handled at element level — do not pass `lines` here.
 */
export declare function buildNestedNodes(text: string, types: SplitType[], options: SplitTextOptions, offsets: IndexOffsets): NestedBuildResult;
/**
 * Build nested nodes for each detected line string, wrapping with line spans.
 */
export declare function buildNestedFromLines(lineTexts: string[], types: SplitType[], options: SplitTextOptions): NestedBuildResult;
//# sourceMappingURL=nestedSplit.d.ts.map