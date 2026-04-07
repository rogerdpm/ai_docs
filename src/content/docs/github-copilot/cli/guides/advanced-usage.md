---
title: Advanced Usage
description: Master advanced GitHub Copilot CLI features and techniques.
---

## Context Variables

Pass environment context to improve suggestions:

```bash
copilot --context "Framework: React, Version: 18" "optimize this component"
```

## Multi-Line Input

Use heredoc for complex inputs:

```bash
copilot << EOF
Create a REST API endpoint that:
- Accepts POST requests
- Validates JSON input
- Returns appropriate status codes
EOF
```

## Chaining Commands

Combine multiple operations:

```bash
git diff | copilot "explain these changes" | copilot "suggest improvements"
```

## Custom Configuration

Set default options in `~/.copilot/config.json`:

```json
{
  "language": "typescript",
  "temperature": 0.7,
  "maxTokens": 2048
}
```

## Using with Build Tools

### NPM Scripts

Add to your `package.json`:

```json
{
  "scripts": {
    "copilot:review": "copilot review < src/index.js",
    "copilot:test": "copilot \"create tests for this\" < src/index.js"
  }
}
```

### Git Hooks

Create `.git/hooks/pre-commit`:

```bash
#!/bin/bash
git diff --staged | copilot "check for security issues"
```

## Advanced Options

### Temperature Control

```bash
copilot --temperature 0.5 "write deterministic code"
```

### Token Limits

```bash
copilot --max-tokens 1024 "brief solution only"
```

### Model Selection

```bash
copilot --model advanced "complex problem solving"
```

## Performance Tips

1. **Be specific**: Detailed prompts yield better results
2. **Provide context**: Include language, framework, and constraints
3. **Use pipes efficiently**: Filter input to reduce token usage
4. **Cache results**: Save useful outputs for reference

## Next Steps

- Learn about [IDE integration](/github-copilot/cli/guides/integration)
- Explore [real-world workflows](/github-copilot/cli/examples/common-workflows)
- Check the [complete reference](/github-copilot/cli/reference/commands)
