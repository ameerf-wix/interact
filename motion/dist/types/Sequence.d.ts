import { AnimationGroup } from './AnimationGroup';
import type { IndexedGroup, SequenceOptions } from './types';
/**
 * @class Sequence
 *
 * Manages multiple AnimationGroups as a coordinated timeline with staggered delays.
 * Extends AnimationGroup to inherit the playback control API while delegating
 * to child AnimationGroup instances.
 */
export declare class Sequence extends AnimationGroup {
    animationGroups: AnimationGroup[];
    delay: number;
    offset: number;
    offsetEasing: (p: number) => number;
    sequenceId: string | undefined;
    private timingOptions;
    constructor(animationGroups: AnimationGroup[], options?: SequenceOptions);
    /**
     * Calculates stagger delay offsets for each animation group using the formula:
     *   easing(i / last) * last * offset
     * where i is the group index and last is the index of the final group.
     */
    private calculateOffsets;
    private applyOffsets;
    private getSequenceActiveDuration;
    /**
     * Inserts new AnimationGroups at specified indices, then recalculates
     * stagger offsets for all groups. Each entry specifies the target index
     * in the animationGroups array where the group should be inserted.
     */
    addGroups(entries: IndexedGroup[]): void;
    /**
     * Removes AnimationGroups that match the predicate, then recalculates
     * stagger offsets for remaining groups. Cancelled animations in removed
     * groups are returned.
     */
    removeGroups(predicate: (group: AnimationGroup) => boolean): AnimationGroup[];
    onFinish(callback: () => void): Promise<void>;
}
//# sourceMappingURL=Sequence.d.ts.map