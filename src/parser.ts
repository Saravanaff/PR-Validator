import { ParsedCommit } from './types';

/**
 * Parse a commit message into structured components
 * Supports conventional commit format: type(scope): subject
 */
export function parseCommitMessage(message: string): ParsedCommit {
    const raw = message.trim();
    const lines = raw.split('\n');
    const firstLine = lines[0] || '';

    // Conventional commit regex: type(scope): subject
    const conventionalRegex = /^(\w+)(?:\(([^)]*)\))?:\s*(.+)$/;
    const match = firstLine.match(conventionalRegex);

    let type: string | null = null;
    let scope: string | null = null;
    let subject: string = firstLine;

    if (match) {
        type = match[1];
        // Preserve empty string for empty scope, otherwise null if no parentheses
        scope = match[2] !== undefined ? match[2] : null;
        subject = match[3];
    }

    // Extract body and footer
    let body: string | null = null;
    let footer: string | null = null;

    if (lines.length > 1) {
        // Skip the first line (subject) and any immediately following empty lines
        let startIdx = 1;
        while (startIdx < lines.length && lines[startIdx].trim() === '') {
            startIdx++;
        }

        if (startIdx < lines.length) {
            // Find the next blank line that separates body from footer
            let blankLineIndex = -1;
            for (let i = startIdx; i < lines.length; i++) {
                if (lines[i].trim() === '') {
                    blankLineIndex = i;
                    break;
                }
            }

            if (blankLineIndex > startIdx) {
                // Body is from startIdx to blank line
                const bodyLines = lines.slice(startIdx, blankLineIndex);
                body = bodyLines.join('\n');

                // Footer is after blank line
                const footerLines = lines.slice(blankLineIndex + 1).filter(l => l.trim());
                if (footerLines.length > 0) {
                    footer = footerLines.join('\n');
                }
            } else {
                // No blank line separator, everything is body
                const bodyLines = lines.slice(startIdx);
                body = bodyLines.join('\n');
            }
        }
    }

    return {
        type,
        scope,
        subject,
        body,
        footer,
        raw
    };
}
