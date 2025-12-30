import { cosmiconfigSync } from 'cosmiconfig';
import { CommitCheckerConfig, DEFAULT_CONFIG } from './types';

/**
 * Load configuration from file or use defaults
 */
export function loadConfig(): CommitCheckerConfig {
    const explorer = cosmiconfigSync('commitchecker');

    try {
        const result = explorer.search();

        if (result && result.config) {
            // Merge user config with defaults
            return {
                ...DEFAULT_CONFIG,
                ...result.config
            };
        }
    } catch (error) {
        console.warn('Error loading config, using defaults:', error);
    }

    return DEFAULT_CONFIG;
}
