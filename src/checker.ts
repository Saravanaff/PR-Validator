import { parseCommitMessage } from './parser';
import { validateConventionalFormat, validateLength, validateIssueReference } from './validators';
import { CommitCheckerConfig, ValidationResult } from './types';

/**
 * Main commit checker - orchestrates all validations
 */
export function checkCommit(message: string, config: CommitCheckerConfig): ValidationResult {
    const commit = parseCommitMessage(message);

    const allErrors: string[] = [];
    const allWarnings: string[] = [];

    // Run all validators
    const validators = [
        validateConventionalFormat,
        validateLength,
        validateIssueReference
    ];

    for (const validator of validators) {
        const result = validator(commit, config);
        allErrors.push(...result.errors);
        allWarnings.push(...result.warnings);
    }

    return {
        valid: allErrors.length === 0,
        errors: allErrors,
        warnings: allWarnings
    };
}
