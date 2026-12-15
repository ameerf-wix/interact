import { z } from 'zod';
export declare const StateActionType: z.ZodEnum<{
    add: "add";
    remove: "remove";
    toggle: "toggle";
    clear: "clear";
}>;
export declare const TimeTriggerType: z.ZodEnum<{
    repeat: "repeat";
    alternate: "alternate";
    state: "state";
    once: "once";
}>;
export declare const NamedEffect: z.ZodObject<{
    type: z.ZodString;
}, z.core.$catchall<z.ZodUnknown>>;
export declare const KeyframeEffect: z.ZodObject<{
    name: z.ZodString;
    keyframes: z.ZodArray<z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>>>;
}, z.core.$strict>;
export declare const CustomEffect: z.ZodUnion<readonly [z.ZodCustom<(...args: unknown[]) => unknown, (...args: unknown[]) => unknown>, z.ZodRecord<z.ZodString, z.ZodArray<z.ZodNumber>>, z.ZodObject<{
    x: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodArray<z.ZodNumber>>>;
    y: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodArray<z.ZodNumber>>>;
}, z.core.$strict>]>;
export declare const exactlyOne: (obj: Record<string, unknown>) => boolean;
export declare const atMostOne: (obj: Record<string, unknown>) => boolean;
export declare const EffectSource: z.ZodObject<{
    namedEffect: z.ZodOptional<z.ZodObject<{
        type: z.ZodString;
    }, z.core.$catchall<z.ZodUnknown>>>;
    keyframeEffect: z.ZodOptional<z.ZodObject<{
        name: z.ZodString;
        keyframes: z.ZodArray<z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>>>;
    }, z.core.$strict>>;
    customEffect: z.ZodOptional<z.ZodUnion<readonly [z.ZodCustom<(...args: unknown[]) => unknown, (...args: unknown[]) => unknown>, z.ZodRecord<z.ZodString, z.ZodArray<z.ZodNumber>>, z.ZodObject<{
        x: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodArray<z.ZodNumber>>>;
        y: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodArray<z.ZodNumber>>>;
    }, z.core.$strict>]>>;
}, z.core.$strict>;
export declare const StateEffect: z.ZodObject<any, z.core.$catchall<z.ZodUnknown>>;
export declare const StateEffectRef: z.ZodObject<any, z.core.$catchall<z.ZodUnknown>>;
export declare const TimeEffect: z.ZodObject<any, z.core.$catchall<z.ZodUnknown>>;
export declare const TimeEffectRef: z.ZodObject<any, z.core.$catchall<z.ZodUnknown>>;
export declare const ViewProgressEffect: z.ZodObject<any, z.core.$catchall<z.ZodUnknown>>;
export declare const ViewProgressEffectRef: z.ZodObject<any, z.core.$catchall<z.ZodUnknown>>;
export declare const PointerMoveEffect: z.ZodObject<any, z.core.$catchall<z.ZodUnknown>>;
export declare const PointerMoveEffectRef: z.ZodObject<any, z.core.$catchall<z.ZodUnknown>>;
export declare const ScrubEffect: z.ZodUnion<readonly [z.ZodObject<any, z.core.$catchall<z.ZodUnknown>>, z.ZodObject<any, z.core.$catchall<z.ZodUnknown>>]>;
export declare const ScrubEffectRef: z.ZodUnion<readonly [z.ZodObject<any, z.core.$catchall<z.ZodUnknown>>, z.ZodObject<any, z.core.$catchall<z.ZodUnknown>>]>;
export declare const Effect: z.ZodUnion<readonly [z.ZodObject<any, z.core.$catchall<z.ZodUnknown>>, z.ZodUnion<readonly [z.ZodObject<any, z.core.$catchall<z.ZodUnknown>>, z.ZodObject<any, z.core.$catchall<z.ZodUnknown>>]>, z.ZodObject<any, z.core.$catchall<z.ZodUnknown>>]>;
export declare const EffectRef: z.ZodUnion<readonly [z.ZodObject<any, z.core.$catchall<z.ZodUnknown>>, z.ZodUnion<readonly [z.ZodObject<any, z.core.$catchall<z.ZodUnknown>>, z.ZodObject<any, z.core.$catchall<z.ZodUnknown>>]>, z.ZodObject<any, z.core.$catchall<z.ZodUnknown>>]>;
//# sourceMappingURL=effects.d.ts.map