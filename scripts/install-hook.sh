#!/bin/bash
# Install commit-msg hook to .git/hooks

HOOK_SOURCE="hooks/commit-msg"
HOOK_DEST=".git/hooks/commit-msg"

if [ ! -d ".git" ]; then
  echo "Error: Not a git repository. Run this from the root of your git project."
  exit 1
fi

if [ ! -f "$HOOK_SOURCE" ]; then
  echo "Error: Hook source file not found at $HOOK_SOURCE"
  exit 1
fi

# Copy hook
cp "$HOOK_SOURCE" "$HOOK_DEST"

# Make executable
chmod +x "$HOOK_DEST"

echo "✓ Git commit-msg hook installed successfully!"
echo "  Location: $HOOK_DEST"
echo ""
echo "The hook will now validate all commit messages."
echo "To uninstall, simply delete: $HOOK_DEST"
