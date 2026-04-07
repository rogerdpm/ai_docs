---
title: Configure CLI
description: Set up GitHub Copilot CLI with your preferred model and settings.
---

## Getting Started with Configuration

GitHub Copilot CLI needs to be configured with the right models, providers, and settings for your workflow.

## Configuration Sections

Choose what you want to configure:

### [Models](/github-copilot/cli/getting-started/configure/models/)
Choose which AI model to use (GPT-4, Claude, etc.) and switch between them.

### [Providers](/github-copilot/cli/getting-started/configure/providers/)
Set up API providers (OpenAI, Anthropic, GitHub) and manage credentials.

### [Environment Variables](/github-copilot/cli/getting-started/configure/environment/)
Configure using environment variables for different environments and automation.

### [Defaults](/github-copilot/cli/getting-started/configure/defaults/)
Set default options for temperature, tokens, language, and more.

### [Custom Commands](/github-copilot/cli/getting-started/configure/custom-commands/)
Create custom commands for your favorite workflows (review, test, document, etc.).

## Quick Setup

For the fastest setup:

```bash
# Interactive configuration
copilot init

# Or manually:
# 1. Set your API key
export OPENAI_API_KEY=sk-...

# 2. Choose a model
copilot config set defaults.model gpt-4

# 3. Set your language
copilot config set defaults.language typescript

# 4. Test it
copilot "hello, can you hear me?"
```

## Configuration File

All settings are stored in:

**macOS/Linux**: `~/.config/github-copilot/config.json`  
**Windows**: `%APPDATA%\GitHub\Copilot\config.json`

View your current config:

```bash
copilot config get
```

## Next Steps

- Learn about [Models](/github-copilot/cli/getting-started/configure/models/) - Choose the right AI model
- Configure [Providers](/github-copilot/cli/getting-started/configure/providers/) - Set up API access
- Set [Environment Variables](/github-copilot/cli/getting-started/configure/environment/) - Configure for your environment
- Choose [Defaults](/github-copilot/cli/getting-started/configure/defaults/) - Pre-configure common options
- Create [Custom Commands](/github-copilot/cli/getting-started/configure/custom-commands/) - Build your own workflows

## Quick Reference

| Task | Command |
|------|---------|
| View all settings | `copilot config get` |
| Set model | `copilot config set defaults.model gpt-4` |
| Set language | `copilot config set defaults.language typescript` |
| Set temperature | `copilot config set defaults.temperature 0.5` |
| View specific setting | `copilot config get defaults.model` |
| Reset all settings | `copilot config reset` |

## Troubleshooting

Having issues? Check the [Troubleshooting Guide](/github-copilot/cli/guides/troubleshooting/).

## Next Up

Once configured, proceed to [Quick Start](/github-copilot/cli/getting-started/quickstart/) to start using Copilot CLI.
