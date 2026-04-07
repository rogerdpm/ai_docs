---
title: Basic Commands
description: Learn the essential GitHub Copilot CLI commands.
---

## The Main Command

Ask Copilot for help with any task:

```bash
copilot "your question here"
```

## Common Commands

### Get Code Suggestions

```bash
copilot "write a function to calculate factorial"
```

### Explain Code

```bash
copilot explain < myfile.py
```

### Review Code

```bash
copilot review < myfile.js
```

### Generate Tests

```bash
copilot "create unit tests for this function" < function.ts
```

### Fix Issues

```bash
copilot "fix this error" < error.log
```

## Using Pipes

Copilot integrates seamlessly with Unix pipes:

```bash
cat myfile.js | copilot "optimize this code"
```

```bash
git diff | copilot "explain these changes"
```

## Output Options

### JSON Output

```bash
copilot "list files" --json
```

### Streaming Response

```bash
copilot "generate code" --stream
```

## Help and Version

```bash
# Show help
copilot --help

# Show version
copilot --version

# Help for specific command
copilot explain --help
```

## Next Steps

- Explore [advanced usage](/github-copilot/cli/guides/advanced-usage)
- Check [common workflows](/github-copilot/cli/examples/common-workflows)
- Review the [full command reference](/github-copilot/cli/reference/commands)
