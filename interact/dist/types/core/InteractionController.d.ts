import type { InteractPluginCleanup, StateAction } from '../types';
export declare const INTERACT_EFFECT_DATA_ATTR = "interactEffect";
export declare class InteractionController {
    element: HTMLElement;
    key: string | undefined;
    connected: boolean;
    sheet: CSSStyleSheet | null;
    useFirstChild: boolean;
    _observers: WeakMap<HTMLElement, MutationObserver>;
    _pluginCleanups: InteractPluginCleanup[];
    _appliedPlugins: WeakMap<object, true | Promise<void>>;
    _connectId: number;
    _latches: {
        element: HTMLElement;
        release: () => void;
    }[];
    constructor(element: HTMLElement, key?: string, options?: {
        useFirstChild?: boolean;
    });
    connect(key?: string): void;
    disconnect({ removeFromCache }?: {
        removeFromCache?: boolean;
    }): void;
    update(): void;
    resume(): void;
    renderStyle(cssRules: string[]): void;
    toggleEffect(effectId: string, stateAction: StateAction, item?: HTMLElement | null, isLegacy?: boolean): void;
    getActiveEffects(): string[];
    watchChildList(listContainer: string): void;
    _childListChangeHandler(listContainer: string, entries: MutationRecord[]): void;
}
//# sourceMappingURL=InteractionController.d.ts.map