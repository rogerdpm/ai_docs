---
title: Basic Usage
description: Learn basic usage patterns with GitHub Copilot SDK.
---

## Creating a Client

Initialize the SDK client:

```javascript
const { CopilotSDK } = require('@github/copilot-sdk');

const client = new CopilotSDK({
  token: process.env.GITHUB_COPILOT_TOKEN
});
```

## Code Completion

Get code suggestions:

```javascript
const response = await client.complete({
  prompt: 'function fibonacci',
  language: 'javascript',
  context: {
    file: 'math.js',
    position: { line: 5, column: 0 }
  }
});

console.log(response.completion);
```

## Chat / Conversation

Start a conversation:

```javascript
const chat = await client.chat.create({
  model: 'gpt-4',
  messages: [
    {
      role: 'user',
      content: 'Explain how Promise works in JavaScript'
    }
  ]
});

console.log(chat.choices[0].message.content);
```

## Streaming Responses

Stream responses for real-time feedback:

```javascript
const stream = await client.complete({
  prompt: 'write a REST API',
  language: 'typescript',
  stream: true
});

for await (const chunk of stream) {
  process.stdout.write(chunk.completion);
}
```

## Error Handling

Handle errors gracefully:

```javascript
try {
  const response = await client.complete({
    prompt: 'your code',
    language: 'python'
  });
  console.log(response.completion);
} catch (error) {
  if (error.code === 'INVALID_TOKEN') {
    console.error('Authentication failed');
  } else if (error.code === 'RATE_LIMITED') {
    console.error('Rate limit exceeded');
  } else {
    console.error('Error:', error.message);
  }
}
```

## Configuration Options

Pass options to customize behavior:

```javascript
const response = await client.complete({
  prompt: 'your query',
  language: 'typescript',
  temperature: 0.7,
  maxTokens: 1500,
  topP: 0.95
});
```

## Common Patterns

### Generate from comments

```javascript
const response = await client.complete({
  prompt: '// Calculate the sum of an array',
  language: 'javascript'
});
```

### Explain code

```javascript
const explanation = await client.explain({
  code: 'function recursive(n) { return n <= 1 ? 1 : n * recursive(n-1); }',
  language: 'javascript'
});
```

### Generate tests

```javascript
const tests = await client.generateTests({
  code: 'function add(a, b) { return a + b; }',
  language: 'javascript',
  framework: 'jest'
});
```

## Next Steps

- [Advanced Features](/github-copilot/sdk/guides/advanced-features/)
- [Examples](/github-copilot/sdk/guides/examples/)
- [API Reference](/github-copilot/sdk/reference/)
- [Troubleshooting](/github-copilot/sdk/guides/troubleshooting/)
