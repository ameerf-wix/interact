import type { Condition, Effect, ReducedMotionPolicy } from '../types';
export declare const REDUCED_MOTION_REDUCE = "__rm-reduce";
export declare const REDUCED_MOTION_NO_PREFERENCE = "__rm-no-preference";
export declare const REDUCED_MOTION_CONDITIONS: Record<string, Condition>;
type VariantOptions = {
    effects: Record<string, Effect>;
    force?: boolean;
    collapsesStagger?: boolean;
};
export declare function withReducedMotionConditions(conditions?: Record<string, Condition>): Record<string, Condition>;
export declare function getReducedMotionPolicy(...policies: (ReducedMotionPolicy | undefined)[]): ReducedMotionPolicy;
export declare function isReducedMotionVariant(effect: {
    conditions?: string[];
}): boolean;
/**
 * The effect's variants, each under its reserved media: CSS emits all of them, the runtime picks the one whose
 * media matches. When forced, only the reduced-motion outcome, unconditionally.
 */
export declare function getReducedMotionVariants<T extends object>(effect: T, policy: ReducedMotionPolicy, { effects, force, collapsesStagger }: VariantOptions): T[];
export {};
//# sourceMappingURL=reducedMotion.d.ts.map