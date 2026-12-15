import type { ContextCurrentState, ContextManagerOptions, ContextShouldState, ContextType, Scene } from './types';
export declare class ContextManager {
    readonly maxContexts: number;
    readonly maxFailures: number;
    private limit;
    private records;
    private pool;
    private owners;
    private registrations;
    private reconciling;
    private reconcileAgain;
    constructor({ maxContexts, maxFailures }?: ContextManagerOptions);
    get contextLimit(): number;
    get heldContexts(): number;
    register<T extends ContextType>(id: string, scene: Scene<T>): void;
    unregister(id: string): void;
    setShouldState(id: string, should: ContextShouldState): void;
    setCurrentState(id: string, current: 'ready' | 'running'): void;
    getShouldState(id: string): ContextShouldState | undefined;
    getCurrentState(id: string): ContextCurrentState | undefined;
    private reconcile;
    private take;
    private discard;
    private acquire;
    private release;
    private handleBrowserLost;
}
export declare const contextManager: ContextManager;
//# sourceMappingURL=ContextManager.d.ts.map