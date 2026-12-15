import type { ValidationError, ValidateOptions, ValidationResult } from './types';
export declare class InteractValidationError extends Error {
    readonly errors: ValidationError[];
    constructor(errors: ValidationError[]);
}
export declare function finalize(errors: ValidationError[], options?: ValidateOptions): ValidationResult;
//# sourceMappingURL=errors.d.ts.map