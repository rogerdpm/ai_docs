---
title: Installation
description: Install GitHub Copilot SDK in your project.
---

## Prerequisites

Before installing the SDK, ensure you have:

- **Node.js**: v16.0.0 or higher
- **npm**: v7.0.0 or higher
- **TypeScript**: v4.5.0 or higher (if using TypeScript)
- **Git**: v2.0.0 or higher

## Installation via NPM

```bash
npm install @github/copilot-sdk
```

## Installation via Yarn

```bash
yarn add @github/copilot-sdk
```

## Installation via pnpm

```bash
pnpm add @github/copilot-sdk
```

## Verify Installation

Check that the SDK is installed correctly:

```bash
npm list @github/copilot-sdk
```

You should see the installed version.

## Quick Test

Create a simple test file:

```javascript
const { CopilotSDK } = require('@github/copilot-sdk');

console.log('GitHub Copilot SDK installed successfully!');
```

Run it:

```bash
node test.js
```

## Updating the SDK

Update to the latest version:

```bash
npm install @github/copilot-sdk@latest
```

## Uninstalling

Remove the SDK:

```bash
npm uninstall @github/copilot-sdk
```

## Troubleshooting Installation

### "npm ERR! 404 Not Found"

Ensure the package name is correct:
```bash
npm search @github/copilot-sdk
```

### Module not found errors

Clear npm cache and reinstall:

```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### TypeScript compilation errors

Install TypeScript definitions:

```bash
npm install --save-dev @types/node
```

## Next Steps

- [Authentication](/github-copilot/sdk/getting-started/authentication/)
- [Quick Start](/github-copilot/sdk/getting-started/quickstart/)
- [API Reference](/github-copilot/sdk/reference/)
