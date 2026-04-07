---
title: API Reference
description: Complete API reference for GitHub Copilot SDK.
---

## CopilotSDK

Main SDK class for interacting with Copilot API.

### Constructor

```typescript
constructor(options: CopilotSDKOptions)
```

Options:

```typescript
interface CopilotSDKOptions {
  token: string;           // GitHub API token
  model?: string;          // Default model (default: 'gpt-4')
  baseURL?: string;        // API base URL
  timeout?: number;        // Request timeout in ms (default: 30000)
  retries?: number;        // Number of retries (default: 3)
}
```

### Methods

#### `complete(options: CompleteOptions): Promise<CompletionResponse>`

Generate code completion.

```typescript
interface CompleteOptions {
  prompt: string;
  language?: string;
  context?: {
    file?: string;
    imports?: string[];
    previousCode?: string;
  };
  temperature?: number;        // 0-1
  maxTokens?: number;          // 1-4096
  topP?: number;               // 0-1
  stream?: boolean;
}
```

#### `chat.create(options: ChatOptions): Promise<ChatResponse>`

Create a chat completion.

```typescript
interface ChatOptions {
  model: string;
  messages: Message[];
  temperature?: number;
  maxTokens?: number;
  functions?: FunctionDef[];
}
```

#### `explain(options: ExplainOptions): Promise<ExplanationResponse>`

Explain code functionality.

```typescript
interface ExplainOptions {
  code: string;
  language: string;
  detail?: 'brief' | 'detailed';
}
```

#### `generateTests(options: TestOptions): Promise<TestResponse>`

Generate unit tests.

```typescript
interface TestOptions {
  code: string;
  language: string;
  framework: string;
  coverage?: number;  // 0-100
}
```

## Response Types

### CompletionResponse

```typescript
interface CompletionResponse {
  completion: string;
  finishReason: 'stop' | 'length' | 'content_filter';
  usage: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
}
```

### ChatResponse

```typescript
interface ChatResponse {
  choices: Array<{
    message: {
      role: string;
      content: string;
      function_call?: {
        name: string;
        arguments: string;
      };
    };
    finishReason: string;
  }>;
  usage: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
}
```

## Error Handling

Error codes:

| Code | Description |
|------|-------------|
| `INVALID_TOKEN` | Authentication token is invalid |
| `RATE_LIMITED` | Rate limit exceeded |
| `INVALID_REQUEST` | Request payload is invalid |
| `MODEL_NOT_FOUND` | Specified model doesn't exist |
| `TIMEOUT` | Request timeout |
| `NETWORK_ERROR` | Network connectivity issue |

## Models

Available models:

- `gpt-4` (default)
- `gpt-4-turbo`
- `gpt-3.5-turbo`
- `claude-3-opus`
- `claude-3-sonnet`

## Rate Limits

Free tier:
- 100 requests/hour
- 10,000 tokens/hour

Paid tier:
- 1,000 requests/hour
- 1,000,000 tokens/month

## Next Steps

- [Basic Usage](/github-copilot/sdk/guides/basic-usage/)
- [Advanced Features](/github-copilot/sdk/guides/advanced-features/)
- [Examples](/github-copilot/sdk/guides/examples/)
