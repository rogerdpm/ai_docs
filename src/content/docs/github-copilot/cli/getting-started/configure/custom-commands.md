---
title: Custom Commands
description: Create and configure custom commands for GitHub Copilot CLI.
---

## Overview

Custom commands extend Copilot CLI with your own workflows and shortcuts. Define frequently-used prompts as reusable commands.

## Creating Custom Commands

### Via Config File

Edit `~/.config/github-copilot/config.json`:

```json
{
  "commands": {
    "review": {
      "description": "Review code for quality",
      "prompt": "Review this code and suggest improvements for: readability, performance, security",
      "temperature": 0.3,
      "maxTokens": 1500
    },
    "test": {
      "description": "Generate unit tests",
      "prompt": "Write comprehensive unit tests for this code",
      "framework": "jest"
    },
    "explain": {
      "description": "Explain code",
      "prompt": "Explain what this code does in detail",
      "format": "markdown"
    }
  }
}
```

### Using Custom Commands

```bash
# Use custom command
copilot review < myfile.js

# Custom command with additional input
copilot review endpoint.ts < changes.diff

# Override custom command settings
copilot --temperature 0.5 review < file.js
```

## Built-in Custom Commands

These commands come pre-configured:

### review

Reviews code for quality and best practices.

```bash
copilot review < myfile.js
```

Configuration:
```json
{
  "temperature": 0.3,
  "maxTokens": 1500
}
```

### test

Generates unit tests for code.

```bash
copilot test < component.tsx
```

Configuration:
```json
{
  "maxTokens": 3000
}
```

### explain

Explains what code does.

```bash
copilot explain < function.py
```

Configuration:
```json
{
  "format": "markdown"
}
```

### suggest

Suggests improvements and optimizations.

```bash
git diff | copilot suggest
```

Configuration:
```json
{
  "temperature": 0.5
}
```

## Custom Command Examples

### Refactor Command

```json
{
  "refactor": {
    "description": "Refactor code",
    "prompt": "Refactor this code for: readability, maintainability, modern syntax",
    "temperature": 0.3
  }
}
```

Usage:
```bash
copilot refactor < old_code.js
```

### Document Command

```json
{
  "document": {
    "description": "Generate documentation",
    "prompt": "Generate comprehensive documentation including: function description, parameters, return value, examples",
    "format": "markdown",
    "maxTokens": 2000
  }
}
```

Usage:
```bash
copilot document < src/utils.ts
```

### Security Review Command

```json
{
  "security": {
    "description": "Security code review",
    "prompt": "Review this code for security vulnerabilities: SQL injection, XSS, CSRF, auth issues, data exposure",
    "temperature": 0.0
  }
}
```

Usage:
```bash
copilot security < api.js
```

### Optimize Command

```json
{
  "optimize": {
    "description": "Performance optimization",
    "prompt": "Optimize this code for performance: reduce time complexity, improve memory usage, minimize operations",
    "temperature": 0.2
  }
}
```

Usage:
```bash
copilot optimize < slow_algorithm.py
```

## Command Configuration Options

### description

Human-readable description of what the command does.

```json
"description": "Review code for quality"
```

### prompt

The base prompt sent to the model. Can be customized per-invocation.

```json
"prompt": "Review this code and suggest improvements"
```

### template

Use a template for dynamic prompts:

```json
{
  "analyze": {
    "description": "Analyze code patterns",
    "prompt": "Analyze this {{language}} code and identify {{pattern}} patterns",
    "variables": ["language", "pattern"]
  }
}
```

Usage:
```bash
copilot analyze --language typescript --pattern circular-dependency < src/
```

### temperature

Controls response randomness (0.0-1.0).

```json
"temperature": 0.3
```

### maxTokens

Maximum response length.

```json
"maxTokens": 2000
```

### model

Specific model for this command.

```json
"model": "gpt-4-turbo"
```

### format

Output format: `text`, `json`, `markdown`.

```json
"format": "markdown"
```

## Listing Commands

View all available commands:

```bash
copilot commands list
```

View command details:

```bash
copilot commands show review
```

## Previewing Commands

Preview what a command will do:

```bash
copilot --dry-run review < file.js
```

## Sharing Commands

### Save to Team Config

Store shared commands in a team config file:

```bash
# team-copilot.json
{
  "commands": {
    "team-review": {
      "description": "Team standard code review",
      "prompt": "Review code according to our team standards...",
      "temperature": 0.2
    }
  }
}
```

Load team config:

```bash
copilot --config ./team-copilot.json team-review < file.js
```

## Advanced Patterns

### Command Chaining

Combine commands:

```bash
cat code.js | copilot review | copilot suggest
```

### Context Passing

Pass output as context:

```bash
copilot review < broken.js > review.txt
copilot "Based on this review, fix the code:" < review.txt
```

### Batch Processing

Run command on multiple files:

```bash
for file in src/*.ts; do
  echo "Reviewing $file..."
  copilot review < "$file" >> review_report.txt
done
```

## Troubleshooting

### Command Not Found

```bash
# List available commands
copilot commands list

# Check config syntax
copilot config get commands
```

### Command Not Using Custom Settings

```bash
# Verify command config
copilot config show commands.review

# Settings priority: command flag > command default > global default
copilot --temperature 0.2 review < file.js
```

## Best Practices

1. **Name clearly** - Use descriptive command names
2. **Document purpose** - Always include description
3. **Set reasonable defaults** - Pre-configure common options
4. **Share with team** - Include commands in repo config
5. **Test commands** - Verify output before using in workflow

## Next Steps

- [Configure Models](/github-copilot/cli/getting-started/configure/models/)
- [Set Defaults](/github-copilot/cli/getting-started/configure/defaults/)
- [Create Workflows](/github-copilot/cli/examples/common-workflows/)
