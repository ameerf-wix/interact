import type { AnyConfig, AnyEffect, AnyInteraction, AnySequence, Path, SemanticIssue } from '../types';
export declare function checkReducedMotionErrors(config: AnyConfig, path: Path, effect: AnyEffect, isTopLevel: boolean, owner?: AnyInteraction, sequence?: AnySequence): SemanticIssue[];
export declare function createReducedMotionWarnings(config: AnyConfig): {
    onInteraction: (path: Path, interaction: AnyInteraction) => SemanticIssue[];
    onEffect: (path: Path, effect: AnyEffect, isTopLevel: boolean, owner?: AnyInteraction, sequence?: AnySequence) => SemanticIssue[];
    onSequence: (path: Path, sequence: AnySequence, isTopLevel: boolean, owner?: AnyInteraction) => SemanticIssue[];
};
//# sourceMappingURL=reducedMotion.d.ts.map