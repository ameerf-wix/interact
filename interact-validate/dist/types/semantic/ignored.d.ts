import type { Path, SemanticIssue, AnyEffect, AnyInteraction } from '../types';
export declare function checkListItemSelectorWithoutContainer(path: Path, node: {
    listContainer?: string;
    listItemSelector?: string;
}): SemanticIssue[];
export declare function checkRedundantSelector(path: Path, node: {
    listContainer?: string;
    listItemSelector?: string;
    selector?: string;
}): SemanticIssue[];
export declare function checkPointerAxisIgnored(path: Path, effect: AnyEffect, owner?: AnyInteraction): SemanticIssue[];
//# sourceMappingURL=ignored.d.ts.map