---
title: Environment Variables
description: Configure GitHub Copilot CLI using environment variables.
---

## Setting Environment Variables

Environment variables allow you to configure Copilot CLI without editing config files. They're useful for:
- CI/CD pipelines
- Different environments (dev, test, prod)
- Keeping secrets out of config files
- Per-session overrides

## API Keys

### OpenAI

```bash
export OPENAI_API_KEY=sk-...
```

Add to `~/.bashrc`, `~/.zshrc`, or `~/.config/fish/config.fish` to persist:

```bash
# macOS/Linux
echo 'export OPENAI_API_KEY=sk-...' >> ~/.zshrc
source ~/.zshrc

# Verify
echo $OPENAI_API_KEY
```

### Anthropic

```bash
export ANTHROPIC_API_KEY=sk-ant-...
```

Add to shell rc file for persistence.

### GitHub

```bash
export GITHUB_TOKEN=ghp_...
```

## Model Configuration

### Default Model

```bash
export COPILOT_MODEL=gpt-4
```

### Default Language

```bash
export COPILOT_LANGUAGE=typescript
```

Supported values: `javascript`, `typescript`, `python`, `java`, `rust`, `go`, `csharp`, `cpp`, etc.

### Default Temperature

```bash
export COPILOT_TEMPERATURE=0.7
```

Range: 0.0 (deterministic) to 1.0 (creative)

### Max Tokens

```bash
export COPILOT_MAX_TOKENS=1500
```

### Timeout

```bash
export COPILOT_TIMEOUT=30
```

In seconds.

## Feature Configuration

### Enable/Disable Streaming

```bash
export COPILOT_STREAM=true
```

### Analytics

```bash
export COPILOT_ANALYTICS=false
```

Disable usage analytics.

### Debug Mode

```bash
export COPILOT_DEBUG=1
```

Enables verbose logging.

### Config File Location

```bash
export COPILOT_CONFIG_DIR=~/.config/github-copilot
```

## Setting Multiple Variables

Create a `.env` file:

```bash
# .env
OPENAI_API_KEY=sk-...
COPILOT_MODEL=gpt-4
COPILOT_LANGUAGE=typescript
COPILOT_TEMPERATURE=0.5
```

Load it before using CLI:

```bash
source .env
copilot "your query"
```

## Persistent Configuration

### Bash (~/.bashrc)

```bash
# Add to end of ~/.bashrc
export OPENAI_API_KEY=sk-...
export COPILOT_MODEL=gpt-4
export COPILOT_LANGUAGE=typescript
```

Reload:
```bash
source ~/.bashrc
```

### Zsh (~/.zshrc)

```bash
# Add to end of ~/.zshrc
export OPENAI_API_KEY=sk-...
export COPILOT_MODEL=gpt-4
```

Reload:
```bash
source ~/.zshrc
```

### Fish (~/.config/fish/config.fish)

```fish
# Add to end of config.fish
set -gx OPENAI_API_KEY sk-...
set -gx COPILOT_MODEL gpt-4
set -gx COPILOT_LANGUAGE typescript
```

### macOS (launchd)

For system-wide variables, create `~/.launchd.conf`:

```bash
setenv OPENAI_API_KEY sk-...
setenv COPILOT_MODEL gpt-4
```

## Session-Specific Variables

Override for single session:

```bash
# This command only
COPILOT_MODEL=gpt-4-turbo copilot "complex query"

# Or for entire session
export COPILOT_TEMPERATURE=0.3
copilot "query 1"
copilot "query 2"  # Still uses temperature 0.3
```

## Viewing Environment Variables

### See All Copilot Variables

```bash
env | grep COPILOT
env | grep OPENAI
env | grep ANTHROPIC
```

### See Specific Variable

```bash
echo $OPENAI_API_KEY
echo $COPILOT_MODEL
```

## Priority Order

Configuration is applied in this order (later overrides earlier):

1. Default hardcoded values
2. Config file (`~/.config/github-copilot/config.json`)
3. Environment variables
4. Command-line flags

Example:
```bash
# Config file has: temperature = 0.7
# Env var: COPILOT_TEMPERATURE=0.5
# Command flag: --temperature 0.3

copilot --temperature 0.3 "query"
# Uses 0.3 (command flag wins)
```

## Security

### Never Commit Keys

Add to `.gitignore`:

```bash
.env
.env.local
.env.*.local
```

### Use `.env.example`

```bash
# .env.example (safe to commit)
OPENAI_API_KEY=sk-...  # Replace with your key
COPILOT_MODEL=gpt-4
```

### Rotate Keys Regularly

```bash
# When changing keys
export OPENAI_API_KEY=sk-new-key
copilot auth verify
```

## Troubleshooting

### Variable Not Recognized

```bash
# Check if set
echo $COPILOT_MODEL

# Try with full path to CLI
/usr/local/bin/copilot "query"
```

### Changes Not Taking Effect

```bash
# Reload shell
source ~/.zshrc

# Or restart terminal
```

### Key Not Being Read

```bash
# Verify environment variable
printenv OPENAI_API_KEY

# Check file permissions if in .env
ls -la .env
```

## Next Steps

- [Configure Models](/github-copilot/cli/getting-started/configure/models/)
- [Configure Providers](/github-copilot/cli/getting-started/configure/providers/)
- [Configure Defaults](/github-copilot/cli/getting-started/configure/defaults/)
