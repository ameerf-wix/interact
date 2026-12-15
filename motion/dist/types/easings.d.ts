/**
 * @file Easing functions as defined by Robert Penner.
 * @example A playground I made https://codepen.io/tombigel/pen/eYLLVRg
 */
/**
 * Linear easing function.
 * @param t - The time value (between 0 and 1).
 * @returns The eased value.
 */
export declare const linear: (t: number) => number;
/**
 * Sine-in easing function.
 * @param t - The time value (between 0 and 1).
 * @returns The eased value.
 */
export declare const sineIn: (t: number) => number;
/**
 * Sine-out easing function.
 * @param t - The time value (between 0 and 1).
 * @returns The eased value.
 */
export declare const sineOut: (t: number) => number;
/**
 * Sine-in-out easing function.
 * @param t - The time value (between 0 and 1).
 * @returns The eased value.
 */
export declare const sineInOut: (t: number) => number;
/**
 * Quadratic-in easing function.
 * @param t - The time value (between 0 and 1).
 * @returns The eased value.
 */
export declare const quadIn: (t: number) => number;
/**
 * Quadratic-out easing function.
 * @param t - The time value (between 0 and 1).
 * @returns The eased value.
 */
export declare const quadOut: (t: number) => number;
/**
 * Quadratic-in-out easing function.
 * @param t - The time value (between 0 and 1).
 * @returns The eased value.
 */
export declare const quadInOut: (t: number) => number;
/**
 * Cubic-in easing function.
 * @param t - The time value (between 0 and 1).
 * @returns The eased value.
 */
export declare const cubicIn: (t: number) => number;
/**
 * Cubic-out easing function.
 * @param t - The time value (between 0 and 1).
 * @returns The eased value.
 */
export declare const cubicOut: (t: number) => number;
/**
 * Cubic-in-out easing function.
 * @param t - The time value (between 0 and 1).
 * @returns The eased value.
 */
export declare const cubicInOut: (t: number) => number;
/**
 * Quartic-in easing function.
 * @param t - The time value (between 0 and 1).
 * @returns The eased value.
 */
export declare const quartIn: (t: number) => number;
/**
 * Quartic-out easing function.
 * @param t - The time value (between 0 and 1).
 * @returns The eased value.
 */
export declare const quartOut: (t: number) => number;
/**
 * Quartic-in-out easing function.
 * @param t - The time value (between 0 and 1).
 * @returns The eased value.
 */
export declare const quartInOut: (t: number) => number;
/**
 * Quintic-in easing function.
 * @param t - The time value (between 0 and 1).
 * @returns The eased value.
 */
export declare const quintIn: (t: number) => number;
/**
 * Quintic-out easing function.
 * @param t - The time value (between 0 and 1).
 * @returns The eased value.
 */
export declare const quintOut: (t: number) => number;
/**
 * Quintic-in-out easing function.
 * @param t - The time value (between 0 and 1).
 * @returns The eased value.
 */
export declare const quintInOut: (t: number) => number;
/**
 * Exponential-in easing function.
 * @param t - The time value (between 0 and 1).
 * @returns The eased value.
 */
export declare const expoIn: (t: number) => number;
/**
 * Exponential-out easing function.
 * @param t - The time value (between 0 and 1).
 * @returns The eased value.
 */
export declare const expoOut: (t: number) => number;
/**
 * Exponential-in-out easing function.
 * @param t - The time value (between 0 and 1).
 * @returns The eased value.
 */
export declare const expoInOut: (t: number) => number;
/**
 * Circular-in easing function.
 * @param t - The time value (between 0 and 1).
 * @returns The eased value.
 */
export declare const circIn: (t: number) => number;
/**
 * Circular-out easing function.
 * @param t - The time value (between 0 and 1).
 * @returns The eased value.
 */
export declare const circOut: (t: number) => number;
/**
 * Circular-in-out easing function.
 * @param t - The time value (between 0 and 1).
 * @returns The eased value.
 */
export declare const circInOut: (t: number) => number;
/**
 * Back-in easing function.
 * @param t - The time value (between 0 and 1).
 * @returns The eased value.
 */
export declare const backIn: (t: number) => number;
/**
 * Back-out easing function.
 * @param t - The time value (between 0 and 1).
 * @returns The eased value.
 */
export declare const backOut: (t: number) => number;
/**
 * Back-in-out easing function.
 * @param t - The time value (between 0 and 1).
 * @param k - The back factor (optional, default is 1.70158 * 1.525).
 * @returns The eased value.
 */
