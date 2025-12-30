import { ParsedCommit, ValidationResult, CommitCheckerConfig } from '../types';

/**
 * Validate conventional commit format
 */
export function validateConventionalFormat(
    commit: ParsedCommit,
    config: CommitCheckerConfig
): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    // Check if type exists
    if (!commit.type) {
        errors.push('Commit message must follow conventional format: type(scope): subject');
        return { valid: false, errors, warnings };
    }

    // Check if type is allowed
    const allowedTypes = config.types || [];
    const type = config.caseSensitive ? commit.type : commit.type.toLowerCase();
    const normalizedTypes = config.caseSensitive
        ? allowedTypes
        : allowedTypes.map(t => t.toLowerCase());

    if (!normalizedTypes.includes(type)) {
        errors.push(
            `Invalid commit type "${commit.type}". Allowed types: ${allowedTypes.join(', ')}`
        );
    }

    // Check scope requirements
    if (config.requireScope && !commit.scope) {
        errors.push('Commit scope is required');
    }

    // Check if scope is allowed (if allowedScopes is defined)
    if (commit.scope && config.allowedScopes && config.allowedScopes.length > 0) {
        const scope = config.caseSensitive ? commit.scope : commit.scope.toLowerCase();
        const normalizedScopes = config.caseSensitive
            ? config.allowedScopes
            : config.allowedScopes.map(s => s.toLowerCase());

        if (!normalizedScopes.includes(scope)) {
            errors.push(
                `Invalid scope "${commit.scope}". Allowed scopes: ${config.allowedScopes.join(', ')}`
            );
        }
    }

    // Check empty scope
    if (commit.scope === '' && !config.allowEmptyScope) {
        errors.push('Empty scope is not allowed');
    }

    // Check subject exists and is not empty
    if (!commit.subject || commit.subject.trim() === '') {
        errors.push('Commit subject cannot be empty');
    }

    // Check subject doesn't start with uppercase (conventional style)
    if (commit.subject && commit.subject[0] === commit.subject[0].toUpperCase()) {
        warnings.push('Subject should start with lowercase letter');
    }

    // Check subject doesn't end with period
    if (commit.subject && commit.subject.endsWith('.')) {
        warnings.push('Subject should not end with a period');
    }

    return {
        valid: errors.length === 0,
        errors,
        warnings
    };
}
