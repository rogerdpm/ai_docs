---
title: Authentication
description: Authenticate your application with GitHub Copilot SDK.
---

## Overview

The GitHub Copilot SDK requires authentication with GitHub. You can authenticate using:

- **GitHub Personal Access Token**
- **GitHub OAuth**
- **Environment variables**

## Authentication Methods

### Method 1: Personal Access Token

Create a token in GitHub:

1. Go to [github.com/settings/tokens](https://github.com/settings/tokens)
2. Click **Generate new token**
3. Select scopes: `copilot`, `user:email`
4. Copy the token

Use it in your code:

```javascript
const { CopilotSDK } = require('@github/copilot-sdk');

const client = new CopilotSDK({
  token: 'ghp_...'
});
```

### Method 2: Environment Variable

Set the token as an environment variable:

```bash
export GITHUB_COPILOT_TOKEN=ghp_...
```

The SDK will automatically use it:

```javascript
const { CopilotSDK } = require('@github/copilot-sdk');

const client = new CopilotSDK();
// Uses GITHUB_COPILOT_TOKEN from environment
```

### Method 3: Config File

Create a `.env` file:

```bash
GITHUB_COPILOT_TOKEN=ghp_...
GITHUB_API_URL=https://api.github.com
```

Load it:

```bash
npm install dotenv
```

```javascript
require('dotenv').config();

const { CopilotSDK } = require('@github/copilot-sdk');

const client = new CopilotSDK();
```

## Verifying Authentication

Test your authentication:

```javascript
const { CopilotSDK } = require('@github/copilot-sdk');

const client = new CopilotSDK({
  token: 'ghp_...'
});

client.auth.verify()
  .then(() => console.log('Authentication successful!'))
  .catch(err => console.error('Auth failed:', err));
```

## Scopes Required

Your token needs these scopes:

- **copilot** - Access to Copilot features
- **user:email** - Read email address
- **repo** - (Optional) For repository-specific access

## Token Security

### Best Practices

1. **Never commit tokens** - Add to `.gitignore`:
   ```
   .env
   .env.local
   .env.*.local
   ```

2. **Use environment variables** - Keep tokens out of code

3. **Rotate regularly** - Especially if exposed

4. **Use minimal scopes** - Only request needed permissions

### Security Example

```javascript
// ❌ Bad - Token in code
const client = new CopilotSDK({
  token: 'ghp_actual_token_here'
});

// ✅ Good - Token from environment
const client = new CopilotSDK({
  token: process.env.GITHUB_COPILOT_TOKEN
});
```

## Troubleshooting

### "Invalid token"

- Verify token is correct (no spaces)
- Check token hasn't expired
- Create a new token if needed

### "Insufficient permissions"

Add required scopes to your token:
1. Go to [github.com/settings/tokens](https://github.com/settings/tokens)
2. Click token name
3. Add required scopes
4. Regenerate token

### "Token not found"

Ensure environment variable is set:

```bash
echo $GITHUB_COPILOT_TOKEN
```

If empty, set it:

```bash
export GITHUB_COPILOT_TOKEN=ghp_...
```

## Next Steps

- [Quick Start](/github-copilot/sdk/getting-started/quickstart/)
- [Basic Usage](/github-copilot/sdk/guides/basic-usage/)
- [API Reference](/github-copilot/sdk/reference/)
