import { ParsedCommit, ValidationResult, CommitCheckerConfig } from '../types';

/**
 * Validate issue reference in commit message
 */
export function validateIssueReference(
    commit: ParsedCommit,
    config: CommitCheckerConfig
): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    if (!config.requireIssueReference) {
        return { valid: true, errors, warnings };
    }

    const patterns = config.issuePatterns || [];
    if (patterns.length === 0) {
        return { valid: true, errors, warnings };
    }

    // Check if any pattern matches in the entire commit message
    const fullMessage = commit.raw;
    let hasIssueReference = false;

    for (const pattern of patterns) {
        const regex = new RegExp(pattern, 'i');
        if (regex.test(fullMessage)) {
            hasIssueReference = true;
            break;
        }
    }

    if (!hasIssueReference) {
        errors.push(
            `Commit message must reference an issue. Expected patterns: ${patterns.join(', ')}`
        );
    }

    return {
        valid: errors.length === 0,
        errors,
        warnings
    };
}
