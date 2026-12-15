import type { ViewEnterParams, ScrubEffect, InteractOptions } from '../types';
declare function registerOptionsGetter(getter: () => Partial<scrollConfig>): void;
declare function addViewProgressHandler(source: HTMLElement, target: HTMLElement, effect: ScrubEffect, __: ViewEnterParams, { selectorCondition }: InteractOptions): void;
declare function removeViewProgressHandler(element: HTMLElement): void;
declare const _default: {
    add: typeof addViewProgressHandler;
    remove: typeof removeViewProgressHandler;
    registerOptionsGetter: typeof registerOptionsGetter;
};
export default _default;
//# sourceMappingURL=viewProgress.d.ts.map