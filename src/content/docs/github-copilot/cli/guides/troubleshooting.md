---
title: Troubleshooting
description: Solutions to common issues with GitHub Copilot CLI.
---

## Common Issues

### Authentication Problems

**Error: "Authentication failed"**
- Clear your auth cache: `copilot auth logout`
- Re-authenticate: `copilot auth`
- Ensure your GitHub account has Copilot access

**Error: "Token expired"**
- Run `copilot auth` to refresh
- Tokens auto-refresh, but manual refresh helps sometimes

### Command Issues

**Error: "Command not found: copilot"**
- Verify installation: `npm list -g @github/copilot-cli`
- Check PATH: `echo $PATH`
- Reinstall if needed: `npm install -g @github/copilot-cli@latest`

**Error: "Permission denied"**
- Check file permissions
- Use `sudo npm install -g` if necessary
- Configure npm to avoid permission issues

### Poor Response Quality

**Copilot giving unhelpful responses?**
1. Provide more context in your prompt
2. Specify the programming language
3. Include constraints and requirements
4. Use the `--context` flag

**Code suggestions seem generic?**
- Be more specific in your prompt
- Provide code examples
- Mention the framework/library you're using
- Check the [advanced usage](/github-copilot/cli/guides/advanced-usage) guide

### Performance Issues

**Slow responses?**
- Check your internet connection
- Reduce input size with pipes and filters
- Try `--max-tokens` to limit output
- Check system resources

**High CPU/Memory usage?**
- Limit concurrent operations
- Review the [performance tips](/github-copilot/cli/guides/advanced-usage#performance-tips)
- Check for background processes

## Debug Mode

Enable verbose logging:

```bash
COPILOT_DEBUG=1 copilot "your command"
```

## Getting Help

### Check logs

```bash
copilot logs
```

### Report Issues

Visit the [GitHub Issues page](https://github.com/github/cli/issues) to:
- Search for existing issues
- Report new bugs with detailed information
- Request features

### Support Resources

- [Official Documentation](https://github.com/github/cli)
- [Community Discussions](https://github.com/github/cli/discussions)
- [GitHub Support](https://support.github.com)

## Advanced Troubleshooting

### Clear Cache

```bash
rm -rf ~/.config/github-copilot/cache
```

### Reset Configuration

```bash
rm ~/.config/github-copilot/config.json
copilot auth
```

### Diagnostic Information

```bash
copilot diagnostic
```

## Still Having Issues?

Try these steps:
1. Check this guide for your specific error
2. Review recent [GitHub issues](https://github.com/github/cli/issues)
3. Ask in [GitHub Discussions](https://github.com/github/cli/discussions)
4. Contact GitHub Support with diagnostic output

See [advanced usage](/github-copilot/cli/guides/advanced-usage) for configuration options.
