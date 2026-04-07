---
title: Known Limitations
description: Understand current limitations of GitHub Copilot CLI.
---

## Input Limitations

### File Size

- **Maximum input size**: 100KB per request
- **Recommended**: Keep inputs under 50KB for best performance
- **Workaround**: Use pipes to filter or split large files

```bash
# Instead of large files
head -100 large_file.js | copilot "analyze structure"
```

### Context Window

- **Maximum context tokens**: 2048 (configurable to 4096)
- **Recommended**: 1024-1500 tokens for responses
- **Workaround**: Use `--max-tokens` to balance input/output

### Rate Limiting

- **Requests per minute**: 60 (free), 600 (paid)
- **Concurrent requests**: 5 per user
- **Workaround**: Combine related queries into single requests

## Language Support

### Fully Supported
- JavaScript/TypeScript
- Python
- Java
- C#
- C++
- Go
- Rust

### Partially Supported
- Ruby, PHP, Kotlin, Swift, Objective-C
- SQL variants (PostgreSQL, MySQL, SQLite)
- HTML/CSS

### Limited Support
- YAML, JSON, XML (structure understanding only)
- Compiled languages without source understanding

### Unsupported
- Binary files, images, archives
- Proprietary formats
- Encrypted or obfuscated code

### Workaround

For unsupported languages, describe the code in comments:

```bash
# Add language identifier in comment
cat file.unknown | copilot --language "my-lang" "optimize this"
```

## Model Limitations

### Response Quality

- **Accuracy**: 85-95% for common tasks
- **Novel problems**: Lower accuracy for very specific or new problems
- **Ambiguous queries**: May produce unexpected results

**Workaround**: Be specific with context and examples

### Code Generation

- **Length limit**: 3000 tokens max output
- **Complexity**: May fail on very complex algorithms
- **Context**: Better at generating when given examples

**Workaround**: Generate in stages, building up complexity

### Understanding

- **Legacy code**: Difficulty with older/uncommon patterns
- **Domain knowledge**: Requires explicit context for specialized domains
- **Comments**: Relies on code comments for understanding intent

**Workaround**: Provide abundant context and examples

## Format Limitations

### Output Formats

- **JSON output**: Limited to parseable responses
- **Streaming**: Not available for all models
- **Markdown**: Best-effort formatting (may need adjustments)

### Special Characters

- **Encoding**: UTF-8 only
- **Control characters**: May be stripped or escaped
- **Binary data**: Not supported in text mode

## Performance Limitations

### Speed

- **First request**: 2-5 seconds (including auth check)
- **Subsequent requests**: 1-3 seconds
- **Complex queries**: May take 10+ seconds
- **Network**: Depends on internet connection

### Resource Usage

- **Memory**: ~50-100MB per running instance
- **Disk**: Cache uses ~500MB maximum
- **CPU**: Minimal during request waiting

### Concurrent Operations

- **Parallel requests**: Up to 5 recommended
- **Sequential chaining**: Best practice for reliability

```bash
# Good: One after another
cat file.js | copilot review | copilot test

# Avoid: Too many parallel requests
for f in *.js; do copilot "analyze" < $f & done
wait  # Only if < 5 files
```

## Authentication Limitations

### Token Lifespan

- **Session tokens**: 8 hours
- **Refresh**: Automatic, but can be triggered manually
- **Expiration**: Requires re-authentication

### Account Requirements

- **GitHub account**: Required
- **Copilot access**: Must be enabled on account
- **Organizations**: Subject to org policies

## Availability & Reliability

### Service Status

- **Uptime SLA**: 99.5% for paid plans
- **Maintenance windows**: Typically nights/weekends
- **Incident response**: See [status page](https://status.github.com)

### Network Requirements

- **API endpoint**: `api.github.com/copilot`
- **Fallback**: Local cache for recent queries
- **Offline**: Limited functionality without connection

## Privacy & Data

### Data Retention

- **Queries**: Not retained for training
- **Responses**: Cached locally only
- **Version control**: Only your machine stores data

### Limitations to Note

- **Enterprise deployments**: May have different policies
- **EU data residency**: Check regional requirements
- **Compliance**: GDPR/HIPAA subject to agreements

## Workarounds for Common Issues

| Limitation | Workaround |
|-----------|-----------|
| File too large | Use `head`, `tail`, or `grep` to extract relevant parts |
| Rate limited | Wait a minute, combine queries, or upgrade plan |
| Poor results | Add more context, specify language, provide examples |
| Slow responses | Check network, reduce input size, try `--model fast` |
| Auth expired | Run `copilot auth` to refresh |

## Getting More Help

- Check our [troubleshooting guide](/github-copilot/cli/guides/troubleshooting)
- Review [best practices](/github-copilot/cli/examples/best-practices)
- See technical [status updates](https://status.github.com)
- Report bugs on [GitHub Issues](https://github.com/github/cli/issues)
