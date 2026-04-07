---
title: Providers
description: Configure API providers for GitHub Copilot CLI.
---

## Supported Providers

GitHub Copilot CLI works with multiple LLM providers. Set up the ones you want to use.

## OpenAI

### Get API Key

1. Go to [platform.openai.com](https://platform.openai.com)
2. Sign in or create account
3. Navigate to **API keys**
4. Click **Create new secret key**
5. Copy the key

### Configure

```bash
# Set via environment variable
export OPENAI_API_KEY=sk-...

# Or add to config
copilot config set models.openai.apiKey ${OPENAI_API_KEY}
```

### Set as Default

```bash
copilot config set defaults.provider openai
copilot config set defaults.model gpt-4
```

## Anthropic

### Get API Key

1. Go to [console.anthropic.com](https://console.anthropic.com)
2. Sign in or create account
3. Navigate to **API Keys**
4. Click **Create Key**
5. Copy the key

### Configure

```bash
# Set via environment variable
export ANTHROPIC_API_KEY=sk-ant-...

# Or add to config
copilot config set models.anthropic.apiKey ${ANTHROPIC_API_KEY}
```

### Set as Default

```bash
copilot config set defaults.provider anthropic
copilot config set defaults.model claude-3-opus
```

## GitHub Copilot Endpoints

### Using GitHub Authentication

If you already authenticated with GitHub, you can use GitHub's Copilot endpoints:

```bash
# Verify GitHub auth is set up
copilot auth status

# Use GitHub endpoints (automatic if authenticated)
copilot "your query"
```

### Configure GitHub API

```bash
export GITHUB_TOKEN=ghp_...
copilot config set models.github.token ${GITHUB_TOKEN}
```

## Multiple Providers

Configure multiple providers and switch between them:

```json
{
  "models": {
    "openai": {
      "provider": "openai",
      "apiKey": "${OPENAI_API_KEY}"
    },
    "anthropic": {
      "provider": "anthropic",
      "apiKey": "${ANTHROPIC_API_KEY}"
    },
    "github": {
      "provider": "github",
      "token": "${GITHUB_TOKEN}"
    }
  }
}
```

### Switch Providers

```bash
# Use OpenAI for this query
copilot --model gpt-4 "your query"

# Use Anthropic for this query
copilot --model claude-3-opus "your query"

# Use GitHub for this query
copilot --model github-copilot "your query"
```

## Provider Costs

Check pricing for each provider:

- **OpenAI**: [openai.com/pricing](https://openai.com/pricing/)
- **Anthropic**: [anthropic.com/pricing](https://www.anthropic.com/pricing/)
- **GitHub Copilot**: [github.com/features/copilot/plans](https://github.com/features/copilot/plans)

## Recommended Setup

For best experience:

1. **Primary**: Set up OpenAI (GPT-4) as primary
2. **Secondary**: Add Anthropic for complex reasoning tasks
3. **Free option**: Use GitHub Copilot if you have access

## Troubleshooting

### "API key not found"

```bash
# Verify environment variable is set
echo $OPENAI_API_KEY

# Set it if missing
export OPENAI_API_KEY=sk-...
```

### "Invalid API key"

- Check key is copied correctly (no extra spaces)
- Verify key hasn't expired
- Create new key in provider dashboard

### "Quota exceeded"

- Check usage in provider dashboard
- Add more credits/billing
- Switch to different provider

## Next Steps

- [Choose a Model](/github-copilot/cli/getting-started/configure/models/)
- [Set Environment Variables](/github-copilot/cli/getting-started/configure/environment/)
- [Configure Defaults](/github-copilot/cli/getting-started/configure/defaults/)
