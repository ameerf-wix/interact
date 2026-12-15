import type { Path, SemanticIssue, AnyEffect, AnySequence, AnyInteraction } from '../types';
export declare function targetsSameElementAsSource(owner: AnyInteraction, effect: AnyEffect): boolean;
export declare function checkSameElementRetrigger(path: Path, item: AnyEffect | AnySequence, owner?: AnyInteraction): SemanticIssue[];
export declare function checkHitAreaShift(path: Path, effect: AnyEffect, owner?: AnyInteraction): SemanticIssue[];
//# sourceMappingURL=fouc.d.ts.map