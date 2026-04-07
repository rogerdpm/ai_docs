---
title: Advanced Features
description: Explore advanced features of GitHub Copilot SDK.
---

## Advanced Completion Options

### Context-Aware Completions

Provide file context for better suggestions:

```javascript
const response = await client.complete({
  prompt: 'export function processData',
  language: 'typescript',
  context: {
    file: 'src/processor.ts',
    imports: ['lodash', 'axios'],
    previousCode: 'import { process } from "./utils";'
  }
});
```

### Custom Parameters

Fine-tune the model behavior:

```javascript
const response = await client.complete({
  prompt: 'your code',
  language: 'python',
  temperature: 0.3,        // Lower = more deterministic
  topP: 0.9,              // Nucleus sampling
  frequencyPenalty: 0.5,  // Reduce repetition
  presencePenalty: 0.5    // Encourage new topics
});
```

## Chat Completions

### Multi-turn Conversations

Maintain conversation history:

```javascript
const messages = [
  { role: 'system', content: 'You are a helpful coding assistant' },
  { role: 'user', content: 'How do I write async code?' },
  { role: 'assistant', content: 'You can use async/await...' },
  { role: 'user', content: 'Can you show an example?' }
];

const response = await client.chat.create({
  model: 'gpt-4',
  messages: messages
});

console.log(response.choices[0].message.content);
```

### Function Calling

Call functions with the model:

```javascript
const response = await client.chat.create({
  model: 'gpt-4',
  messages: [{ role: 'user', content: 'Get the weather' }],
  functions: [
    {
      name: 'get_weather',
      description: 'Get weather for a location',
      parameters: {
        type: 'object',
        properties: {
          location: { type: 'string' }
        }
      }
    }
  ]
});

if (response.choices[0].message.function_call) {
  const result = await handleFunctionCall(response.choices[0].message.function_call);
}
```

## Embeddings

Create embeddings for semantic search:

```javascript
const embeddings = await client.embeddings.create({
  input: ['JavaScript is great', 'TypeScript is awesome'],
  model: 'text-embedding-3-small'
});

console.log(embeddings.data[0].embedding);
```

## Batch Operations

Process multiple items efficiently:

```javascript
const items = [
  { prompt: 'function add', language: 'python' },
  { prompt: 'class Database', language: 'python' },
  { prompt: 'def recursive', language: 'python' }
];

const responses = await Promise.all(
  items.map(item => client.complete(item))
);
```

## Streaming with Event Handling

Handle streaming with events:

```javascript
const stream = await client.complete({
  prompt: 'generate code',
  stream: true
});

stream.on('chunk', (data) => {
  process.stdout.write(data.completion);
});

stream.on('error', (error) => {
  console.error('Stream error:', error);
});

stream.on('end', () => {
  console.log('\nCompletion finished');
});
```

## Rate Limiting and Retries

Handle rate limits with exponential backoff:

```javascript
async function withRetry(fn, maxRetries = 3) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error) {
      if (error.code === 'RATE_LIMITED' && i < maxRetries - 1) {
        const delay = Math.pow(2, i) * 1000;
        await new Promise(resolve => setTimeout(resolve, delay));
      } else {
        throw error;
      }
    }
  }
}

const response = await withRetry(() =>
  client.complete({
    prompt: 'your code',
    language: 'javascript'
  })
);
```

## Caching Responses

Cache API responses to reduce costs:

```javascript
const cache = new Map();

async function completeWithCache(options) {
  const key = JSON.stringify(options);
  
  if (cache.has(key)) {
    return cache.get(key);
  }
  
  const response = await client.complete(options);
  cache.set(key, response);
  
  return response;
}
```

## Telemetry and Logging

Add logging for debugging:

```javascript
const client = new CopilotSDK({
  token: process.env.GITHUB_COPILOT_TOKEN,
  onRequest: (url, options) => {
    console.log(`[Request] ${options.method} ${url}`);
  },
  onResponse: (response) => {
    console.log(`[Response] ${response.status} - ${response.statusText}`);
  }
});
```

## Next Steps

- [Examples](/github-copilot/sdk/guides/examples/)
- [API Reference](/github-copilot/sdk/reference/)
- [Troubleshooting](/github-copilot/sdk/guides/troubleshooting/)
