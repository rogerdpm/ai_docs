---
title: Options & Flags
description: Complete reference for GitHub Copilot CLI options and flags.
---

## Global Options

Options available for most commands.

### --language, -l

Specify the programming language.

```bash
copilot --language python "create a sorting function"
copilot -l typescript "write a type definition"
```

Supported languages: javascript, typescript, python, java, csharp, cpp, go, rust, ruby, php, and more.

### --json

Output response as JSON.

```bash
copilot --json "list all functions"
```

**Output format:**
```json
{
  "response": "...",
  "confidence": 0.95,
  "tokens_used": 150
}
```

### --temperature

Control response randomness (0.0-1.0).

```bash
copilot --temperature 0.5 "write deterministic code"
copilot --temperature 0.9 "be creative"
```

- **0.0**: Deterministic, exact
- **0.5**: Balanced
- **1.0**: Creative, varied

### --max-tokens

Limit response length.

```bash
copilot --max-tokens 500 "brief explanation"
copilot --max-tokens 2000 "detailed solution"
```

### --context

Provide additional context.

```bash
copilot --context "React 18, TypeScript" "create a hook"
copilot --context "database: PostgreSQL" "write a query"
```

### --model

Specify model to use.

```bash
copilot --model advanced "solve complex problem"
copilot --model fast "quick suggestion"
```

Available models: `fast`, `balanced`, `advanced`

## Input/Output Options

### --input, -i

Read from file instead of stdin.

```bash
copilot --input myfile.js --language javascript
```

### --output, -o

Save output to file.

```bash
copilot "generate code" --output generated.ts
copilot review < file.py --output review.txt
```

### --stream

Stream response in real-time.

```bash
copilot --stream "write a large function"
```

## Formatting Options

### --format

Output format (text, json, markdown).

```bash
copilot --format markdown "write documentation"
copilot --format json "parse this"
```

### --no-color

Disable colored output.

```bash
copilot --no-color "explain this" | tee output.txt
```

## Behavior Options

### --verbose, -v

Verbose output with debugging information.

```bash
copilot -v "test code"
copilot --verbose auth
```

### --quiet, -q

Minimal output.

```bash
copilot -q "generate code" --output file.ts
```

### --timeout

Set request timeout in seconds.

```bash
copilot --timeout 30 "long query"
```

### --retry

Number of retries on failure (default: 3).

```bash
copilot --retry 5 "complex query"
```

## Examples

### Practical Option Combinations

**Get JSON response in a specific language:**
```bash
copilot --json --language rust "write a parser"
```

**Brief, deterministic response:**
```bash
copilot --temperature 0.0 --max-tokens 300 "quick summary"
```

**Stream creative output to file:**
```bash
copilot --stream --temperature 0.8 "brainstorm ideas" --output ideas.md
```

**Verbose debugging with custom context:**
```bash
copilot -v --context "legacy codebase, Python 2.7" "migrate this"
```

## Option Defaults

| Option | Default | Range |
|--------|---------|-------|
| temperature | 0.7 | 0.0-1.0 |
| max-tokens | 2048 | 1-4096 |
| timeout | 30s | 5-300s |
| retry | 3 | 1-10 |

## Next Steps

- Learn about [command reference](/github-copilot/cli/reference/commands)
- Explore [configuration](/github-copilot/cli/reference/config)
- Check [advanced usage](/github-copilot/cli/guides/advanced-usage)
