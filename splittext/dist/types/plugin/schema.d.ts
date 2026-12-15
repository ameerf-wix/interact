/**
 * JSON Schema of the `$splitText` value ({@link SplitTextPluginConfig}), carried by
 * `splitTextPlugin.schema` so `@wix/interact-validate` can validate `$splitText` fields once the
 * plugin is registered with `Interact.use('splitText', splitTextPlugin)`.
 *
 * Plain data, no validator dependency. It sticks to the keywords `zod`'s `z.fromJSONSchema`
 * converts: no `if`/`then`, and `minItems`/`maxItems` only next to `items`.
 *
 * It does not encode that a multi-type split (an array of 2+ types) cannot use `nested` 'preserve'
 * or a depth: that rule spans two fields, and expressing it with `allOf` would make zod drop the
 * unknown-property check. `splitText()` throws a descriptive error for it at runtime.
 *
 * Function-valued options (`segmenter`, `bidiResolver`, `onSplit`, a predicate `ignore`) cannot be
 * described in JSON Schema; they are declared so they are not reported as unknown, but their
 * values are not checked.
 */
type JSONSchema = {
    [keyword: string]: unknown;
};
export declare const splitTextPluginSchema: JSONSchema;
export {};
//# sourceMappingURL=schema.d.ts.map