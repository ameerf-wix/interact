import { z } from 'zod';
export declare const ReducedMotionMode: z.ZodEnum<{
    ignore: "ignore";
    cancel: "cancel";
    collapse: "collapse";
}>;
export declare const ReducedMotionPolicy: z.ZodUnion<readonly [z.ZodEnum<{
    ignore: "ignore";
    cancel: "cancel";
    collapse: "collapse";
}>, z.ZodString]>;
export declare const Keyframe: z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>>;
export declare const LengthPercentage: z.ZodObject<{
    value: z.ZodNumber;
    unit: z.ZodEnum<{
        px: "px";
        em: "em";
        rem: "rem";
        vh: "vh";
        vw: "vw";
        vmin: "vmin";
        vmax: "vmax";
        percentage: "percentage";
    }>;
}, z.core.$strict>;
export declare const RangeOffset: z.ZodObject<{
    name: z.ZodOptional<z.ZodEnum<{
        entry: "entry";
        exit: "exit";
        contain: "contain";
        cover: "cover";
        "entry-crossing": "entry-crossing";
        "exit-crossing": "exit-crossing";
    }>>;
    offset: z.ZodOptional<z.ZodObject<{
        value: z.ZodNumber;
        unit: z.ZodEnum<{
            px: "px";
            em: "em";
            rem: "rem";
            vh: "vh";
            vw: "vw";
            vmin: "vmin";
            vmax: "vmax";
            percentage: "percentage";
        }>;
    }, z.core.$strict>>;
}, z.core.$strict>;
export declare const Condition: z.ZodObject<{
    type: z.ZodEnum<{
        media: "media";
        container: "container";
        selector: "selector";
    }>;
    predicate: z.ZodString;
}, z.core.$strict>;
//# sourceMappingURL=primitives.d.ts.map