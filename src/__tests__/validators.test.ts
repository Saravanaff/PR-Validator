import { parseCommitMessage } from '../parser';
import { validateConventionalFormat, validateLength, validateIssueReference } from '../validators';
import { DEFAULT_CONFIG, CommitCheckerConfig } from '../types';

describe('Validators', () => {
    describe('validateConventionalFormat', () => {
        it('should validate correct conventional commit', () => {
            const commit = parseCommitMessage('feat(auth): add login');
            const result = validateConventionalFormat(commit, DEFAULT_CONFIG);

            expect(result.valid).toBe(true);
            expect(result.errors).toHaveLength(0);
        });

        it('should reject invalid type', () => {
            const commit = parseCommitMessage('invalid(auth): add login');
            const result = validateConventionalFormat(commit, DEFAULT_CONFIG);

            expect(result.valid).toBe(false);
            expect(result.errors.length).toBeGreaterThan(0);
            expect(result.errors[0]).toContain('Invalid commit type');
        });

        it('should reject non-conventional format', () => {
            const commit = parseCommitMessage('just a message');
            const result = validateConventionalFormat(commit, DEFAULT_CONFIG);

            expect(result.valid).toBe(false);
            expect(result.errors[0]).toContain('conventional format');
        });

        it('should warn about uppercase subject', () => {
            const commit = parseCommitMessage('feat: Add feature');
            const result = validateConventionalFormat(commit, DEFAULT_CONFIG);

            expect(result.warnings.length).toBeGreaterThan(0);
            expect(result.warnings[0]).toContain('lowercase');
        });

        it('should warn about period at end', () => {
            const commit = parseCommitMessage('feat: add feature.');
            const result = validateConventionalFormat(commit, DEFAULT_CONFIG);

            expect(result.warnings.length).toBeGreaterThan(0);
            expect(result.warnings[0]).toContain('period');
        });

        it('should enforce required scope', () => {
            const config: CommitCheckerConfig = {
                ...DEFAULT_CONFIG,
                requireScope: true
            };
            const commit = parseCommitMessage('feat: add feature');
            const result = validateConventionalFormat(commit, config);

            expect(result.valid).toBe(false);
            expect(result.errors[0]).toContain('scope is required');
        });

        it('should validate allowed scopes', () => {
            const config: CommitCheckerConfig = {
                ...DEFAULT_CONFIG,
                allowedScopes: ['auth', 'api']
            };
            const commit = parseCommitMessage('feat(invalid): add feature');
            const result = validateConventionalFormat(commit, config);

            expect(result.valid).toBe(false);
            expect(result.errors[0]).toContain('Invalid scope');
        });
    });

    describe('validateLength', () => {
        it('should validate correct length', () => {
            const commit = parseCommitMessage('feat: add feature');
            const result = validateLength(commit, DEFAULT_CONFIG);

            expect(result.valid).toBe(true);
            expect(result.errors).toHaveLength(0);
        });

        it('should reject too long subject', () => {
            const longSubject = 'feat: ' + 'a'.repeat(100);
            const commit = parseCommitMessage(longSubject);
            const result = validateLength(commit, DEFAULT_CONFIG);

            expect(result.valid).toBe(false);
            expect(result.errors[0]).toContain('too long');
        });

        it('should warn about short subject', () => {
            const commit = parseCommitMessage('feat: add');
            const result = validateLength(commit, DEFAULT_CONFIG);

            expect(result.warnings.length).toBeGreaterThan(0);
            expect(result.warnings[0]).toContain('very short');
        });

        it('should validate body line length', () => {
            const message = `feat: add feature

${'a'.repeat(150)}`;
            const commit = parseCommitMessage(message);
            const result = validateLength(commit, DEFAULT_CONFIG);

            expect(result.valid).toBe(false);
            expect(result.errors[0]).toContain('Body line');
        });
    });

    describe('validateIssueReference', () => {
        it('should pass when not required', () => {
            const commit = parseCommitMessage('feat: add feature');
            const result = validateIssueReference(commit, DEFAULT_CONFIG);

            expect(result.valid).toBe(true);
        });

        it('should require issue reference when configured', () => {
            const config: CommitCheckerConfig = {
                ...DEFAULT_CONFIG,
                requireIssueReference: true
            };
            const commit = parseCommitMessage('feat: add feature');
            const result = validateIssueReference(commit, config);

            expect(result.valid).toBe(false);
            expect(result.errors[0]).toContain('reference an issue');
        });

        it('should detect GitHub issue reference', () => {
            const config: CommitCheckerConfig = {
                ...DEFAULT_CONFIG,
                requireIssueReference: true
            };
            const commit = parseCommitMessage('feat: add feature\n\nCloses #123');
            const result = validateIssueReference(commit, config);

            expect(result.valid).toBe(true);
        });

        it('should detect JIRA issue reference', () => {
            const config: CommitCheckerConfig = {
                ...DEFAULT_CONFIG,
                requireIssueReference: true
            };
            const commit = parseCommitMessage('feat: add feature\n\nPROJ-456');
            const result = validateIssueReference(commit, config);

            expect(result.valid).toBe(true);
        });
    });
});
