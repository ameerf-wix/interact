import type { AnimationOptions, TriggerVariant, MouseAnimationInstance, ScrubScrollScene, ScrubPointerScene, SequenceOptions, AnimationGroupArgs } from './types';
import { AnimationGroup } from './AnimationGroup';
import { Sequence } from './Sequence';
import { getEasing } from './utils';
import { getWebAnimation } from './api/webAnimations';
import { getCSSAnimation } from './api/cssAnimations';
import { prepareAnimation } from './api/prepare';
declare function getElementCSSAnimation(target: HTMLElement | string | null, animationOptions: AnimationOptions): AnimationGroup | null;
declare function getElementAnimation(target: HTMLElement | string, effectId: string, parts?: string[]): AnimationGroup | null;
declare function getScrubScene(target: HTMLElement | string | null, animationOptions: AnimationOptions, trigger: Partial<TriggerVariant> & {
    element?: HTMLElement;
}, sceneOptions?: Record<string, any>): ScrubScrollScene[] | ScrubPointerScene | ScrubPointerScene[] | null;
declare function getAnimation(target: HTMLElement | string | null, animationOptions: AnimationOptions, trigger?: Partial<TriggerVariant> & {
    element?: HTMLElement;
}, reducedMotion?: boolean): AnimationGroup | MouseAnimationInstance | null;
/**
 * Creates AnimationGroup instances from AnimationGroupArgs without wrapping them in a Sequence.
 */
declare function createAnimationGroups(animationGroupArgs: AnimationGroupArgs[], context?: Record<string, any>): AnimationGroup[];
/**
 * Creates a Sequence that coordinates multiple AnimationGroups with staggered delays.
 */
declare function getSequence(options: SequenceOptions, animationGroups: AnimationGroupArgs[], context?: Record<string, any>): Sequence;
export { getCSSAnimation, getWebAnimation, getElementCSSAnimation, getElementAnimation, getScrubScene, prepareAnimation, getAnimation, getSequence, createAnimationGroups, getEasing, };
export type { AnimationGroup, Sequence };
//# sourceMappingURL=motion.d.ts.map