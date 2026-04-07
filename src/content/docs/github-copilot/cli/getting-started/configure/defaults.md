---
title: Defaults
description: Set default configuration for GitHub Copilot CLI.
---

## Overview

Set defaults to avoid repeating the same options for every command. Defaults are stored in your config file.

## Setting Defaults

### Via Command Line

```bash
copilot config set defaults.model gpt-4
copilot config set defaults.language python
copilot config set defaults.temperature 0.7
```

### Via Config File

Edit `~/.config/github-copilot/config.json`:

```json
{
  "defaults": {
    "model": "gpt-4",
    "language": "typescript",
    "temperature": 0.7,
    "maxTokens": 1500,
    "timeout": 30,
    "format": "text"
  }
}
```

## Default Options

### Model

```bash
copilot config set defaults.model gpt-4
```

Sets which AI model to use by default.

### Language

```bash
copilot config set defaults.language typescript
```

Helps the model understand code context. Supported: `javascript`, `typescript`, `python`, `java`, `rust`, `go`, `csharp`, `cpp`, etc.

### Temperature

```bash
copilot config set defaults.temperature 0.7
```

Controls randomness (0.0 = deterministic, 1.0 = creative).

### Max Tokens

```bash
copilot config set defaults.maxTokens 1500
```

Maximum response length. Range: 1-4096.

### Timeout

```bash
copilot config set defaults.timeout 30
```

Request timeout in seconds.

### Format

```bash
copilot config set defaults.format markdown
```

Default output format: `text`, `json`, or `markdown`.

### Streaming

```bash
copilot config set defaults.streaming true
```

Stream responses in real-time.

## Common Configurations

### Typescript Developer

```json
{
  "defaults": {
    "model": "gpt-4",
    "language": "typescript",
    "temperature": 0.3,
    "maxTokens": 2000,
    "format": "markdown"
  }
}
```

### Python Data Scientist

```json
{
  "defaults": {
    "model": "gpt-4-turbo",
    "language": "python",
    "temperature": 0.5,
    "maxTokens": 3000
  }
}
```

### Quick Prompting

```json
{
  "defaults": {
    "model": "gpt-3.5-turbo",
    "temperature": 0.0,
    "maxTokens": 500,
    "timeout": 10
  }
}
```

### Brainstorming

```json
{
  "defaults": {
    "model": "gpt-4",
    "temperature": 0.9,
    "maxTokens": 2000,
    "format": "text"
  }
}
```

## Command-Specific Defaults

Set defaults for specific commands:

```json
{
  "defaults": {
    "model": "gpt-4",
    "temperature": 0.7
  },
  "commands": {
    "review": {
      "temperature": 0.3,
      "maxTokens": 1500
    },
    "test": {
      "maxTokens": 3000,
      "language": "typescript"
    },
    "explain": {
      "format": "markdown"
    }
  }
}
```

Usage:
```bash
# Uses command-specific defaults
copilot review < myfile.js
copilot test < component.tsx
```

## Viewing Defaults

### Get All Defaults

```bash
copilot config get defaults
```

### Get Specific Default

```bash
copilot config get defaults.model
copilot config get defaults.temperature
```

## Resetting Defaults

### Reset One Setting

```bash
copilot config unset defaults.temperature
```

### Reset All Defaults

```bash
copilot config reset
```

Restores factory defaults and requires re-authentication.

## Overriding Defaults

Command-line flags override defaults:

```bash
# Default temperature is 0.7
copilot config get defaults.temperature
# Output: 0.7

# Override for this command
copilot --temperature 0.1 "refactor this code"
```

## Environment Variable Overrides

Environment variables override config defaults:

```bash
# Config has temperature: 0.7
export COPILOT_TEMPERATURE=0.3

copilot "query"
# Uses 0.3 from environment variable
```

## Priority (Lowest to Highest)

1. Hardcoded defaults
2. Config file defaults
3. Environment variables
4. Command-line flags

Example:
```bash
# Config: temp=0.7, env=COPILOT_TEMPERATURE=0.5
copilot --temperature 0.2 "query"
# Uses 0.2 (command flag wins)
```

## Best Practices

1. **Set language default** - Helps model understand your code
2. **Set model once** - Choose one you like and stick with it
3. **Use command-specific settings** - Different settings for different tasks
4. **Override sparingly** - Use command flags only when needed
5. **Document your setup** - Share config with team members

## Backup Your Config

```bash
# Backup
cp ~/.config/github-copilot/config.json ~/.config/github-copilot/config.json.backup

# Restore
cp ~/.config/github-copilot/config.json.backup ~/.config/github-copilot/config.json
```

## Next Steps

- [Set Environment Variables](/github-copilot/cli/getting-started/configure/environment/)
- [Configure Models](/github-copilot/cli/getting-started/configure/models/)
- [Configure Providers](/github-copilot/cli/getting-started/configure/providers/)
