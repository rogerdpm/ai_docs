---
title: Common Workflows
description: Real-world examples and workflows using GitHub Copilot CLI.
---

## Code Review Workflow

Review your pull request changes:

```bash
git diff origin/main | copilot review
```

**Output includes:**
- Potential bugs or issues
- Code quality suggestions
- Performance improvements
- Security concerns

## Generate Tests from Code

Create unit tests automatically:

```bash
# Test a function
copilot test < src/utils/math.js

# Test an entire file
cat src/components/Button.tsx | copilot test --framework jest
```

## Refactor Legacy Code

Improve old code with suggestions:

```bash
git show HEAD:old_file.py | copilot suggest
```

**Results:**
- Modern syntax suggestions
- Performance optimizations
- Best practice recommendations

## Commit Message Generation

Auto-generate commit messages from changes:

```bash
#!/bin/bash
# Script: generate-commit-msg.sh
git diff --staged | copilot "summarize as a commit message" --format markdown
```

Usage:
```bash
./generate-commit-msg.sh | git commit -F -
```

## Code Explanation for Documentation

Explain complex code for documentation:

```bash
# Extract important functions and explain
grep -A 20 "function calculateStats" myfile.js | copilot explain --format markdown > docs/stats-function.md
```

## API Documentation Generation

Generate API docs from code:

```bash
cat src/api/users.ts | copilot "generate OpenAPI spec for these endpoints"
```

## Bug Investigation

Analyze error logs and suggest fixes:

```bash
cat error.log | copilot "what caused this error and how to fix it"
```

## Performance Optimization

Find bottlenecks and optimize:

```bash
# Profile output to optimization suggestions
cat profile.log | copilot "optimize based on these profile results"
```

## Database Migration

Generate migration scripts:

```bash
cat current_schema.sql | copilot "generate migration script for this schema change" --language sql
```

## Dependency Upgrade

Safely upgrade packages:

```bash
# Old vs new version comparison
diff old_api.d.ts new_api.d.ts | copilot "how do I update my code for these API changes"
```

## Multi-File Analysis

Analyze relationships between files:

```bash
# Combine multiple files
cat src/userService.ts src/userController.ts | copilot "explain the data flow"
```

## Security Audit

Check code for security issues:

```bash
find src -name "*.js" | head -5 | xargs -I {} sh -c 'echo "=== {} ===" && cat {}' | copilot "identify security vulnerabilities"
```

## Documentation Generation

Create README sections:

```bash
cat src/main.ts | copilot "generate a comprehensive README section with installation, usage, and examples"
```

## Git Hook Integration

Integrate with pre-commit:

```bash
# .git/hooks/pre-commit
#!/bin/bash
git diff --cached | copilot review
if [ $? -ne 0 ]; then
    echo "Review failed. Commit aborted."
    exit 1
fi
```

Make it executable:
```bash
chmod +x .git/hooks/pre-commit
```

## Continuous Integration

Add Copilot to CI pipeline (GitHub Actions):

```yaml
name: Code Review with Copilot

on: [pull_request]

jobs:
  review:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Review PR Changes
        run: |
          git diff origin/${{ github.base_ref }} | copilot review --json > review.json
      - name: Comment with Review
        uses: actions/github-script@v6
        with:
          script: |
            const fs = require('fs');
            const review = JSON.parse(fs.readFileSync('review.json'));
            github.rest.issues.createComment({
              ...context.repo,
              issue_number: context.issue.number,
              body: review.response
            });
```

## Batch Processing

Process multiple files and aggregate results:

```bash
#!/bin/bash
# Analyze all Python files
for file in $(find . -name "*.py" -type f); do
  echo "Analyzing $file..."
  copilot review < "$file" >> analysis_report.txt
  echo "---" >> analysis_report.txt
done

echo "Analysis complete. See analysis_report.txt"
```

## Next Steps

- Learn [advanced usage](/github-copilot/cli/guides/advanced-usage)
- Check [best practices](/github-copilot/cli/examples/best-practices)
- Explore [command reference](/github-copilot/cli/reference/commands)
