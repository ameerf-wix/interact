import type { PointerMoveParams, ScrubEffect, InteractOptions } from '../types';
declare function registerOptionsGetter(getter: () => Partial<PointerConfig>): void;
declare function addPointerMoveHandler(source: HTMLElement, target: HTMLElement, effect: ScrubEffect, options: PointerMoveParams | undefined, { selectorCondition }: InteractOptions): void;
declare function removePointerMoveHandler(element: HTMLElement): void;
declare const _default: {
    add: typeof addPointerMoveHandler;
    remove: typeof removePointerMoveHandler;
    registerOptionsGetter: typeof registerOptionsGetter;
};
export default _default;
//# sourceMappingURL=pointerMove.d.ts.map