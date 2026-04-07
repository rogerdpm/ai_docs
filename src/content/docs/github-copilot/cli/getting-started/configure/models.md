---
title: Models
description: Choose and configure AI models for GitHub Copilot CLI.
---

## Available Models

GitHub Copilot CLI supports multiple AI models. Choose based on your needs:

### OpenAI Models

#### GPT-4 (Recommended)
- **Speed**: Medium
- **Cost**: $$
- **Best for**: Most workloads, balanced performance
- **Context**: 128K tokens
- **Setup**: Requires OpenAI API key

```bash
copilot config set defaults.model gpt-4
```

#### GPT-4 Turbo
- **Speed**: Medium
- **Cost**: $$$
- **Best for**: Complex problems, long context
- **Context**: 128K tokens
- **Setup**: Requires OpenAI API key

```bash
copilot config set defaults.model gpt-4-turbo
```

#### GPT-3.5 Turbo
- **Speed**: Fast
- **Cost**: $
- **Best for**: Quick tasks, prototyping
- **Context**: 16K tokens
- **Setup**: Requires OpenAI API key

```bash
copilot config set defaults.model gpt-3.5-turbo
```

### Anthropic Models

#### Claude 3 Opus
- **Speed**: Medium
- **Cost**: $$$
- **Best for**: Reasoning, long context
- **Context**: 200K tokens
- **Setup**: Requires Anthropic API key

```bash
copilot config set defaults.model claude-3-opus
```

#### Claude 3 Sonnet
- **Speed**: Fast
- **Cost**: $$
- **Best for**: Balanced performance
- **Context**: 200K tokens
- **Setup**: Requires Anthropic API key

```bash
copilot config set defaults.model claude-3-sonnet
```

## Model Selection

### View Available Models

```bash
copilot models list
```

### Set Default Model

```bash
# Update default in config
copilot config set defaults.model gpt-4

# Or use for single command
copilot --model gpt-4 "your query"
```

### Model Comparison Table

| Model | Speed | Cost | Context | Best For |
|-------|-------|------|---------|----------|
| GPT-3.5 Turbo | ⚡ | $ | 16K | Quick tasks |
| GPT-4 | 🚀 | $$ | 128K | Most workloads |
| GPT-4 Turbo | 🧠 | $$$ | 128K | Complex problems |
| Claude 3 Sonnet | ⚡ | $$ | 200K | Balanced |
| Claude 3 Opus | 🚀 | $$$ | 200K | Reasoning |

## Switching Models

Change models anytime without reconfiguring:

```bash
# For a single query
copilot --model gpt-4-turbo "explain this complex algorithm"

# Update default
copilot config set defaults.model gpt-4-turbo

# Verify change
copilot config get defaults.model
```

## Custom Models

Use a custom or local model:

```json
{
  "models": {
    "custom": {
      "provider": "openai-compatible",
      "baseUrl": "http://localhost:8000",
      "apiKey": "${CUSTOM_API_KEY}"
    }
  }
}
```

Then use it:

```bash
copilot --model custom "your query"
```

## Model Performance Tips

1. **Start with GPT-4** - Best default for most use cases
2. **Use 3.5 for iteration** - Faster feedback during development
3. **Use Turbo for large inputs** - Better with large files/context
4. **Try Claude for reasoning** - Excellent for complex problems
5. **Monitor costs** - Track usage with `copilot usage`

## Next Steps

- [Configure Providers](/github-copilot/cli/getting-started/configure/providers/)
- [Set Environment Variables](/github-copilot/cli/getting-started/configure/environment/)
- [Configure Defaults](/github-copilot/cli/getting-started/configure/defaults/)
