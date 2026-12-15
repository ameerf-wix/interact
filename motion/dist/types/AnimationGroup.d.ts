import { AnimationGroupOptions, RangeOffset } from './types';
/**
 * @class AnimationGroup
 *
 * A wrapper object for simulating a GroupEffect and managing multiple animations.
 * See: https://www.w3.org/TR/web-animations-2/#grouping-and-synchronization
 */
export declare class AnimationGroup {
    animations: (Animation & {
        start?: RangeOffset;
        end?: RangeOffset;
    })[];
    options?: AnimationGroupOptions;
    ready: Promise<void>;
    isCSS: boolean;
    longestAnimation: Animation;
    constructor(animations: Animation[], options?: AnimationGroupOptions);
    _getAnimationWithLongestEndTime(): Animation & {
        start?: RangeOffset;
        end?: RangeOffset;
    };
    getProgress(): number;
    play(callback?: () => void): Promise<void>;
    pause(): void;
    reverse(callback?: () => void): Promise<void>;
    progress(p: number): void;
    cancel(): void;
    setPlaybackRate(rate: number): void;
    onFinish(callback: () => void): Promise<void>;
    onAbort(callback: () => void): Promise<void>;
    get finished(): Promise<Animation[]>;
    get playState(): AnimationPlayState;
    hasAnimationName(name: string): boolean;
    hasAnimationId(id: string): boolean;
    getTimingOptions(): {
        delay: number;
        duration: number;
        iterations: number;
    }[];
}
//# sourceMappingURL=AnimationGroup.d.ts.map