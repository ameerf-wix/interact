import { z } from 'zod';
import type { SplitTextOptions, SplitTextPluginConfig, SplitTextResult, SplitType } from '@wix/splittext';
export declare const SplitTypeSchema: z.ZodEnum<{
    chars: "chars";
    words: "words";
    lines: "lines";
    sentences: "sentences";
}>;
export declare const WrapperClassConfigSchema: z.ZodObject<{
    chars: z.ZodOptional<z.ZodString>;
    words: z.ZodOptional<z.ZodString>;
    lines: z.ZodOptional<z.ZodString>;
    sentences: z.ZodOptional<z.ZodString>;
}, z.core.$strict>;
/** Serializable inline-style values (CSS property → string or number). */
export declare const CssStyleRecord: z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>>;
export declare const WrapperStyleConfigSchema: z.ZodObject<{
    chars: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>>>;
    words: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>>>;
    lines: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>>>;
    sentences: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>>>;
}, z.core.$strict>;
export declare const WrapperAttrsConfigSchema: z.ZodObject<{
    chars: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
    words: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
    lines: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
    sentences: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
}, z.core.$strict>;
export declare const SplitTextOptionsSchema: z.ZodObject<{
    type: z.ZodOptional<z.ZodCustom<SplitType | SplitType[], SplitType | SplitType[]>>;
    wrapperClass: z.ZodOptional<z.ZodCustom<string | {
        chars?: string | undefined;
        words?: string | undefined;
        lines?: string | undefined;
        sentences?: string | undefined;
    }, string | {
        chars?: string | undefined;
        words?: string | undefined;
        lines?: string | undefined;
        sentences?: string | undefined;
    }>>;
    wrapperStyle: z.ZodOptional<z.ZodCustom<Record<string, string | number> | {
        chars?: Record<string, string | number> | undefined;
        words?: Record<string, string | number> | undefined;
        lines?: Record<string, string | number> | undefined;
        sentences?: Record<string, string | number> | undefined;
    }, Record<string, string | number> | {
        chars?: Record<string, string | number> | undefined;
        words?: Record<string, string | number> | undefined;
        lines?: Record<string, string | number> | undefined;
        sentences?: Record<string, string | number> | undefined;
    }>>;
    wrapperAttrs: z.ZodOptional<z.ZodCustom<Record<string, string> | {
        chars?: Record<string, string> | undefined;
        words?: Record<string, string> | undefined;
        lines?: Record<string, string> | undefined;
        sentences?: Record<string, string> | undefined;
    }, Record<string, string> | {
        chars?: Record<string, string> | undefined;
        words?: Record<string, string> | undefined;
        lines?: Record<string, string> | undefined;
        sentences?: Record<string, string> | undefined;
    }>>;
    contentAttribute: z.ZodOptional<z.ZodEnum<{
        none: "none";
        both: "both";
        "attribute-only": "attribute-only";
    }>>;
    aria: z.ZodOptional<z.ZodEnum<{
        none: "none";
        auto: "auto";
    }>>;
    preserveText: z.ZodOptional<z.ZodBoolean>;
    segmenter: z.ZodOptional<z.ZodCustom<Intl.Segmenter | (new (locale: string, options: {
        granularity: string;
    }) => Intl.Segmenter), Intl.Segmenter | (new (locale: string, options: {
        granularity: string;
    }) => Intl.Segmenter)>>;
    bidiResolver: z.ZodOptional<z.ZodCustom<(text: string) => Array<{
        text: string;
        direction: "ltr" | "rtl";
    }>, (text: string) => Array<{
        text: string;
        direction: "ltr" | "rtl";
    }>>>;
    autoSplit: z.ZodOptional<z.ZodBoolean>;
    onSplit: z.ZodOptional<z.ZodCustom<(result: SplitTextResult) => void, (result: SplitTextResult) => void>>;
    partIndexing: z.ZodOptional<z.ZodBoolean>;
    wordGlue: z.ZodOptional<z.ZodEnum<{
        none: "none";
        adjacent: "adjacent";
    }>>;
    nested: z.ZodOptional<z.ZodUnion<readonly [z.ZodEnum<{
        flatten: "flatten";
        preserve: "preserve";
    }>, z.ZodNumber]>>;
    ignore: z.ZodOptional<z.ZodCustom<string | ((node: Node) => boolean), string | ((node: Node) => boolean)>>;
}, z.core.$strict>;
export declare const SplitTextPluginConfigSchema: z.ZodObject<{
    type: z.ZodOptional<z.ZodCustom<SplitType | SplitType[], SplitType | SplitType[]>>;
    wrapperClass: z.ZodOptional<z.ZodCustom<string | {
        chars?: string | undefined;
        words?: string | undefined;
        lines?: string | undefined;
        sentences?: string | undefined;
    }, string | {
        chars?: string | undefined;
        words?: string | undefined;
        lines?: string | undefined;
        sentences?: string | undefined;
    }>>;
    wrapperStyle: z.ZodOptional<z.ZodCustom<Record<string, string | number> | {
        chars?: Record<string, string | number> | undefined;
        words?: Record<string, string | number> | undefined;
        lines?: Record<string, string | number> | undefined;
        sentences?: Record<string, string | number> | undefined;
    }, Record<string, string | number> | {
        chars?: Record<string, string | number> | undefined;
        words?: Record<string, string | number> | undefined;
        lines?: Record<string, string | number> | undefined;
        sentences?: Record<string, string | number> | undefined;
    }>>;
    wrapperAttrs: z.ZodOptional<z.ZodCustom<Record<string, string> | {
        chars?: Record<string, string> | undefined;
        words?: Record<string, string> | undefined;
        lines?: Record<string, string> | undefined;
        sentences?: Record<string, string> | undefined;
    }, Record<string, string> | {
        chars?: Record<string, string> | undefined;
        words?: Record<string, string> | undefined;
        lines?: Record<string, string> | undefined;
        sentences?: Record<string, string> | undefined;
    }>>;
    contentAttribute: z.ZodOptional<z.ZodEnum<{
        none: "none";
        both: "both";
        "attribute-only": "attribute-only";
    }>>;
    aria: z.ZodOptional<z.ZodEnum<{
        none: "none";
        auto: "auto";
    }>>;
    preserveText: z.ZodOptional<z.ZodBoolean>;
    segmenter: z.ZodOptional<z.ZodCustom<Intl.Segmenter | (new (locale: string, options: {
        granularity: string;
    }) => Intl.Segmenter), Intl.Segmenter | (new (locale: string, options: {
        granularity: string;
    }) => Intl.Segmenter)>>;
    bidiResolver: z.ZodOptional<z.ZodCustom<(text: string) => Array<{
        text: string;
        direction: "ltr" | "rtl";
    }>, (text: string) => Array<{
        text: string;
        direction: "ltr" | "rtl";
    }>>>;
    autoSplit: z.ZodOptional<z.ZodBoolean>;
    onSplit: z.ZodOptional<z.ZodCustom<(result: SplitTextResult) => void, (result: SplitTextResult) => void>>;
    partIndexing: z.ZodOptional<z.ZodBoolean>;
    wordGlue: z.ZodOptional<z.ZodEnum<{
        none: "none";
        adjacent: "adjacent";
    }>>;
    nested: z.ZodOptional<z.ZodUnion<readonly [z.ZodEnum<{
        flatten: "flatten";
        preserve: "preserve";
    }>, z.ZodNumber]>>;
    ignore: z.ZodOptional<z.ZodCustom<string | ((node: Node) => boolean), string | ((node: Node) => boolean)>>;
    container: z.ZodString;
    hideUntilReady: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strict>;
export type SplitTextValidationError = {
    path: (string | number)[];
    message: string;
};
export type SplitTextValidationResult<T> = {
    ok: true;
    data: T;
} | {
    ok: false;
    errors: SplitTextValidationError[];
};
export declare function validateSplitTextOptions(input: unknown): SplitTextValidationResult<SplitTextOptions>;
export declare function validateSplitTextPluginConfig(input: unknown): SplitTextValidationResult<SplitTextPluginConfig>;
export declare function assertValidSplitTextOptions(input: unknown): asserts input is SplitTextOptions;
export declare function assertValidSplitTextPluginConfig(input: unknown): asserts input is SplitTextPluginConfig;
export type { SplitTextOptions, SplitTextPluginConfig, SplitType, WrapperClassConfig, WrapperStyleConfig, WrapperAttrsConfig, } from '@wix/splittext';
//# sourceMappingURL=splittext.d.ts.map