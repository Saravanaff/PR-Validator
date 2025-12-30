/**
 * Parsed commit message structure
 */
export interface ParsedCommit {
    type: string | null;
    scope: string | null;
    subject: string;
    body: string | null;
    footer: string | null;
    raw: string;
}

/**
 * Validation result
 */
export interface ValidationResult {
    valid: boolean;
    errors: string[];
    warnings: string[];
}

/**
 * Configuration options
 */
export interface CommitCheckerConfig {
    // Conventional commit settings
    types?: string[];
    maxSubjectLength?: number;
    maxBodyLineLength?: number;

    // Issue reference settings
    requireIssueReference?: boolean;
    issuePatterns?: string[];

    // Scope settings
    allowedScopes?: string[];
    requireScope?: boolean;

    // General settings
    allowEmptyScope?: boolean;
    caseSensitive?: boolean;
}

/**
 * Default configuration
 */
export const DEFAULT_CONFIG: CommitCheckerConfig = {
    types: [
        'feat',     // New feature
        'fix',      // Bug fix
        'docs',     // Documentation changes
        'style',    // Code style changes (formatting, etc.)
        'refactor', // Code refactoring
        'perf',     // Performance improvements
        'test',     // Adding or updating tests
        'build',    // Build system changes
        'ci',       // CI/CD changes
        'chore',    // Other changes that don't modify src or test files
        'revert'    // Revert a previous commit
    ],
    maxSubjectLength: 72,
    maxBodyLineLength: 100,
    requireIssueReference: false,
    issuePatterns: [
        '#\\d+',           // GitHub issues: #123
        '[A-Z]+-\\d+',     // JIRA: PROJ-123
    ],
    requireScope: false,
    allowEmptyScope: true,
    caseSensitive: false
};
