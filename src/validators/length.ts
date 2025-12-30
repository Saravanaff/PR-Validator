import { ParsedCommit, ValidationResult, CommitCheckerConfig } from '../types';

/**
 * Validate commit message length constraints
 */
export function validateLength(
    commit: ParsedCommit,
    config: CommitCheckerConfig
): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    const maxSubjectLength = config.maxSubjectLength || 72;
    const maxBodyLineLength = config.maxBodyLineLength || 100;

    // Validate subject length
    if (commit.subject.length > maxSubjectLength) {
        errors.push(
            `Subject line is too long (${commit.subject.length} characters). Maximum is ${maxSubjectLength}`
        );
    }

    // Warn if subject is very short
    if (commit.subject.length < 10) {
        warnings.push('Subject line is very short. Consider adding more detail');
    }

    // Validate body line lengths
    if (commit.body) {
        const bodyLines = commit.body.split('\n');
        bodyLines.forEach((line, index) => {
            if (line.length > maxBodyLineLength) {
                errors.push(
                    `Body line ${index + 1} is too long (${line.length} characters). Maximum is ${maxBodyLineLength}`
                );
            }
        });
    }

    return {
        valid: errors.length === 0,
        errors,
        warnings
    };
}
