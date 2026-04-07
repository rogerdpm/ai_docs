---
title: Create Agent Skills
description: Create custom agent skills to extend GitHub Copilot CLI capabilities for specific tasks and workflows.
---

Agent skills are folders containing instructions, scripts, and resources that Copilot loads when relevant to improve its performance in specialized tasks.

## Overview

Skills allow you to encapsulate domain knowledge in a reusable format. When you create a skill, Copilot can automatically use it based on your prompt and the skill's description, enabling specialized behavior for particular workflows.

## Skill Types

### Project Skills
Project-specific skills stored in your repository:
- Location: `.github/skills/` or `.claude/skills/`
- Use case: Repository-specific workflows and standards
- Shared with team members via version control

### Personal Skills
Reusable across multiple projects:
- Location: `~/.copilot/skills/` or `~/.claude/skills/`
- Use case: Personal preferences and workflows
- Available across all your projects

## Creating a Skill

### Step 1: Create the Skill Directory

```bash
# For project skills
mkdir -p .github/skills/skill-name

# For personal skills
mkdir -p ~/.copilot/skills/skill-name
```

Skill directory names should be lowercase with hyphens for spaces.

### Step 2: Create the SKILL.md File

Every skill requires a `SKILL.md` file with YAML frontmatter and instructions:

```markdown
---
name: skill-name
description: Clear description of what this skill does and when to use it.
license: optional-license-type
---

Your detailed instructions here. Include:
- Step-by-step guidance
- Examples for Copilot to follow
- Resources or scripts to use
- Best practices and patterns
```

### Required Fields

- **name**: Unique lowercase identifier using hyphens for spaces
- **description**: What the skill does and when Copilot should use it

### Optional Fields

- **license**: License information for the skill

### Step 3: Add Supporting Resources

Include scripts, examples, or templates your skill references:

```
.github/skills/api-documentation/
├── SKILL.md
├── api-template.ts
├── example.md
└── validation-script.sh
```

## Using Agent Skills

### Automatic Usage

Copilot automatically uses skills based on your prompt and the skill's description:

```bash
# Copilot automatically loads relevant skills
copilot "Debug the failing GitHub Actions workflow"
```

### Explicit Usage

Request a specific skill with the `/` prefix:

```bash
copilot "Use the /frontend-design skill to create a responsive navigation component"
```

## Skill Management

### List Available Skills

```bash
/skills list
# or ask naturally:
# "What skills do you have?"
```

### Enable or Disable Skills

```bash
/skills
# Use arrow keys and space bar to toggle skills on/off
```

### Get Skill Information

```bash
/skills info
# Shows skill details including location and description
```

### Add a Custom Skills Location

```bash
/skills add
# Add an alternative directory to store skills
```

### Reload Skills

```bash
/skills reload
# Reload skills during a session without restarting the CLI
```

### Remove Skills

```bash
/skills remove SKILL-DIRECTORY
# Remove a locally added skill (not from plugins)
```

## Best Practices

### Skill Design

- **Focused scope**: Each skill should address a specific domain
- **Clear description**: Write descriptions that help Copilot know when to use the skill
- **Examples included**: Provide examples of expected input and output
- **Well-documented**: Include comments explaining the reasoning

### Skill Structure

```markdown
---
name: skill-name
description: Used when developer needs to [specific task]. Includes [specific guidelines].
---

## Overview
What this skill enables...

## When to Use
Trigger conditions...

## Key Guidelines
1. First pattern to follow
2. Second pattern to follow
3. Formatting requirements...

## Example
Here's how to apply this skill:

[Concrete example showing input and expected output]

## Available Resources
- Template files that can be referenced
- Helper scripts included in the skill directory
```

### Naming Conventions

- Skill directories: lowercase with hyphens (`api-documentation`, `test-generation`)
- Skill names in SKILL.md: match directory name
- Resources: descriptive names (`template.ts`, `validation.sh`)

## Skills vs Custom Instructions

| Aspect | Skills | Custom Instructions |
|--------|--------|-------------------|
| **Scope** | Specialized, task-specific | General, always relevant |
| **Usage** | Loaded when relevant | Always available |
| **Size** | Detailed with resources | Concise guidelines |
| **Examples** | Extensive examples | Brief guidelines |

Use **custom instructions** for repository standards and coding guidelines. Use **skills** for detailed workflows that only apply to specific tasks.

## Example: GitHub Actions Debugging Skill

```markdown
---
name: github-actions-debugging
description: Guide for debugging failing GitHub Actions workflows. Use when asked to handle GitHub Actions failures or troubleshoot workflow issues.
---

## Overview
This skill guides the debugging process for GitHub Actions workflows using the GitHub MCP Server tools.

## Debugging Process

1. **List workflow runs**: Use the `list_workflow_runs` tool to get recent workflow runs and their status
2. **Summarize failures**: Use `summarize_job_log_failures` to get AI summaries without overwhelming context
3. **Get detailed logs**: Use `get_job_logs` or `get_workflow_run_logs` for full log details if needed
4. **Reproduce locally**: Try to reproduce the failure in your own environment
5. **Fix and verify**: Apply fixes and verify they work before committing

## Key Guidelines
- Always start with workflow run listing
- Summarize logs before reading full logs
- Document the root cause
- Test fixes locally when possible
```

## Example: API Documentation Skill

```markdown
---
name: api-documentation
description: Generate comprehensive API documentation. Use when creating or updating API documentation, including endpoint specs, parameters, examples, and error codes.
---

## Documentation Structure

1. **Introduction**: Overview and quick start
2. **Authentication**: Auth methods and setup
3. **Endpoints**: Detailed endpoint documentation
4. **Parameters**: Request and response schemas
5. **Examples**: Code examples in multiple languages
6. **Error Handling**: Common errors and solutions

## Reference Template
See `api-template.md` for the complete documentation structure.

## Example Implementation
See `example-api-docs.md` for a complete, documented example.
```

## Next Steps

- Create your first skill for a repeating task
- Store project skills in `.github/skills/` for team sharing
- Test skills with natural language prompts
- Iterate based on how well Copilot applies the skill
