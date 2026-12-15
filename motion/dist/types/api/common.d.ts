import type { AnimationData, AnimationDataForScrub, AnimationOptions, MeasureCallback, RangeOffset, TriggerVariant, UnitLengthPercentage } from '../types';
declare function getElement(id: string | null, ownerDocument?: Document): HTMLElement | null;
declare function getElementMotionPart(element: Element | null, part: string): Element | null | undefined;
declare function getTargetParts(target: HTMLElement | string | null, parts?: string[]): HTMLElement[];
declare function getDirection(effect: AnimationData): KeyframeEffectOptions['direction'];
declare function getLength(length: UnitLengthPercentage): string;
declare function getRanges(effect: AnimationDataForScrub): {
    start: string;
    end: string;
};
declare function measure(target: HTMLElement | null): MeasureCallback;
declare function mutate(target: HTMLElement | null): MeasureCallback;
declare function getNamedEffect(animation: AnimationOptions): import("../types").ScrollEffectModule | import("../types").MouseEffectModule | import("../types").AnimationEffectAPI<"time"> | import("../types").AnimationEffectAPI<"scrub"> | import("../types").WebAnimationEffectFactory<"scrub"> | ((animation_: AnimationOptions) => ({
    keyframes: never[];
    id?: string;
    suffix?: string;
    keyframeEffect?: import("../types").MotionKeyframeEffect;
    namedEffect?: import("../types").NamedEffect | undefined;
    customEffect?: import("../types").CustomEffect;
    duration?: number;
    delay?: number;
    endDelay?: number;
    easing?: string;
    iterations?: number;
    alternate?: boolean;
    fill?: import("../types").AnimationFillMode;
    reversed?: boolean;
    effectId?: string;
    effect?: (progress: () => number | {
        x: number | undefined;
        y: number | undefined;
    }) => void;
    measures?: Record<string, string | number>;
} | {
    keyframes: never[];
    id?: string;
    suffix?: string;
    keyframeEffect?: import("../types").MotionKeyframeEffect;
    namedEffect?: import("../types").NamedEffect | undefined;
    customEffect?: import("../types").CustomEffect;
    startOffset?: RangeOffset;
    endOffset?: RangeOffset;
    playbackRate?: number;
    easing?: string;
    iterations?: number;
    fill?: import("../types").AnimationFillMode;
    alternate?: boolean;
    reversed?: boolean;
    transitionDuration?: number;
    transitionEasing?: import("../types").ScrubTransitionEasing;
    centeredToTarget?: boolean;
    duration?: import("../types").LengthPercentage;
    effectId?: string;
    effect?: (progress: () => number | {
        x: number | undefined;
        y: number | undefined;
    }) => void;
    measures?: Record<string, string | number>;
})[]) | {
    web: (animation_: AnimationOptions) => ({
        name: string;
        keyframes: Keyframe[];
        id?: string;
        suffix?: string;
        keyframeEffect?: import("../types").MotionKeyframeEffect;
        namedEffect?: import("../types").NamedEffect | undefined;
        customEffect?: import("../types").CustomEffect;
        duration?: number;
        delay?: number;
        endDelay?: number;
        easing?: string;
        iterations?: number;
        alternate?: boolean;
        fill?: import("../types").AnimationFillMode;
        reversed?: boolean;
        effectId?: string;
        effect?: (progress: () => number | {
            x: number | undefined;
            y: number | undefined;
        }) => void;
        measures?: Record<string, string | number>;
    } | {
        name: string;
        keyframes: Keyframe[];
        id?: string;
        suffix?: string;
        keyframeEffect?: import("../types").MotionKeyframeEffect;
        namedEffect?: import("../types").NamedEffect | undefined;
        customEffect?: import("../types").CustomEffect;
        startOffset?: RangeOffset;
        endOffset?: RangeOffset;
        playbackRate?: number;
        easing?: string;
        iterations?: number;
        fill?: import("../types").AnimationFillMode;
        alternate?: boolean;
        reversed?: boolean;
        transitionDuration?: number;
        transitionEasing?: import("../types").ScrubTransitionEasing;
        centeredToTarget?: boolean;
        duration?: import("../types").LengthPercentage;
        effectId?: string;
        effect?: (progress: () => number | {
            x: number | undefined;
            y: number | undefined;
        }) => void;
        measures?: Record<string, string | number>;
    })[];
    style: (animation_: AnimationOptions) => ({
        name: string;
        keyframes: Keyframe[];
        id?: string;
        suffix?: string;
        keyframeEffect?: import("../types").MotionKeyframeEffect;
        namedEffect?: import("../types").NamedEffect | undefined;
        customEffect?: import("../types").CustomEffect;
        duration?: number;
        delay?: number;
        endDelay?: number;
        easing?: string;
        iterations?: number;
        alternate?: boolean;
        fill?: import("../types").AnimationFillMode;
        reversed?: boolean;
        effectId?: string;
        effect?: (progress: () => number | {
            x: number | undefined;
            y: number | undefined;
        }) => void;
        measures?: Record<string, string | number>;
    } | {
        name: string;
        keyframes: Keyframe[];
        id?: string;
        suffix?: string;
        keyframeEffect?: import("../types").MotionKeyframeEffect;
        namedEffect?: import("../types").NamedEffect | undefined;
        customEffect?: import("../types").CustomEffect;
        startOffset?: RangeOffset;
        endOffset?: RangeOffset;
        playbackRate?: number;
        easing?: string;
        iterations?: number;
        fill?: import("../types").AnimationFillMode;
        alternate?: boolean;
        reversed?: boolean;
        transitionDuration?: number;
        transitionEasing?: import("../types").ScrubTransitionEasing;
        centeredToTarget?: boolean;
        duration?: import("../types").LengthPercentage;
        effectId?: string;
        effect?: (progress: () => number | {
            x: number | undefined;
            y: number | undefined;
        }) => void;
        measures?: Record<string, string | number>;
    })[];
    getNames: (animation_: AnimationOptions) => string[];
} | null;
declare function getEffectsData(animations: AnimationData[], trigger?: Partial<TriggerVariant>, effectId?: string, forCSS?: boolean): {
    effect: AnimationData;
    options: KeyframeEffectOptions & {
        rangeStart: string;
        rangeEnd: string;
    };
    id: string | undefined;
    part: string | undefined;
}[];
declare function isNotAScrubTrigger(trigger?: Partial<TriggerVariant>): boolean;
export { isNotAScrubTrigger, getElement, getElementMotionPart, getTargetParts, getNamedEffect, getEffectsData, measure, mutate, getDirection, getLength, getRanges, };
//# sourceMappingURL=common.d.ts.map