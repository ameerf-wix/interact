/**
 * JSON Schema of the `$canvas` value ({@link CanvasSceneConfig}), carried by the plugins
 * `createCanvasPlugin()` returns (as `schema`), so `@wix/interact-validate` validates `$canvas`
 * fields once the plugin is registered with `Interact.use('canvas', canvasPlugin)`.
 *
 * Plain data, no validator dependency, limited to the keywords `zod`'s `z.fromJSONSchema` converts.
 * It checks the shape only: whether `effect` is a registered canvas effect, whether `container`
 * matches an element and what `params` an effect reads are not described here.
 */
type JSONSchema = {
    [keyword: string]: unknown;
};
export declare const canvasPluginSchema: JSONSchema;
export {};
//# sourceMappingURL=schema.d.ts.map