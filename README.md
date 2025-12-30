# Git Commit Checker

A TypeScript-based tool to validate Git commit messages against conventional commit standards. Ensure your team follows consistent commit message conventions with automated validation.

## Features

✅ **Conventional Commits Validation** - Enforces the [Conventional Commits](https://www.conventionalcommits.org/) format  
✅ **Customizable Rules** - Configure allowed types, scopes, and validation rules  
✅ **Length Validation** - Ensures subject and body lines stay within limits  
✅ **Issue Reference Checking** - Optionally require GitHub/JIRA issue references  
✅ **Git Hook Integration** - Automatically validate commits before they're created  
✅ **CLI Tool** - Standalone command-line interface for manual validation  
✅ **Colored Output** - User-friendly error messages with syntax highlighting  
✅ **PR Validation** - Automatically reject Pull Requests with invalid commits  
✅ **CI/CD Integration** - GitHub Actions workflows included  

## Installation

```bash
# Clone the repository
git clone <repository-url>
cd commit-checker

# Install dependencies
npm install

# Build the project
npm run build

# Install Git hook (optional)
npm run install-hook
```

## 🚀 Quick Start for Teams

### For Team Members (Local Validation)
```bash
npm install
npm run build
npm run install-hook  # Prevents invalid commits locally
```

### For Repository Admins (PR Validation)
**Automatically reject PRs with invalid commits:**

1. Push the included GitHub Actions workflows
2. Enable branch protection (see [SETUP_GUIDE.md](SETUP_GUIDE.md))
3. Done! PRs with invalid commits will be **automatically blocked**

📖 **Full setup guide:** [SETUP_GUIDE.md](SETUP_GUIDE.md)

## Usage

### As a Git Hook

After running `npm run install-hook`, the checker will automatically validate all commit messages:

```bash
git commit -m "feat(auth): add login functionality"
# ✓ Commit message is valid!

git commit -m "bad commit message"
# ✗ Commit message is invalid!
# Errors:
#   • Commit message must follow conventional format: type(scope): subject
```

### As a CLI Tool

Validate commit messages manually:

```bash
# From stdin
echo "feat(auth): add login" | npm run check

# From a file
npm run check -- path/to/commit-message.txt

# Using the built binary
node dist/cli.js path/to/commit-message.txt
```

### Programmatic Usage

```typescript
import { checkCommit, loadConfig } from 'git-commit-checker';

const config = loadConfig();
const result = checkCommit('feat(auth): add login', config);

if (result.valid) {
  console.log('Valid commit!');
} else {
  console.log('Errors:', result.errors);
}
```

## Configuration

Create a `.commitcheckerrc` file in your project root (JSON format):

```json
{
  "types": ["feat", "fix", "docs", "style", "refactor", "test", "chore"],
  "maxSubjectLength": 72,
  "maxBodyLineLength": 100,
  "requireIssueReference": false,
  "issuePatterns": ["#\\d+", "[A-Z]+-\\d+"],
  "allowedScopes": [],
  "requireScope": false,
  "allowEmptyScope": true,
  "caseSensitive": false
}
```

### Configuration Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `types` | `string[]` | See below | Allowed commit types |
| `maxSubjectLength` | `number` | `72` | Maximum subject line length |
| `maxBodyLineLength` | `number` | `100` | Maximum body line length |
| `requireIssueReference` | `boolean` | `false` | Require issue reference in commit |
| `issuePatterns` | `string[]` | `["#\\d+", "[A-Z]+-\\d+"]` | Regex patterns for issue references |
| `allowedScopes` | `string[]` | `[]` | Allowed scopes (empty = any) |
| `requireScope` | `boolean` | `false` | Require scope in commit |
| `allowEmptyScope` | `boolean` | `true` | Allow empty scope like `feat():` |
| `caseSensitive` | `boolean` | `false` | Case-sensitive type/scope matching |

**Default Types:**
- `feat` - New feature
- `fix` - Bug fix
- `docs` - Documentation changes
- `style` - Code style changes (formatting)
- `refactor` - Code refactoring
- `perf` - Performance improvements
- `test` - Adding or updating tests
- `build` - Build system changes
- `ci` - CI/CD changes
- `chore` - Other changes
- `revert` - Revert a previous commit

## Examples

### Valid Commits ✅

```
feat(auth): add login functionality
fix(api): resolve timeout issue
docs: update README with examples
style(ui): format button component
refactor(core): simplify validation logic
test(parser): add edge case tests
chore: update dependencies
```

### Invalid Commits ❌

```
Add new feature
# Missing type and conventional format

FEAT: add feature
# Type should be lowercase (by default)

feat add feature
# Missing colon separator

feat(auth): This is a very long subject line that exceeds the maximum allowed length of 72 characters
# Subject too long

invalid(auth): add feature
# Invalid commit type
```

## Development

```bash
# Install dependencies
npm install

# Build the project
npm run build

# Run tests
npm test

# Watch mode for development
npm run dev
```

## Testing

The project includes comprehensive unit tests:

```bash
npm test
```

Tests cover:
- Commit message parsing
- Conventional format validation
- Length validation
- Issue reference validation
- Edge cases and error handling

## Uninstalling the Git Hook

To remove the Git hook:

```bash
rm .git/hooks/commit-msg
```

## License

MIT

## Contributing

Contributions are welcome! Please ensure:
1. All tests pass (`npm test`)
2. Code follows TypeScript best practices
3. Commit messages follow conventional commit format (dogfooding!)

## Credits

Built with:
- [TypeScript](https://www.typescriptlang.org/)
- [Commander.js](https://github.com/tj/commander.js) - CLI framework
- [Chalk](https://github.com/chalk/chalk) - Terminal styling
- [Cosmiconfig](https://github.com/davidtheclark/cosmiconfig) - Configuration loading
- [Jest](https://jestjs.io/) - Testing framework
