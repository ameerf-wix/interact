import type { TimeEffect, StateEffect, EffectBase, InteractOptions, EventTriggerParams } from '../types';
declare function addEventTriggerHandler(source: HTMLElement, target: HTMLElement, effect: (TimeEffect | StateEffect) & EffectBase, options: EventTriggerParams, { targetController, selectorCondition, animation: preCreatedAnimation }: InteractOptions): void;
declare function removeEventTriggerHandler(element: HTMLElement): void;
declare const _default: {
    add: typeof addEventTriggerHandler;
    remove: typeof removeEventTriggerHandler;
};
export default _default;
//# sourceMappingURL=eventTrigger.d.ts.map