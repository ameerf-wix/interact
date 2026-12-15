import type { CanvasEffect } from './types';
type KamposEffectInstance = Record<string, unknown>;
type KamposEffectFactory = (...params: never[]) => KamposEffectInstance;
type KamposMedia = HTMLImageElement | HTMLVideoElement;
type KamposInstance = {
    setSource(source: {
        media: KamposMedia;
        width: number;
        height: number;
    }): void;
    draw(): void;
    destroy(): void;
};
export type KamposModule = {
    Kampos: new (config: {
        target: HTMLCanvasElement;
        effects: KamposEffectInstance[];
        noSource?: boolean;
    }) => KamposInstance;
    effects: Record<string, KamposEffectFactory>;
    utilities?: Record<string, KamposEffectFactory>;
    noise: Record<string, string>;
};
export type KamposEffectStep = {
    name: string;
    id?: string;
    params?: Record<string, unknown>;
};
export type KamposSceneDefinition = {
    effects: KamposEffectStep[];
    bindings?: Record<string, string>;
};
export declare const createKamposEffects: (kampos: KamposModule, definitions: Record<string, KamposSceneDefinition>) => Record<string, CanvasEffect<"webgl">>;
export {};
//# sourceMappingURL=kampos.d.ts.map