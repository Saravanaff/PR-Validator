#!/usr/bin/env node

import { readFileSync } from 'fs';
import { Command } from 'commander';
import chalk from 'chalk';
import { checkCommit } from './checker';
import { loadConfig } from './config';

const program = new Command();

program
    .name('commit-checker')
    .description('Validate Git commit messages against conventional commit standards')
    .version('1.0.0')
    .argument('[file]', 'Path to commit message file (defaults to stdin)')
    .option('-c, --config <path>', 'Path to config file')
    .action((file?: string) => {
        try {
            // Load configuration
            const config = loadConfig();

            // Read commit message
            let message: string;
            if (file) {
                message = readFileSync(file, 'utf-8');
            } else {
                // Read from stdin
                message = readFileSync(0, 'utf-8');
            }

            // Validate commit
            const result = checkCommit(message, config);

            // Display results
            console.log('\n' + chalk.bold('Commit Message Validation'));
            console.log(chalk.gray('─'.repeat(50)));

            if (result.valid) {
                console.log(chalk.green('✓ Commit message is valid!\n'));

                if (result.warnings.length > 0) {
                    console.log(chalk.yellow('⚠ Warnings:'));
                    result.warnings.forEach(warning => {
                        console.log(chalk.yellow(`  • ${warning}`));
                    });
                    console.log();
                }

                process.exit(0);
            } else {
                console.log(chalk.red('✗ Commit message is invalid!\n'));

                console.log(chalk.red('Errors:'));
                result.errors.forEach(error => {
                    console.log(chalk.red(`  • ${error}`));
                });
                console.log();

                if (result.warnings.length > 0) {
                    console.log(chalk.yellow('Warnings:'));
                    result.warnings.forEach(warning => {
                        console.log(chalk.yellow(`  • ${warning}`));
                    });
                    console.log();
                }

                console.log(chalk.gray('Example valid commit:'));
                console.log(chalk.gray('  feat(auth): add login functionality\n'));

                process.exit(1);
            }
        } catch (error) {
            console.error(chalk.red('Error:'), error);
            process.exit(1);
        }
    });

program.parse();
