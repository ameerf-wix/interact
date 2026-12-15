import { z } from 'zod';
export declare const SequenceConfig: z.ZodObject<{
    effects: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<any, z.core.$catchall<z.ZodUnknown>>, z.ZodObject<any, z.core.$catchall<z.ZodUnknown>>]>>;
    delay: z.ZodOptional<z.ZodNumber>;
    offset: z.ZodOptional<z.ZodNumber>;
    offsetEasing: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodCustom<(...args: unknown[]) => unknown, (...args: unknown[]) => unknown>]>>;
    triggerType: z.ZodOptional<z.ZodEnum<{
        repeat: "repeat";
        alternate: "alternate";
        state: "state";
        once: "once";
    }>>;
    sequenceId: z.ZodOptional<z.ZodString>;
    conditions: z.ZodOptional<z.ZodArray<z.ZodString>>;
    reducedMotionPolicy: z.ZodOptional<z.ZodUnion<readonly [z.ZodEnum<{
        ignore: "ignore";
        cancel: "cancel";
        collapse: "collapse";
    }>, z.ZodString]>>;
}, z.core.$strict>;
export declare const SequenceConfigRef: z.ZodObject<{
    sequenceId: z.ZodString;
    delay: z.ZodOptional<z.ZodNumber>;
    offset: z.ZodOptional<z.ZodNumber>;
    offsetEasing: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodCustom<(...args: unknown[]) => unknown, (...args: unknown[]) => unknown>]>>;
    triggerType: z.ZodOptional<z.ZodEnum<{
        repeat: "repeat";
        alternate: "alternate";
        state: "state";
        once: "once";
    }>>;
    conditions: z.ZodOptional<z.ZodArray<z.ZodString>>;
    reducedMotionPolicy: z.ZodOptional<z.ZodUnion<readonly [z.ZodEnum<{
        ignore: "ignore";
        cancel: "cancel";
        collapse: "collapse";
    }>, z.ZodString]>>;
}, z.core.$strict>;
//# sourceMappingURL=sequences.d.ts.map