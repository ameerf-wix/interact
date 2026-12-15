import type { InteractConfig, CSSRuleData, GenerateOptions } from '../types';
export declare const DEFAULT_INITIAL: ({
    name: string;
    value: string;
    important?: undefined;
} | {
    name: string;
    value: string;
    important: boolean;
})[];
export declare function getFallbackId(type: 'trigger' | 'eff' | 'seq', indices: number[], configIndex?: number): string;
export declare function getSlotKey(interactionIndex: number, effectIndex: number, sequenceIndex?: number): string;
/**
 * Keyframes are shared between effects and parameterized by custom properties on their target, so effects that
 * write different animation list entries of a target (they play together) need their own names when theirs collide:
 * each entry takes the first slot free of the names of the target's other entries, and its effects' names are
 * suffixed by it. Effects of the same entry cascade over each other, so they share its slot.
 * Slots are chosen before any CSS is written, since a later effect of an entry can collide with an entry created
 * after its first one. Uses the same traversal as generate(), so the runtime finds an effect's animations by its
 * position.
 *
 * @returns the suffix of every effect not in the first slot, by its slot key (see getSlotKey)
 */
export declare function getKeyframeSlots(config: InteractConfig, options?: Pick<GenerateOptions, 'configIndex' | 'forceReducedMotion' | 'reducedMotionPolicy'>): Map<string, string>;
export declare function _generate(config: InteractConfig, options?: boolean | GenerateOptions): {
    cssRules: CSSRuleData[];
    listsRule: string;
    keyframes: Map<string, Keyframe[]>;
    atProperty: string[];
    timelineScopeRule: string;
};
/**
 * Generates CSS for animations from an InteractConfig.
 *
 * @param config - The interact configuration containing effects and interactions
 * @param options - Either a {@link GenerateOptions} bag or — for backwards compatibility — a bare
 *   boolean used as `useFirstChild`:
 *
 *   - `useFirstChild` - Whether to use the first child selector (default: true)
 *   - `plugins` - Optional map of plugin name → SSR style generator. For every `$<name>` field in
 *       the config, the matching generator is called with the field's (opaque) value and a context;
 *       its returned CSS is appended. Used e.g. to hide pre-split text for FOUC prevention.
 *       Interact never inspects the field value — mirroring `create()`/`use()`.
 *   - `configIndex` - The config's index among the configs on the page, when there are several (see
 *       {@link GenerateOptions})
 *
 * @returns string containing all of the CSS rules needed for time-based animations
 */
export declare function generate(config: InteractConfig, options?: boolean | GenerateOptions): string;
//# sourceMappingURL=css.d.ts.map