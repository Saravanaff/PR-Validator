import { parseCommitMessage } from '../parser';

describe('parseCommitMessage', () => {
    it('should parse conventional commit with type and subject', () => {
        const message = 'feat: add new feature';
        const result = parseCommitMessage(message);

        expect(result.type).toBe('feat');
        expect(result.scope).toBeNull();
        expect(result.subject).toBe('add new feature');
        expect(result.body).toBeNull();
        expect(result.footer).toBeNull();
    });

    it('should parse conventional commit with type, scope, and subject', () => {
        const message = 'fix(auth): resolve login issue';
        const result = parseCommitMessage(message);

        expect(result.type).toBe('fix');
        expect(result.scope).toBe('auth');
        expect(result.subject).toBe('resolve login issue');
    });

    it('should parse commit with body', () => {
        const message = `feat(api): add user endpoint

This adds a new endpoint for user management.`;
        const result = parseCommitMessage(message);

        expect(result.type).toBe('feat');
        expect(result.scope).toBe('api');
        expect(result.subject).toBe('add user endpoint');
        expect(result.body).toContain('endpoint for user management');
    });

    it('should parse commit with body and footer', () => {
        const message = `fix(core): fix memory leak

Fixed memory leak in event handlers.

Closes #123`;
        const result = parseCommitMessage(message);

        expect(result.type).toBe('fix');
        expect(result.scope).toBe('core');
        expect(result.subject).toBe('fix memory leak');
        expect(result.body).toContain('memory leak');
        expect(result.footer).toContain('Closes #123');
    });

    it('should handle non-conventional commit', () => {
        const message = 'just a regular commit message';
        const result = parseCommitMessage(message);

        expect(result.type).toBeNull();
        expect(result.scope).toBeNull();
        expect(result.subject).toBe('just a regular commit message');
    });

    it('should handle empty scope', () => {
        const message = 'feat(): add feature';
        const result = parseCommitMessage(message);

        expect(result.type).toBe('feat');
        expect(result.scope).toBe('');
        expect(result.subject).toBe('add feature');
    });
});
