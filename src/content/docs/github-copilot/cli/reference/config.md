---
title: Configuration
description: Configure GitHub Copilot CLI settings.
---

## Configuration File Location

Configuration is stored in your home directory:

- **macOS/Linux**: `~/.config/github-copilot/config.json`
- **Windows**: `%APPDATA%\GitHub\Copilot\config.json`

## Configuration Schema

### Basic Configuration

```json
{
  "language": "javascript",
  "temperature": 0.7,
  "maxTokens": 2048,
  "timeout": 30,
  "model": "balanced"
}
```

### Complete Configuration

```json
{
  "version": "1.0.0",
  "user": {
    "theme": "auto",
    "analytics": true
  },
  "defaults": {
    "language": "typescript",
    "temperature": 0.7,
    "maxTokens": 2048,
    "timeout": 30,
    "model": "balanced",
    "format": "text"
  },
  "commands": {
    "review": {
      "temperature": 0.3
    },
    "test": {
      "maxTokens": 3000
    }
  },
  "cache": {
    "enabled": true,
    "directory": "~/.cache/github-copilot"
  }
}
```

## Configuration Options

### User Settings

#### theme
- **Type**: `string`
- **Values**: `light`, `dark`, `auto`
- **Default**: `auto`

```json
"user": {
  "theme": "dark"
}
```

#### analytics
- **Type**: `boolean`
- **Default**: `true`
- **Description**: Allow usage analytics

```json
"user": {
  "analytics": false
}
```

### Default Options

#### language
- **Type**: `string`
- **Default**: Auto-detect or `javascript`
- **Examples**: `python`, `typescript`, `java`, `rust`

```json
"defaults": {
  "language": "python"
}
```

#### temperature
- **Type**: `number`
- **Range**: `0.0 - 1.0`
- **Default**: `0.7`

```json
"defaults": {
  "temperature": 0.5
}
```

#### maxTokens
- **Type**: `number`
- **Range**: `1 - 4096`
- **Default**: `2048`

```json
"defaults": {
  "maxTokens": 1024
}
```

#### timeout
- **Type**: `number`
- **Range**: `5 - 300` (seconds)
- **Default**: `30`

```json
"defaults": {
  "timeout": 60
}
```

#### model
- **Type**: `string`
- **Values**: `fast`, `balanced`, `advanced`
- **Default**: `balanced`

```json
"defaults": {
  "model": "advanced"
}
```

#### format
- **Type**: `string`
- **Values**: `text`, `json`, `markdown`
- **Default**: `text`

```json
"defaults": {
  "format": "markdown"
}
```

### Command-Specific Settings

Override defaults for specific commands:

```json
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
```

### Cache Settings

#### enabled
- **Type**: `boolean`
- **Default**: `true`

#### directory
- **Type**: `string`
- **Default**: `~/.cache/github-copilot`

```json
"cache": {
  "enabled": true,
  "directory": "~/.cache/github-copilot"
}
```

## Environment Variables

Override config with environment variables:

```bash
# Set default language
export COPILOT_LANGUAGE=python

# Set temperature
export COPILOT_TEMPERATURE=0.8

# Set max tokens
export COPILOT_MAX_TOKENS=1024

# Disable analytics
export COPILOT_ANALYTICS=false
```

## Managing Configuration

### View Current Configuration

```bash
copilot config get
```

### Set Configuration Value

```bash
copilot config set defaults.temperature 0.5
copilot config set defaults.language python
```

### Reset to Defaults

```bash
copilot config reset
```

### Edit Configuration File

Open directly in your editor:

```bash
# macOS/Linux
nano ~/.config/github-copilot/config.json

# Or use your preferred editor
code ~/.config/github-copilot/config.json
```

## Examples

### Workspace-Specific Configuration

Create `copilot.json` in your project root:

```json
{
  "language": "typescript",
  "model": "fast"
}
```

Load with:
```bash
copilot --config ./copilot.json "your query"
```

### Profile-Based Configuration

Create specialized profiles:

```bash
# Development profile
copilot --profile dev "write scaffolding"

# Production profile
copilot --profile prod "security review"
```

## Next Steps

- Explore [command options](/github-copilot/cli/reference/options)
- Learn about [advanced usage](/github-copilot/cli/guides/advanced-usage)
- Check the [command reference](/github-copilot/cli/reference/commands)
