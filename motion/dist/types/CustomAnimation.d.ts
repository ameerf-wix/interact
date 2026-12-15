/**
 * @class CustomAnimation
 *
 * A wrapper object for Animation that mimics the same interface but implements CustomEffect that runs JS code instead of KeyframeEffect.
 * The class is implemented by holding an inner Animation object instead of inheritance due to some browsers not allowing extension of built-in objects.
 */
export declare class CustomAnimation {
    _animation: Animation;
    customEffect: (progress: number | null) => void;
    progress: number | null;
    _tickCbId: number | null;
    constructor(customEffect: (element: Element | null, progress: number | null) => void, target: Element | null, effectOptions: KeyframeEffectOptions, timingOptions: {
        timeline?: AnimationTimeline | null;
    });
    private _update;
    private _startTicking;
    private _stopTicking;
    private _tick;
    get currentTime(): CSSNumberish | null;
    set currentTime(time: CSSNumberish | null);
    get startTime(): CSSNumberish | null;
    set startTime(time: CSSNumberish | null);
    get rangeStart(): unknown;
    set rangeStart(range: unknown);
    get rangeEnd(): unknown;
    set rangeEnd(range: unknown);
    get playbackRate(): number;
    set playbackRate(speed: number);
    get id(): string;
    set id(uid: string);
    get effect(): AnimationEffect | null;
    set effect(e: AnimationEffect | null);
    get timeline(): AnimationTimeline | null;
    set timeline(tl: AnimationTimeline | null);
    get finished(): Promise<Animation>;
    get pending(): boolean;
    get playState(): AnimationPlayState;
    get ready(): Promise<Animation>;
    get replaceState(): AnimationReplaceState;
    get oncancel(): ((this: Animation, ev: AnimationPlaybackEvent) => any) | null;
    set oncancel(cb: ((this: Animation, ev: AnimationPlaybackEvent) => any) | null);
    get onfinish(): ((this: Animation, ev: AnimationPlaybackEvent) => any) | null;
    set onfinish(cb: ((this: Animation, ev: AnimationPlaybackEvent) => any) | null);
    get onremove(): ((this: Animation, ev: AnimationPlaybackEvent) => any) | null;
    set onremove(cb: ((this: Animation, ev: AnimationPlaybackEvent) => any) | null);
    play(): void;
    pause(): void;
    cancel(): void;
    commitStyles(): void;
    finish(): void;
    persist(): void;
    reverse(): void;
    updatePlaybackRate(playbackRate: number): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions): void;
    removeEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions): void;
    dispatchEvent(event: Event): boolean;
}
//# sourceMappingURL=CustomAnimation.d.ts.map