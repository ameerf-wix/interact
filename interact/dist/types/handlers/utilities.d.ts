import type { TimeEffect, ScrubEffect, HandlerObject, HandlerObjectMap, AnimationOptions, PointerMoveAxis } from '../types';
export declare const SCENE_EVENT = "interact:scene";
export declare function effectToAnimationOptions(effect: TimeEffect | ScrubEffect, pointerAxis?: PointerMoveAxis): AnimationOptions<"time"> | AnimationOptions<"scrub">;
export declare function addHandlerToMap(handlersMap: HandlerObjectMap, element: HTMLElement, handlerObj: HandlerObject): void;
export declare function removeElementFromHandlerMap(handlerMap: HandlerObjectMap, element: HTMLElement): void;
//# sourceMappingURL=utilities.d.ts.map