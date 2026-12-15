import type { AnimationOptions, MouseAnimationInstance, TriggerVariant } from '../types';
import { AnimationGroup } from '../AnimationGroup';
declare function getWebAnimation(target: Element | string | null, animationOptions: AnimationOptions, trigger?: Partial<TriggerVariant> & {
    element?: HTMLElement;
}, options?: Record<string, any>, ownerDocument?: Document): AnimationGroup | MouseAnimationInstance | null;
export { getWebAnimation };
//# sourceMappingURL=webAnimations.d.ts.map