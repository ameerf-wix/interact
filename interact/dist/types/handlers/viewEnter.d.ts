import type { TimeEffect, ViewEnterParams, InteractOptions } from '../types';
declare function setOptions(options: Partial<ViewEnterParams>): void;
declare function addViewEnterHandler(source: HTMLElement, target: HTMLElement, effect: TimeEffect, options?: ViewEnterParams, { selectorCondition, animation: preCreatedAnimation }?: InteractOptions): void;
/**
 * Latches an entry of `source` while a `viewEnter` interaction on it is held back (e.g. by a
 * deferred or async plugin), observing it with the same observer the trigger will use. A `once`
 * trigger later attached with the same params replays a latched entry, so an element that entered
 * and left the viewport while held back still plays its entrance.
 */
declare function latchViewEnter(source: HTMLElement, options?: ViewEnterParams): (() => void) | void;
declare function removeViewEnterHandler(element: HTMLElement): void;
declare function reset(): void;
declare const _default: {
    add: typeof addViewEnterHandler;
    remove: typeof removeViewEnterHandler;
    latch: typeof latchViewEnter;
    setOptions: typeof setOptions;
    reset: typeof reset;
};
export default _default;
//# sourceMappingURL=viewEnter.d.ts.map