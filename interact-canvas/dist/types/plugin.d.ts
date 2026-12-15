import { type ContextManager } from './ContextManager';
import type { CanvasEffect } from './types';
export declare const SCENE_EVENT = "interact:scene";
export declare const registerCanvasEffects: (definitions: Record<string, CanvasEffect>) => void;
type PluginContext = {
    root: HTMLElement;
};
export declare const createCanvasPlugin: (manager?: ContextManager) => ((value: unknown, { root }: PluginContext) => void | (() => void) | Promise<void>) & {
    schema: {
        [keyword: string]: unknown;
    };
};
export declare const canvasPlugin: ((value: unknown, { root }: PluginContext) => void | (() => void) | Promise<void>) & {
    schema: {
        [keyword: string]: unknown;
    };
};
export {};
//# sourceMappingURL=plugin.d.ts.map