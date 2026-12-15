import { cssEasings, jsEasings, jsEasingsInCSS } from './easings';
export declare function getCssUnits(unit: 'percentage' | string): string;
/**
 * Converts a CSS property name to its kebab-case form, for use in CSS text.
 * Already kebab-case names are returned as-is, and custom properties (`--*`)
 * are left untouched since they are case-sensitive.
 */
export declare function toCSSPropertyName(name: string): string;
/**
 * Converts a CSS property name to its camelCase form, for use with the Web
 * Animations API. Already camelCase names are returned as-is, and custom
 * properties (`--*`) are left untouched since they are case-sensitive.
 */
export declare function toWAAPIPropertyName(name: string): string;
/**
 * Normalizes keyframe property names to the camelCase form WAAPI expects, so
 * that both camelCase and kebab-case are valid input. Returns the same array
 * (and the same frame objects) when everything is already normalized, without
 * allocating - the common case is keyframes that are already camelCase.
 */
export declare function normalizeKeyframes<T extends Record<string, any>>(keyframes: T[]): T[];
export declare function getEasing(easing?: keyof typeof cssEasings | string): string;
export declare function cubicBezierEasing(x1: number, y1: number, x2: number, y2: number): (t: number) => number;
export declare function getJsEasing(easing?: keyof typeof jsEasings | string): ((t: number) => number) | undefined;
export declare function getJsEasingInCSS(easing?: keyof typeof jsEasingsInCSS | string): ((t: string) => string) | undefined;
//# sourceMappingURL=utils.d.ts.map