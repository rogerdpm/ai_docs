---
title: Authentication
description: Set up authentication for GitHub Copilot CLI.
---

## Overview

GitHub Copilot CLI requires authentication with a GitHub account to function. Your authentication credentials are securely stored locally.

## Authentication Flow

### Step 1: Initiate Login

```bash
copilot auth
```

This command opens your default web browser.

### Step 2: Authorize the Application

1. Review the requested permissions
2. Click "Authorize GitHub Copilot CLI"
3. You'll receive a confirmation message

### Step 3: Verify

Your terminal automatically completes the authentication process. Verify success:

```bash
copilot auth status
```

## Credentials Storage

Your authentication tokens are stored in:
- **macOS/Linux**: `~/.config/github-copilot/`
- **Windows**: `%APPDATA%\GitHub\Copilot\`

## Managing Authentication

### View Current User

```bash
copilot auth status
```

### Log Out

```bash
copilot auth logout
```

### Re-Authenticate

```bash
copilot auth --force
```

## Troubleshooting

**Can't open browser for authentication?**
- Use the `--web` flag to get a URL you can manually visit
- Check your internet connection

**"Invalid credentials" error?**
- Try `copilot auth logout` then `copilot auth` again
- Ensure your GitHub account has Copilot access

See the [troubleshooting guide](/github-copilot/cli/guides/troubleshooting) for more issues.

## Next Steps

After authentication, configure your preferred model and settings:
- [Configure CLI](/github-copilot/cli/getting-started/configure) - Set up your model and API keys
- [Quick Start](/github-copilot/cli/getting-started/quickstart) - Start using Copilot
- [Basic Commands](/github-copilot/cli/guides/basic-commands) - Learn essential commands
