import type { AnimationData, AnimationEffectAPI, AnimationOptions, SequenceOptions, TriggerVariant } from '../types';
declare function getAnimationAsCSS(data: {
    effect: AnimationData;
    options: KeyframeEffectOptions;
    id: string | undefined;
    part: string | undefined;
}, isRunning?: boolean, sequenceOptions?: SequenceOptions): string;
declare function getCSSAnimationEffect(preset: AnimationEffectAPI<any> | null, animation: AnimationOptions, trigger?: Partial<TriggerVariant>): AnimationData[];
declare function getCSSAnimation(_: string | null, animationOptions: AnimationOptions, trigger?: TriggerVariant, sequenceOptions?: SequenceOptions): {
    part: string | undefined;
    animation: string;
    composition: CompositeOperation | undefined;
    custom: Record<string, string | number | undefined> | undefined;
    name: string | undefined;
    keyframes: Record<string, string | number | undefined>[];
    id: string | undefined;
    animationTimeline: string;
    animationRange: string;
}[];
export { getCSSAnimation, getCSSAnimationEffect, getAnimationAsCSS };
//# sourceMappingURL=cssAnimations.d.ts.map