import { z } from 'zod';
import type { SemanticIssue } from '../types';
export declare const TriggerType: z.ZodEnum<{
    viewProgress: "viewProgress";
    pointerMove: "pointerMove";
    hover: "hover";
    click: "click";
    interest: "interest";
    activate: "activate";
    viewEnter: "viewEnter";
    animationEnd: "animationEnd";
}>;
export declare const ViewEnterParams: z.ZodObject<{
    threshold: z.ZodOptional<z.ZodNumber>;
    inset: z.ZodOptional<z.ZodString>;
    useSafeViewEnter: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strict>;
export declare const PointerMoveParams: z.ZodObject<{
    hitArea: z.ZodOptional<z.ZodEnum<{
        self: "self";
        root: "root";
    }>>;
    axis: z.ZodOptional<z.ZodEnum<{
        x: "x";
        y: "y";
    }>>;
}, z.core.$strict>;
export declare const AnimationEndParams: z.ZodObject<{
    effectId: z.ZodString;
}, z.core.$strict>;
export declare const TriggerParams: z.ZodUnion<readonly [z.ZodObject<{
    threshold: z.ZodOptional<z.ZodNumber>;
    inset: z.ZodOptional<z.ZodString>;
    useSafeViewEnter: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strict>, z.ZodObject<{
    hitArea: z.ZodOptional<z.ZodEnum<{
        self: "self";
        root: "root";
    }>>;
    axis: z.ZodOptional<z.ZodEnum<{
        x: "x";
        y: "y";
    }>>;
}, z.core.$strict>, z.ZodObject<{
    effectId: z.ZodString;
}, z.core.$strict>]>;
export declare const AnimationEndInteraction: z.ZodObject<any, z.core.$catchall<z.ZodUnknown>>;
export declare const ViewEnterInteraction: z.ZodObject<any, z.core.$catchall<z.ZodUnknown>>;
export declare const ViewProgressInteraction: z.ZodObject<any, z.core.$catchall<z.ZodUnknown>>;
export declare const PointerMoveInteraction: z.ZodObject<any, z.core.$catchall<z.ZodUnknown>>;
export declare const ScrubInteraction: z.ZodDiscriminatedUnion<[z.ZodObject<any, z.core.$catchall<z.ZodUnknown>>, z.ZodObject<any, z.core.$catchall<z.ZodUnknown>>], "trigger">;
export declare const DiscreteInteraction: z.ZodObject<any, z.core.$catchall<z.ZodUnknown>>;
export declare const Interaction: z.ZodDiscriminatedUnion<[z.ZodObject<any, z.core.$catchall<z.ZodUnknown>>, z.ZodObject<any, z.core.$catchall<z.ZodUnknown>>, z.ZodObject<any, z.core.$catchall<z.ZodUnknown>>, z.ZodObject<any, z.core.$catchall<z.ZodUnknown>>, z.ZodObject<any, z.core.$catchall<z.ZodUnknown>>], "trigger">;
export declare const InteractConfigSchema: z.ZodPipe<z.ZodObject<{
    effects: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodObject<any, z.core.$catchall<z.ZodUnknown>>, z.ZodUnion<readonly [z.ZodObject<any, z.core.$catchall<z.ZodUnknown>>, z.ZodObject<any, z.core.$catchall<z.ZodUnknown>>]>, z.ZodObject<any, z.core.$catchall<z.ZodUnknown>>]>>>;
    sequences: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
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
    }, z.core.$strict>>>;
    conditions: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
        type: z.ZodEnum<{
            media: "media";
            container: "container";
            selector: "selector";
        }>;
        predicate: z.ZodString;
    }, z.core.$strict>>>;
    interactions: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<any, z.core.$catchall<z.ZodUnknown>>, z.ZodObject<any, z.core.$catchall<z.ZodUnknown>>, z.ZodObject<any, z.core.$catchall<z.ZodUnknown>>, z.ZodObject<any, z.core.$catchall<z.ZodUnknown>>, z.ZodObject<any, z.core.$catchall<z.ZodUnknown>>], "trigger">>;
}, z.core.$strict>, z.ZodTransform<{
    warnings: SemanticIssue[];
    interactions: Record<string, unknown>[];
    effects?: Record<string, Record<string, unknown>> | undefined;
    sequences?: Record<string, {
        effects: Record<string, unknown>[];
        delay?: number | undefined;
        offset?: number | undefined;
        offsetEasing?: string | ((...args: unknown[]) => unknown) | undefined;
        triggerType?: "repeat" | "alternate" | "state" | "once" | undefined;
        sequenceId?: string | undefined;
        conditions?: string[] | undefined;
        reducedMotionPolicy?: string | undefined;
    }> | undefined;
    conditions?: Record<string, {
        type: "media" | "container" | "selector";
        predicate: string;
    }> | undefined;
}, {
    interactions: Record<string, unknown>[];
    effects?: Record<string, Record<string, unknown>> | undefined;
    sequences?: Record<string, {
        effects: Record<string, unknown>[];
        delay?: number | undefined;
        offset?: number | undefined;
        offsetEasing?: string | ((...args: unknown[]) => unknown) | undefined;
        triggerType?: "repeat" | "alternate" | "state" | "once" | undefined;
        sequenceId?: string | undefined;
        conditions?: string[] | undefined;
        reducedMotionPolicy?: string | undefined;
    }> | undefined;
    conditions?: Record<string, {
        type: "media" | "container" | "selector";
        predicate: string;
    }> | undefined;
}>>;
//# sourceMappingURL=interactions.d.ts.map