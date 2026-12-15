import type { Interaction, ElementIdentifier, TimeAnimationTriggerType } from '../types';
export declare function _processKeysForInterpolation(key: string): string[];
export declare function getInterpolatedKey(template: string, key: string): string;
export declare function shouldUseInitial(interaction: Interaction, effect: ElementIdentifier & {
    triggerType: TimeAnimationTriggerType;
}): boolean;
export declare function getElementHash(elementIdentifier: ElementIdentifier): string;
//# sourceMappingURL=utilities.d.ts.map