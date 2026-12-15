import { z } from 'zod';
/**
 * Prefix marking a config field as plugin config (routed to `Interact.use()` plugins at runtime).
 * MUST match `PLUGIN_FIELD_PREFIX` in `@wix/interact`. Kept as a local constant so this package
 * stays a types-only consumer of `@wix/interact` (no runtime import).
 */
export declare const PLUGIN_PREFIX = "$";
export declare function isPluginKey(key: string): boolean;
/**
 * Replacement for `.strict()` that tolerates plugin fields. Keys prefixed with `$` (e.g.
 * `$splitText`) are accepted with opaque values (validate never inspects plugin config); every
 * other unknown key is still reported as `SCHEMA_UNRECOGNIZED_KEYS`, preserving typo detection.
 */
export declare function withPluginFields<T extends z.ZodObject<any>>(schema: T): z.ZodObject<any, z.core.$catchall<z.ZodUnknown>>;
//# sourceMappingURL=plugins.d.ts.map