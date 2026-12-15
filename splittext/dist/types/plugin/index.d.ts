/**
 * Interact plugin bridge for `@wix/splittext` — ships from `@wix/splittext/plugin`.
 *
 * Lets `@wix/splittext` be driven declaratively through an `@wix/interact` config's `$splitText`
 * field, so apps can reuse the adapter instead of copy-pasting it.
 *
 * IMPORTANT: this module does NOT import `@wix/interact` — the two packages stay fully decoupled.
 * The callbacks below are typed against the minimal *structural* shapes Interact relies on, so
 * they are assignable to Interact's `InteractPlugin` / `InteractPluginStyleGenerator` without a
 * dependency on it. A consumer that also has `@wix/interact` "resolves the typing" on its side:
 * it ties the `$splitText` config value to {@link SplitTextPluginConfig} via declaration merging
 * on `InteractPluginConfigMap` (see the demo's `plugins/splitText.ts`).
 */
import type { SplitTextPluginConfig } from '../types';
import { splitTextPluginSchema } from './schema';
export type { SplitTextPluginConfig };
export { splitTextPluginSchema };
/**
 * Minimal structural mirror of the runtime context Interact passes to a plugin (a subset of
 * Interact's `InteractPluginContext`). Only `root` is read here; typing it as a subset keeps
 * {@link splitTextPlugin} assignable to `InteractPlugin` without importing `@wix/interact`.
 */
type PluginContext = {
    root: HTMLElement;
};
/**
 * Minimal structural mirror of the CSS rule Interact's `generate()` expects back from a style
 * generator — matches `Pick<CSSRuleData, 'declarations' | 'selectorSuffix'>`. Kept local so this
 * module stays free of `@wix/interact`.
 */
type PluginStyleRule = {
    declarations: {
        name: string;
        value: string | number;
    }[];
    selectorSuffix?: string;
};
/**
 * Runtime adapter that lets `@wix/splittext` be driven through an InteractConfig `$splitText` field.
 *
 * Register once, before `Interact.create()`:
 *
 * ```ts
 * import { Interact } from '@wix/interact';
 * import { splitTextPlugin } from '@wix/splittext/plugin';
 * Interact.use('splitText', splitTextPlugin);
 * ```
 *
 * It carries the JSON Schema of the value as `schema` ({@link splitTextPluginSchema}), so
 * `@wix/interact-validate` validates `$splitText` fields once the plugin is registered.
 */
export declare const splitTextPlugin: ((value: unknown, { root }: PluginContext) => void | (() => void)) & {
    schema: {
        [keyword: string]: unknown;
    };
};
/**
 * Build-time (SSR) styling for `$splitText`, passed to `generate()` — NOT the same callback as the
 * runtime `splitTextPlugin` above. When `hideUntilReady` is set, hides the container until the
 * runtime plugin has split it, preventing a flash of un-split text before the animation.
 *
 * ```ts
 * import { generate } from '@wix/interact';
 * import { splitTextStyle } from '@wix/splittext/plugin';
 * const css = generate(config, { plugins: { splitText: splitTextStyle } });
 * ```
 */
export declare const splitTextStyle: (value: unknown) => PluginStyleRule[];
//# sourceMappingURL=index.d.ts.map