export declare const backInOut: (t: number, k?: number) => number;
export declare const jsEasings: {
    linear: (t: number) => number;
    sineIn: (t: number) => number;
    sineOut: (t: number) => number;
    sineInOut: (t: number) => number;
    quadIn: (t: number) => number;
    quadOut: (t: number) => number;
    quadInOut: (t: number) => number;
    cubicIn: (t: number) => number;
    cubicOut: (t: number) => number;
    cubicInOut: (t: number) => number;
    quartIn: (t: number) => number;
    quartOut: (t: number) => number;
    quartInOut: (t: number) => number;
    quintIn: (t: number) => number;
    quintOut: (t: number) => number;
    quintInOut: (t: number) => number;
    expoIn: (t: number) => number;
    expoOut: (t: number) => number;
    expoInOut: (t: number) => number;
    circIn: (t: number) => number;
    circOut: (t: number) => number;
    circInOut: (t: number) => number;
    backIn: (t: number) => number;
    backOut: (t: number) => number;
    backInOut: (t: number, k?: number) => number;
};
export declare const cubicBezierCalc: (t: string, x1: number, y1: number, x2: number, y2: number) => string;
export declare const jsEasingsInCSS: {
    linear: (t: string) => string;
    ease: (t: string) => string;
    easeIn: (t: string) => string;
    easeOut: (t: string) => string;
    easeInOut: (t: string) => string;
    sineIn: (t: string) => string;
    sineOut: (t: string) => string;
    sineInOut: (t: string) => string;
    quadIn: (t: string) => string;
    quadOut: (t: string) => string;
    quadInOut: (t: string) => string;
    cubicIn: (t: string) => string;
    cubicOut: (t: string) => string;
    cubicInOut: (t: string) => string;
    quartIn: (t: string) => string;
    quartOut: (t: string) => string;
    quartInOut: (t: string) => string;
    quintIn: (t: string) => string;
    quintOut: (t: string) => string;
    quintInOut: (t: string) => string;
    expoIn: (t: string) => string;
    expoOut: (t: string) => string;
    expoInOut: (t: string) => string;
    circIn: (t: string) => string;
    circOut: (t: string) => string;
    circInOut: (t: string) => string;
    backIn: (t: string) => string;
    backOut: (t: string) => string;
    backInOut: (t: string) => string;
};
/**
 * CSS cubic-bezier easings based on PostCSS Easings
 */
export declare const cssEasings: {
    readonly linear: "linear";
    readonly ease: "ease";
    readonly easeIn: "ease-in";
    readonly easeOut: "ease-out";
    readonly easeInOut: "ease-in-out";
    readonly sineIn: "cubic-bezier(0.47, 0, 0.745, 0.715)";
    readonly sineOut: "cubic-bezier(0.39, 0.575, 0.565, 1)";
    readonly sineInOut: "cubic-bezier(0.445, 0.05, 0.55, 0.95)";
    readonly quadIn: "cubic-bezier(0.55, 0.085, 0.68, 0.53)";
    readonly quadOut: "cubic-bezier(0.25, 0.46, 0.45, 0.94)";
    readonly quadInOut: "cubic-bezier(0.455, 0.03, 0.515, 0.955)";
    readonly cubicIn: "cubic-bezier(0.55, 0.055, 0.675, 0.19)";
    readonly cubicOut: "cubic-bezier(0.215, 0.61, 0.355, 1)";
    readonly cubicInOut: "cubic-bezier(0.645, 0.045, 0.355, 1)";
    readonly quartIn: "cubic-bezier(0.895, 0.03, 0.685, 0.22)";
    readonly quartOut: "cubic-bezier(0.165, 0.84, 0.44, 1)";
    readonly quartInOut: "cubic-bezier(0.77, 0, 0.175, 1)";
    readonly quintIn: "cubic-bezier(0.755, 0.05, 0.855, 0.06)";
    readonly quintOut: "cubic-bezier(0.23, 1, 0.32, 1)";
    readonly quintInOut: "cubic-bezier(0.86, 0, 0.07, 1)";
    readonly expoIn: "cubic-bezier(0.95, 0.05, 0.795, 0.035)";
    readonly expoOut: "cubic-bezier(0.19, 1, 0.22, 1)";
    readonly expoInOut: "cubic-bezier(1, 0, 0, 1)";
    readonly circIn: "cubic-bezier(0.6, 0.04, 0.98, 0.335)";
    readonly circOut: "cubic-bezier(0.075, 0.82, 0.165, 1)";
    readonly circInOut: "cubic-bezier(0.785, 0.135, 0.15, 0.86)";
    readonly backIn: "cubic-bezier(0.6, -0.28, 0.735, 0.045)";
    readonly backOut: "cubic-bezier(0.175, 0.885, 0.32, 1.275)";
    readonly backInOut: "cubic-bezier(0.68, -0.55, 0.265, 1.55)";
};
//# sourceMappingURL=easings.d.ts.map