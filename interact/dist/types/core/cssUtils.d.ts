import type { Condition, ListPropertyName, CSSRuleData } from '../types';
export declare function keyframePropertyToCSS(key: string): string;
export declare function interpolateKeyframesOffsets(keyframes: Keyframe[]): Keyframe[];
export declare function keyframeObjectToKeyframeCSS(keyframeObj: Keyframe, percentage: number): string;
export declare function keyframesToCSS(name: string, keyframes: Keyframe[]): string;
export declare function CSSRuleToString(rule: CSSRuleData): string;
export declare const LIST_ANIMATION_PROPERTY_NAMES: readonly ["animation", "animation-composition", "animation-timeline", "animation-range"];
export declare const LIST_PROPERTY_NAMES: readonly ["animation", "animation-composition", "animation-timeline", "animation-range", "transition", "view-timeline"];
export declare const LIST_KINDS: readonly ["animation", "transition", "timeline"];
export type ListKind = (typeof LIST_KINDS)[number];
export type ListSlots = {
    listIndex: number;
    slotCursor: number;
    slotsInSequence: number;
};
export declare function listKind(name: ListPropertyName): ListKind;
export declare const LIST_PROPERTY_FALLBACKS: Record<ListPropertyName, string>;
export declare function getCustomPropName(name: string, index: number, isSlot?: boolean, configIndex?: number): string;
export declare function getConfigListPropName(name: string, configIndex: number): string;
export declare function buildAtPropertyRules(animationLength: number, transitionLength: number, animationSlotLength: number, transitionSlotLength: number, timelineLength?: number, configIndex?: number): string[];
export declare function buildSequenceListsRule(target: {
    key: string;
    childSelector?: string;
    animation: ListSlots;
    transition: ListSlots;
    timeline: ListSlots;
}, conditions?: string[], configConditions?: Record<string, Condition>, configIndex?: number): CSSRuleData | null;
export declare function buildListsRule(targets: {
    key: string;
    childSelector?: string;
}[], animationLength: number, transitionLength: number, timelineLength?: number, configIndex?: number): string;
export declare function buildTimelineScopeRule(names: string[], configIndex?: number): string;
//# sourceMappingURL=cssUtils.d.ts.map