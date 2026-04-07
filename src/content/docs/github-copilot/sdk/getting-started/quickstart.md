---
title: Quick Start
description: Get started with GitHub Copilot SDK in 5 minutes.
---

## Installation

Install the SDK:

```bash
npm install @github/copilot-sdk
```

## Authentication

Set your GitHub token:

```bash
export GITHUB_COPILOT_TOKEN=ghp_...
```

Or pass it directly:

```javascript
const { CopilotSDK } = require('@github/copilot-sdk');

const client = new CopilotSDK({
  token: 'ghp_...'
});
```

## Your First Request

Create a simple script:

```javascript
const { CopilotSDK } = require('@github/copilot-sdk');

async function main() {
  const client = new CopilotSDK({
    token: process.env.GITHUB_COPILOT_TOKEN
  });

  const response = await client.complete({
    prompt: 'Write a function to calculate factorial',
    language: 'javascript'
  });

  console.log(response.completion);
}

main().catch(console.error);
```

Run it:

```bash
node script.js
```

## What's Next

- Learn [basic usage](/github-copilot/sdk/guides/basic-usage/)
- Explore [advanced features](/github-copilot/sdk/guides/advanced-features/)
- Review the [API reference](/github-copilot/sdk/reference/)
- Check out [examples](/github-copilot/sdk/guides/examples/)

## Troubleshooting

Having issues? Check the [troubleshooting guide](/github-copilot/sdk/guides/troubleshooting/).

## Next Steps

- [Installation](/github-copilot/sdk/getting-started/installation/)
- [Authentication](/github-copilot/sdk/getting-started/authentication/)
- [Basic Usage](/github-copilot/sdk/guides/basic-usage/)
