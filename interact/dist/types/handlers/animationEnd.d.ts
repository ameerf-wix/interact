import type { AnimationEndParams, TimeEffect, InteractOptions } from '../types';
declare function addAnimationEndHandler(source: HTMLElement, target: HTMLElement, effect: TimeEffect, params: AnimationEndParams, { selectorCondition, animation: preCreatedAnimation, sourceAnimationOptions }: InteractOptions): void;
/**
 * Latches the `animationend` events of `source` and its descendants while an `animationEnd`
 * interaction is held back (e.g. by a deferred or async plugin). A trigger later attached to
 * `source` or a descendant replays the events it would have received, playing once if any of them
 * matches its filter, so an animation that ended while held back still chains.
 *
 * Latching an ancestor covers sources that do not exist yet (e.g. created by the plugin holding the
 * trigger back): `sourceSelector` then limits the recorded events to those of the elements matching
 * it and their descendants, so other triggers in the subtree replay nothing. It listens in the capture phase, so the
 * non-bubbling `animationend` that `@wix/motion` dispatches for a WAAPI animation is recorded from
 * an ancestor too.
 */
declare function latchAnimationEnd(source: HTMLElement, _params?: AnimationEndParams, sourceSelector?: string): (() => void) | void;
declare function removeAnimationEndHandler(element: HTMLElement): void;
declare const _default: {
    add: typeof addAnimationEndHandler;
    remove: typeof removeAnimationEndHandler;
    latch: typeof latchAnimationEnd;
    latchesSubtree: boolean;
};
export default _default;
//# sourceMappingURL=animationEnd.d.ts.map