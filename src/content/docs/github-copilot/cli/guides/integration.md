---
title: IDE Integration
description: Integrate GitHub Copilot CLI with your development environment.
---

## Editor Integration

### VS Code

1. Install the [GitHub Copilot extension](https://marketplace.visualstudio.com/items?itemName=GitHub.copilot)
2. Configure your terminal to use Copilot CLI
3. Use keyboard shortcuts for quick access

**Keyboard Shortcuts**:
- `Ctrl+Shift+C` (Windows/Linux) / `Cmd+Shift+C` (macOS): Open Copilot

### JetBrains IDEs

1. Install the GitHub Copilot plugin from the marketplace
2. Go to Settings > GitHub Copilot
3. Configure CLI path if using custom installation

### Vim/Neovim

Add to your `.vimrc` or `init.lua`:

```vim
" Vim
command! Copilot :read !copilot
```

```lua
-- Neovim
vim.keymap.set('n', '<leader>cp', ':read !copilot<CR>')
```

## Shell Integration

### Bash

Add to `~/.bashrc`:

```bash
# Enable copilot auto-completion
eval "$(copilot completion bash)"
```

### Zsh

Add to `~/.zshrc`:

```bash
# Enable copilot auto-completion
eval "$(copilot completion zsh)"
```

### Fish

Add to `~/.config/fish/config.fish`:

```fish
copilot completion fish | source
```

## Terminal Aliases

Create convenient aliases:

```bash
alias cop='copilot'
alias copx='copilot explain'
alias cop-code='copilot "generate code"'
alias cop-test='copilot "write tests"'
```

## Git Integration

### Custom Git Commands

Create `.git/hooks/prepare-commit-msg`:

```bash
#!/bin/bash
# Auto-generate commit messages
copilot "summarize these changes" | git commit -F -
```

## Build Tool Integration

### Webpack

```javascript
module.exports = {
  plugins: [
    {
      apply: (compiler) => {
        compiler.hooks.afterCompile.tap('Copilot', () => {
          // Integrate Copilot CLI analysis
        })
      }
    }
  ]
};
```

## Pre-Commit Hooks

Use [pre-commit](https://pre-commit.com/) framework:

```yaml
# .pre-commit-config.yaml
repos:
  - repo: local
    hooks:
      - id: copilot-review
        name: Copilot Code Review
        entry: copilot review
        language: system
        always_run: true
```

## Next Steps

- Explore [troubleshooting](/github-copilot/cli/guides/troubleshooting)
- Check [best practices](/github-copilot/cli/examples/best-practices)
- Review the [command reference](/github-copilot/cli/reference/commands)
