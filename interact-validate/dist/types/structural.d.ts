import type { InteractConfig } from '@wix/interact';
import type { ValidationError, ValidateOptions, ValidationResult } from './types';
export declare function validateStructural(input: unknown): {
    ok: boolean;
    parsed?: InteractConfig;
    errors: ValidationError[];
};
export declare function validateInteractConfig(input: unknown, options?: ValidateOptions): ValidationResult;
export declare function assertValidInteractConfig(input: unknown): asserts input is InteractConfig;
//# sourceMappingURL=structural.d.ts.map