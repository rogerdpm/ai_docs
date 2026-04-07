---
title: Installation
description: Install GitHub Copilot CLI on your system.
---

## System Requirements

- **Node.js**: v16.0.0 or higher
- **npm**: v7.0.0 or higher
- **Git**: v2.0.0 or higher
- **Operating System**: Windows, macOS, or Linux

## Installation Methods

### NPM (Recommended)

```bash
npm install -g @github/copilot-cli
```

Verify the installation:

```bash
copilot --version
```

### Homebrew (macOS)

```bash
brew install copilot-cli
```

### Package Managers

Additional package managers may be available depending on your platform. Check the [official repository](https://github.com/github/cli) for updates.

## Updating

To update to the latest version:

```bash
npm install -g @github/copilot-cli@latest
```

## Uninstalling

To remove GitHub Copilot CLI:

```bash
npm uninstall -g @github/copilot-cli
```

## Troubleshooting Installation

**Issue**: Command not found after installation
- Ensure npm's global bin directory is in your PATH
- Try restarting your terminal

**Issue**: Permission denied
- Use `sudo` with npm or configure npm to avoid permission issues

See the [troubleshooting guide](/github-copilot/cli/guides/troubleshooting) for more help.
