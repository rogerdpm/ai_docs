---
title: Best Practices
description: Best practices for getting the most out of GitHub Copilot CLI.
---

## Prompt Writing

### Be Specific

❌ **Bad:**
```bash
copilot "write code"
```

✅ **Good:**
```bash
copilot "write a function to calculate factorial recursively in Python"
```

### Provide Context

❌ **Bad:**
```bash
copilot "fix this"
```

✅ **Good:**
```bash
copilot "fix this JavaScript TypeError: Cannot read property 'map' of undefined"
```

### Include Constraints

❌ **Bad:**
```bash
copilot "optimize this code"
```

✅ **Good:**
```bash
copilot "optimize this code for readability, keeping logic intact, avoid new dependencies"
```

### Use Examples

❌ **Bad:**
```bash
copilot "create a API response formatter"
```

✅ **Good:**
```bash
copilot "create API response formatter that transforms {id, name, email} to {userId, fullName, contact}"
```

## Input Management

### Filter Large Files

```bash
# Be smart about input size
head -100 huge_file.js | copilot "analyze structure"

# Use grep to extract relevant sections
grep -A 10 "function myFunc" file.js | copilot explain
```

### Use Pipes Efficiently

```bash
# Good: Targeted input
git diff src/utils/ | copilot review

# Bad: Too much irrelevant context
git diff | copilot review  # Reviews entire codebase
```

### Avoid Sensitive Data

```bash
# Remove secrets before piping
cat config.json | grep -v "password\|token" | copilot "suggest improvements"
```

## Response Quality

### Specify Output Format

```bash
# Get JSON for parsing
copilot --json "list functions" > functions.json

# Get markdown for documentation
copilot --format markdown "explain this" > explanation.md

# Stream for long responses
copilot --stream "write a detailed guide"
```

### Control Response Length

```bash
# Brief answer
copilot --max-tokens 300 "quick summary"

# Detailed answer
copilot --max-tokens 2000 "comprehensive solution"
```

### Set Appropriate Temperature

```bash
# Deterministic (e.g., refactoring)
copilot --temperature 0.0 "refactor this code"

# Creative (e.g., brainstorming)
copilot --temperature 0.8 "suggest design patterns"
```

## Workflow Optimization

### Chain Commands Effectively

```bash
# Good: Sequential processing
git diff | copilot explain | copilot suggest

# Less useful
git diff | copilot explain | copilot explain
```

### Use Configuration Files

Create project-specific config:

```json
// copilot.json
{
  "language": "typescript",
  "temperature": 0.5,
  "maxTokens": 1500
}
```

Usage:
```bash
copilot --config ./copilot.json "your query"
```

### Create Aliases

```bash
# Add to .bashrc or .zshrc
alias cop-code='copilot "generate code"'
alias cop-test='copilot test'
alias cop-doc='copilot --format markdown'
alias cop-review='copilot review'
alias cop-fast='copilot --temperature 0 --max-tokens 300'
```

## Security & Privacy

### Never Pipe Secrets

```bash
# Bad: Contains credentials
cat .env | copilot "explain this"

# Good: Filter first
grep -v "SECRET\|KEY\|TOKEN" .env | copilot "suggest improvements"
```

### Be Careful with Sensitive Code

```bash
# Extract and anonymize before sending
cat private_api.js | sed 's/apiKey123/API_KEY/g' | copilot review
```

### Store Results Securely

```bash
# Don't commit analysis output as-is
copilot review < sensitive.js > review.txt
# Review review.txt before committing - remove any exposed secrets
rm review.txt  # Don't commit
```

## Code Review Best Practices

### Remove Old Comments

```bash
# Clean up old review comments before analysis
git diff | grep -v "^[+-].*//.*DEPRECATED\|OLD" | copilot review
```

### Focus on Key Changes

```bash
# Review only changed functions
git diff -U0 | grep -A 5 "^@@" | copilot review
```

### Use Staged Changes

```bash
# Review only what you're about to commit
git diff --staged | copilot review
```

## Testing Practices

### Generate Tests Incrementally

```bash
# Test one function at a time
grep -A 20 "function calculate" math.js | copilot test

# Don't overwhelm with entire files
# cat huge_file.js | copilot test  # Too large
```

### Verify Generated Tests

```bash
# Generate then review
copilot test < component.tsx > generated.test.tsx
npm test generated.test.tsx
```

### Test Edge Cases

```bash
copilot "write comprehensive tests for this function including edge cases like null, empty arrays, negative numbers"
```

## Performance Tips

### Cache Results

```bash
# Store useful outputs
git diff | copilot review > last_review.txt

# Reuse analysis without re-querying
cat last_review.txt
```

### Batch Related Queries

```bash
# Good: One prompt with multiple asks
copilot "explain this code AND suggest improvements AND generate tests"

# Less efficient: Multiple separate queries
copilot "explain this code"
copilot "suggest improvements"
copilot "generate tests"
```

### Monitor Usage

```bash
# Check your usage
copilot usage

# View logs for performance
COPILOT_DEBUG=1 copilot "your query" 2>&1 | tee debug.log
```

## Error Handling

### When Results Are Wrong

1. **Add more context**: Include language, version, framework
2. **Be more specific**: Add examples or contraints
3. **Try a different approach**: Rephrase the question
4. **Check configuration**: Verify temperature and tokens settings

```bash
# Retry with better context
copilot --context "React 18, TypeScript, strict mode" "explain this hook"
```

### Validate All Code

```bash
# Never trust generated code without review
copilot "write a function" > generated.js

# Test it
node -c generated.js  # Check syntax
npm test generated.js # Run tests
```

## Team Collaboration

### Share Useful Prompts

Document effective prompts in team wiki:

```markdown
# Effective Copilot Prompts

## Code Review
```bash
git diff | copilot review
```

## Generate Tests
```bash
copilot test --framework jest < file.tsx
```
```

### Create Team Guides

```bash
# Document your team's best practices
cat copilot-team-guide.md
```

### Standards for AI-Generated Code

1. Always review thoroughly
2. Add team review before merging
3. Add tests (human or AI-generated)
4. Comment AI-generated sections
5. Verify logic and security

Example comment:
```javascript
// Generated by Copilot - reviewed by [name]
function calculateTax(amount) {
  return amount * 0.08;
}
```

## Continuous Improvement

### Track What Works

Keep a log of effective prompts and techniques:

```bash
# Create a personal knowledge base
echo "Effective prompt for React optimization:" >> my-prompts.md
echo 'copilot --context "React, performance" "optimize this component"' >> my-prompts.md
```

### Learn from Results

- Save good outputs as examples
- Note what temperature/token settings work best
- Track command success rates
- Adapt based on results

### Stay Updated

- Check for CLI updates: `npm outdated @github/copilot-cli`
- Review GitHub Copilot blog for tips
- Watch for new features and models

## Next Steps

- Explore [common workflows](/github-copilot/cli/examples/common-workflows)
- Check [command reference](/github-copilot/cli/reference/commands)
- Review [advanced usage](/github-copilot/cli/guides/advanced-usage)
