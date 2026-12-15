import { InteractCache, InteractConfig, Effect, Interaction, ViewEnterParams, IInteractionController, InteractPlugin, ReducedMotionPolicy, InteractPluginOptions, InteractPluginSchema } from '../types';
import { registerEffects, getRegisteredEffect, Sequence } from '@wix/motion';
import type { SequenceOptions, AnimationGroupArgs } from '@wix/motion';
type InteractInitOptions = {
    useCustomElement?: boolean;
    configIndex?: number;
    forceReducedMotion?: boolean;
    reducedMotionPolicy?: ReducedMotionPolicy;
};
export declare class Interact {
    static defineInteractElement?: () => boolean;
    dataCache: InteractCache;
    addedInteractions: {
        [interactionId: string]: boolean;
    };
    mediaQueryListeners: Map<string, {
        mql: MediaQueryList;
        handler: (e: MediaQueryListEvent | MediaQueryList) => void;
        key: string;
    }>;
    listInteractionsCache: {
        [listContainer: string]: {
            [interactionId: string]: boolean;
        };
    };
    controllers: Set<IInteractionController>;
    static forceReducedMotion: boolean;
    static reducedMotionPolicy: ReducedMotionPolicy;
    static allowA11yTriggers: boolean;
    static instances: Interact[];
    static controllerCache: Map<string, IInteractionController>;
    static sequenceCache: Map<string, Sequence>;
    static elementSequenceMap: WeakMap<HTMLElement, Set<Sequence>>;
    private static plugins;
    private static pluginDefers;
    private static pluginSchemas;
    /** Released defer names: `name` (every key) or `name::key` (a single key). */
    static _released: Set<string>;
    constructor();
    init(config: InteractConfig, options?: InteractInitOptions): void;
    destroy({ clearCache }?: {
        clearCache?: boolean;
    }): void;
    setController(key: string, controller: IInteractionController): void;
    deleteController(key: string, removeFromCache?: boolean): void;
    has(key: string): boolean;
    get(key: string): InteractCache['interactions'][string] | undefined;
    clearMediaQueryListenersForKey(key: string): void;
    clearInteractionStateForKey(key: string): void;
    setupMediaQueryListener(id: string, mql: MediaQueryList, key: string, handler: () => void): void;
    static create(config: InteractConfig, options?: InteractInitOptions): Interact;
    static destroy(): void;
    static setup(options: {
        scrollOptionsGetter?: () => Partial<scrollConfig>;
        pointerOptionsGetter?: () => Partial<PointerConfig>;
        viewEnter?: Partial<ViewEnterParams>;
        allowA11yTriggers?: boolean;
        forceReducedMotion?: boolean;
        reducedMotionPolicy?: ReducedMotionPolicy;
    }): void;
    static getInstance(key: string): Interact | undefined;
    static getController(key: string | undefined): IInteractionController | undefined;
    static setController(key: string, controller: IInteractionController): void;
    static deleteController(key: string): void;
    static registerEffects: typeof registerEffects;
    static getRegisteredEffect: typeof getRegisteredEffect;
    /**
     * Registers a plugin under a name. When the config carries a plugin field (e.g. `$splitText`) with a matching key
     * (on an interaction or effect), Interact invokes the plugin with the field's value and a
     * context. Interact is agnostic to what the plugin does — see the `InteractPlugin` type.
     *
     * With `options.defer`, the plugin — and every interaction carrying its field, on itself or on
     * one of its effects or sequences — is deferred until each named event is released via `Interact.ready()`.
     *
     * The schema of the plugin's value — `options.schema`, else the plugin's own `schema` — is kept
     * for static validation (see `getPluginSchema()`); Interact itself never reads it.
     */
    static use(name: string, plugin: InteractPlugin, options?: InteractPluginOptions): void;
    /**
     * Releases a defer name — for every key, or only for `key` — and applies everything that was
     * deferred on it (see the `defer` option of `Interact.use()`).
     */
    static ready(name: string, key?: string): void;
    static _isPluginReleased(pluginName: string, key: string): boolean;
    static getPlugin(name: string): InteractPlugin | undefined;
    /**
     * The JSON Schema of the `$<name>` value of the plugin registered under `name`, if it has one —
     * read by `@wix/interact-validate` to validate plugin values.
     */
    static getPluginSchema(name: string): InteractPluginSchema | undefined;
    static getPluginsNames(): Set<string>;
    static getSequence(cacheKey: string, sequenceOptions: SequenceOptions, animationGroupArgs: AnimationGroupArgs[]): Sequence;
    static addToSequence(cacheKey: string, animationGroupArgs: AnimationGroupArgs[], indices: number[]): boolean;
    private static _registerSequenceElements;
    static removeFromSequences(elements: HTMLElement[]): void;
}
export declare function getSelector(d: Interaction | Effect, { asCombinator, addItemFilter, useFirstChild, }?: {
    asCombinator?: boolean;
    addItemFilter?: boolean;
    useFirstChild?: boolean;
}): string;
export {};
//# sourceMappingURL=Interact.d.ts.map