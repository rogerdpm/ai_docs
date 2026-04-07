---
title: CLI Commands Reference
description: Complete reference of GitHub Copilot CLI commands, options, and configuration.
---

## Command-Line Commands

The following table shows the main commands available in GitHub Copilot CLI:

| Command | Purpose |
|---------|---------|
| `copilot` | Launch the interactive user interface. |
| `copilot help [topic]` | Display help information. Help topics include: `config`, `commands`, `environment`, `logging`, and `permissions`. |
| `copilot init` | Initialize Copilot custom instructions for this repository. |
| `copilot update` | Download and install the latest version. |
| `copilot version` | Display version information and check for updates. |
| `copilot login` | Authenticate with Copilot via the OAuth device flow. Accepts `--host HOST` to specify the GitHub host URL (default: `https://github.com`). |
| `copilot logout` | Sign out of GitHub and remove stored credentials. |
| `copilot plugin` | Manage plugins and plugin marketplaces. |

## Interactive Interface Global Shortcuts

Use these shortcuts while in the interactive CLI interface:

| Shortcut | Purpose |
|----------|---------|
| `@ FILENAME` | Include file contents in the context. |
| `Ctrl+X` then `/` | After you have started typing a prompt, this allows you to run a slash command. |
| `Esc` | Cancel the current operation. |
| `! COMMAND` | Execute a command in your local shell, bypassing Copilot. |
| `Ctrl+C` | Cancel operation / clear input. Press twice to exit. |
| `Ctrl+D` | Shutdown. |
| `Ctrl+L` | Clear the screen. |
| `Shift+Tab` | Cycle between standard, plan, and autopilot mode. |

## Timeline Navigation Shortcuts

These shortcuts help you navigate the response timeline:

| Shortcut | Purpose |
|----------|---------|
| `Ctrl+O` | While there is nothing in the prompt input, this expands recent items in Copilot's response timeline to show more details. |
| `Ctrl+E` | While there is nothing in the prompt input, this expands all items in Copilot's response timeline. |
| `Ctrl+T` | Expand/collapse display of reasoning in responses. |

## Editing and Navigation Shortcuts

These shortcuts help with text editing and cursor movement:

| Shortcut | Purpose |
|----------|---------|
| `Ctrl+A` | Move to beginning of the line (when typing). |
| `Ctrl+B` | Move to the previous character. |
| `Ctrl+E` | Move to end of the line (when typing). |
| `Ctrl+F` | Move to the next character. |
| `Ctrl+G` | Edit the prompt in an external editor. |
| `Ctrl+H` | Delete the previous character. |
| `Ctrl+K` | Delete from cursor to end of the line. |
| `Ctrl+U` | Delete from cursor to beginning of the line. |
| `Ctrl+W` | Delete the previous word. |
| `Home` | Move to the start of the current line. |
| `End` | Move to the end of the current line. |
| `Ctrl+Home` | Move to the start of the text. |
| `Ctrl+End` | Move to the end of the text. |
| `Meta+←/→` | Move the cursor by a word. |
| `↑/↓` | Navigate the command history. |

## Slash Commands

Slash commands are special commands you can use in the interactive interface to control various aspects of Copilot CLI:

### Session and Context Management

| Command | Purpose |
|---------|---------|
| `/clear`, `/new` | Clear the conversation history. |
| `/context` | Show the context window token usage and visualization. |
| `/cwd`, `/cd [PATH]` | Change the working directory or display the current directory. |
| `/session [checkpoints [n]\|files\|plan\|rename NAME]` | Show session information and a workspace summary. Use subcommands for details. |
| `/resume [SESSION-ID]` | Switch to a different session by choosing from a list (optionally specify a session ID). |
| `/rename NAME` | Rename the current session (alias for `/session rename`). |
| `/usage` | Display session usage metrics and statistics. |
| `/share [file\|gist] [PATH]` | Share the session to a Markdown file or GitHub gist. |

### Models and Agents

| Command | Purpose |
|---------|---------|
| `/model`, `/models [MODEL]` | Select the AI model you want to use. |
| `/agent` | Browse and select from available agents (if any). |

### Task Execution

| Command | Purpose |
|---------|---------|
| `/plan [PROMPT]` | Create an implementation plan before coding. |
| `/delegate [PROMPT]` | Delegate changes to a remote repository with an AI-generated pull request. |
| `/review [PROMPT]` | Run the code review agent to analyze changes. |
| `/fleet [PROMPT]` | Enable parallel subagent execution of parts of a task. |

### File and Directory Access

| Command | Purpose |
|---------|---------|
| `/add-dir PATH` | Add a directory to the allowed list for file access. |
| `/list-dirs` | Display all of the directories for which file access has been allowed. |
| `/diff` | Review the changes made in the current directory. |

### Configuration and Setup

| Command | Purpose |
|---------|---------|
| `/mcp [show\|add\|edit\|delete\|disable\|enable] [SERVER-NAME]` | Manage the MCP server configuration. |
| `/lsp [show\|test\|reload\|help] [SERVER-NAME]` | Manage the language server configuration. |
| `/plugin [marketplace\|install\|uninstall\|update\|list] [ARGS...]` | Manage plugins and plugin marketplaces. |
| `/skills [list\|info\|add\|remove\|reload] [ARGS...]` | Manage skills for enhanced capabilities. |
| `/init` | Initialize Copilot custom instructions and agentic features for this repository. |

### Permissions and Access

| Command | Purpose |
|---------|---------|
| `/allow-all`, `/yolo` | Enable all permissions (tools, paths, and URLs). |
| `/reset-allowed-tools` | Reset the list of allowed tools. |

### User and Account Management

| Command | Purpose |
|---------|---------|
| `/login` | Log in to Copilot. |
| `/logout` | Log out of Copilot. |
| `/user [show\|list\|switch]` | Manage the current GitHub user. |

### Display and Interface

| Command | Purpose |
|---------|---------|
| `/theme [show\|set\|list] [auto\|THEME-ID]` | View or configure the terminal theme. |
| `/experimental [on\|off]` | Toggle or turn on/off experimental features. |
| `/terminal-setup` | Configure the terminal for multiline input support (Shift+Enter and Ctrl+Enter). |

### Miscellaneous

| Command | Purpose |
|---------|---------|
| `/ide` | Connect to an IDE workspace. |
| `/help` | Show the help for interactive commands. |
| `/feedback` | Provide feedback about the CLI. |
| `/exit`, `/quit` | Exit the CLI. |

## Command-Line Options

Use these options when launching Copilot CLI from the command line:

### Authentication and Configuration

| Option | Purpose |
|--------|---------|
| `--host HOST` | Specify the GitHub host URL (used with `login`). |
| `--config-dir PATH` | Set the configuration directory (default: `~/.copilot`). |

### Model and AI Settings

| Option | Purpose |
|--------|---------|
| `--model MODEL` | Set the AI model you want to use. |
| `--continue` | Resume the most recent session. |
| `--resume [SESSION-ID]` | Resume a previous interactive session. |
| `-i PROMPT`, `--interactive PROMPT` | Start an interactive session and execute this prompt. |
| `-p PROMPT`, `--prompt PROMPT` | Execute a prompt programmatically (exits after completion). |

### Permissions and Tool Control

| Option | Purpose |
|--------|---------|
| `--allow-all` | Enable all permissions (equivalent to `--allow-all-tools --allow-all-paths --allow-all-urls`). |
| `--allow-all-tools` | Allow all tools to run automatically without confirmation. Required for programmatic use. |
| `--allow-all-paths` | Disable file path verification and allow access to any path. |
| `--allow-all-urls` | Allow access to all URLs without confirmation. |
| `--allow-tool [TOOLS...]` | Specify tools the CLI has permission to use. |
| `--deny-tool [TOOLS...]` | Specify tools the CLI does not have permission to use. |
| `--allow-url [URLS...]` | Allow access to specific URLs or domains. |
| `--deny-url [URLS...]` | Deny access to specific URLs or domains (takes precedence). |
| `--allow-dir PATH` | Add a directory to the allowed list for file access (can be used multiple times). |
| `--disallow-temp-dir` | Prevent automatic access to the system temporary directory. |
| `--reset-allowed-tools` | Reset the list of allowed tools. |
| `--yolo` | Enable all permissions (equivalent to `--allow-all`). |
| `--no-ask-user` | Disable the `ask_user` tool (agent works autonomously). |

### MCP and Tool Configuration

| Option | Purpose |
|--------|---------|
| `--add-github-mcp-tool TOOL` | Add a GitHub MCP server tool to enable. |
| `--add-github-mcp-toolset TOOLSET` | Add a GitHub MCP server toolset to enable. |
| `--enable-all-github-mcp-tools` | Enable all GitHub MCP server tools. |
| `--disable-mcp-server SERVER-NAME` | Disable a specific MCP server. |
| `--disable-builtin-mcps` | Disable all built-in MCP servers. |
| `--additional-mcp-config JSON` | Add an MCP server for this session only (JSON string or file). |
| `--available-tools [TOOLS...]` | Specify only the tools that will be available to the model. |
| `--excluded-tools [TOOLS...]` | Specify tools that will not be available to the model. |
| `--disable-parallel-tools-execution` | Disable parallel execution of tools. |

### Automation and Autopilot

| Option | Purpose |
|--------|---------|
| `--autopilot` | Enable autopilot continuation in prompt mode. |
| `--max-autopilot-continues COUNT` | Maximum number of continuation messages in autopilot mode. |
| `--agent AGENT` | Specify a custom agent to use. |

### Logging and Debugging

| Option | Purpose |
|--------|---------|
| `--log-level LEVEL` | Set the log level (none, error, warning, info, debug, all, default). |
| `--log-dir DIRECTORY` | Set the log file directory (default: `~/.copilot/logs/`). |

### Display and Output Options

| Option | Purpose |
|--------|---------|
| `-s`, `--silent` | Output only the agent response (without usage statistics). |
| `--no-color` | Disable all color output. |
| `--plain-diff` | Disable rich diff rendering. |
| `--screen-reader` | Enable screen reader optimizations. |
| `--banner` | Show the startup banner. |
| `--no-color` | Disable color output. |
| `--alt-screen [VALUE]` | Use the terminal alternate screen buffer (`on` or `off`). |
| `--no-alt-screen` | Disable the terminal alternate screen buffer. |
| `--stream MODE` | Enable or disable streaming mode. |

### Custom Instructions and Features

| Option | Purpose |
|--------|---------|
| `--no-custom-instructions` | Disable loading of custom instructions from configuration files. |
| `--experimental` | Enable experimental features. |
| `--no-experimental` | Disable experimental features. |

### Updates and Version

| Option | Purpose |
|--------|---------|
| `--no-auto-update` | Disable downloading CLI updates automatically. |
| `-v`, `--version` | Show version information. |
| `-h`, `--help` | Display help. |

### Other Options

| Option | Purpose |
|--------|---------|
| `--share [PATH]` | Share a session to a Markdown file after completion. |
| `--share-gist` | Share a session to a secret GitHub gist after completion. |
| `--bash-env [VALUE]` | Enable `BASH_ENV` support for bash shells. |
| `--no-bash-env` | Disable `BASH_ENV` support for bash shells. |

## Tool Permission Patterns

Tool permission patterns allow fine-grained control over what tools the CLI can use. Patterns use the format `Kind(argument)`, where the argument is optional.

### Permission Pattern Kinds

| Kind | Description | Example Patterns |
|------|-------------|------------------|
| `shell` | Shell command execution | `shell(git push)`, `shell(git:*)`, `shell` |
| `write` | File creation or modification | `write`, `write(src/*.ts)` |
| `read` | File or directory reads | `read`, `read(.env)` |
| `url` | URL access via web-fetch or shell | `url(github.com)`, `url(https://*.api.com)` |
| `memory` | Storing facts to agent memory | `memory` |
| SERVER-NAME | MCP server tool invocation | `MyMCP(create_issue)`, `MyMCP` |

### Permission Pattern Rules

- For `shell` rules, the `:*` suffix matches the command stem followed by a space, preventing partial matches.
  - Example: `shell(git:*)` matches `git push` and `git pull` but not `gitea`
- Deny rules always take precedence over allow rules, even when `--allow-all` is set.

### Example Permission Patterns

```bash
# Allow all git commands except git push
copilot --allow-tool 'shell(git:*)' --deny-tool 'shell(git push)'

# Allow a specific MCP server tool
copilot --allow-tool 'MyMCP(create_issue)'

# Allow all tools from a server
copilot --allow-tool 'MyMCP'
```

## Environment Variables

Control Copilot CLI behavior using these environment variables:

| Variable | Description |
|----------|-------------|
| `COPILOT_MODEL` | Set the AI model. |
| `COPILOT_ALLOW_ALL` | Set to `true` to allow all permissions automatically. |
| `COPILOT_AUTO_UPDATE` | Set to `false` to disable automatic updates. |
| `COPILOT_CUSTOM_INSTRUCTIONS_DIRS` | Comma-separated list of additional directories for custom instructions. |
| `COPILOT_SKILLS_DIRS` | Comma-separated list of additional directories for skills. |
| `COPILOT_EDITOR` | Editor command for interactive editing. Defaults to `vi` if none are set. |
| `COPILOT_GITHUB_TOKEN` | Authentication token (takes precedence over `GH_TOKEN` and `GITHUB_TOKEN`). |
| `GH_TOKEN` | Authentication token (takes precedence over `GITHUB_TOKEN`). |
| `GITHUB_TOKEN` | Authentication token. |
| `XDG_CONFIG_HOME` | Override the configuration directory. Default: `$HOME/.copilot`. |
| `XDG_STATE_HOME` | Override the state directory. Default: `$HOME/.copilot`. |
| `USE_BUILTIN_RIPGREP` | Set to `false` to use the system ripgrep instead of the bundled version. |
| `PLAIN_DIFF` | Set to `true` to disable rich diff rendering. |
| `COLORFGBG` | Fallback for dark/light terminal background detection. |
| `COPILOT_CLI_ENABLED_FEATURE_FLAGS` | Comma-separated list of feature flags to enable. |

## Configuration File Settings

User settings are stored in `~/.copilot/config.json`. Project-level settings can be placed in `.copilot/settings.json` (committed) or `.copilot/settings.local.json` (personal overrides). Settings cascade from user to project to local, with more specific scopes overriding general ones.

### Core Configuration Keys

| Key | Type | Default | Description |
|-----|------|---------|-------------|
| `model` | string | varies | AI model to use (see `/model` command) |
| `allowed_urls` | string[] | `[]` | URLs or domains allowed without prompting |
| `denied_urls` | string[] | `[]` | URLs or domains blocked |
| `auto_update` | boolean | `true` | Automatically download CLI updates |
| `experimental` | boolean | `false` | Enable experimental features |
| `log_level` | string | `"default"` | Logging verbosity (none, error, warning, info, debug, all) |
| `stream` | boolean | `true` | Enable streaming responses |
| `render_markdown` | boolean | `true` | Render Markdown in terminal output |

### Display and Interface

| Key | Type | Default | Description |
|-----|------|---------|-------------|
| `banner` | string | `"once"` | Animated banner display frequency (always, once, never) |
| `theme` | string | `"auto"` | Terminal color theme (auto, dark, light) |
| `alt_screen` | boolean | `false` | Use the terminal alternate screen buffer |
| `screen_reader` | boolean | `false` | Enable screen reader optimizations |
| `beep` | boolean | `true` | Play an audible beep when attention is required |
| `update_terminal_title` | boolean | `true` | Show the current intent in the terminal title |

### Git and Commits

| Key | Type | Default | Description |
|-----|------|---------|-------------|
| `include_coauthor` | boolean | `true` | Add a `Co-authored-by` trailer to git commits |

### Security and Permissions

| Key | Type | Default | Description |
|-----|------|---------|-------------|
| `trusted_folders` | string[] | `[]` | Folders with pre-granted file access |
| `store_token_plaintext` | boolean | `false` | Store tokens in plaintext when no keychain |

### AI and Reasoning

| Key | Type | Default | Description |
|-----|------|---------|-------------|
| `reasoning_effort` | string | `"medium"` | Reasoning effort level (low, medium, high, xhigh) |

### Custom Features

| Key | Type | Default | Description |
|-----|------|---------|-------------|
| `launch_messages` | string[] | `[]` | Custom messages shown randomly on startup |
| `compact_paste` | boolean | `true` | Collapse large pastes into compact tokens |
| `custom_agents.default_local_only` | boolean | `false` | Only use local custom agents |
| `bash_env` | boolean | `false` | Enable `BASH_ENV` support for bash shells |
| `streamer_mode` | boolean | `false` | Hide preview model names and quota details |

## See Also

For more information, see:

- [Configuration Guide](/github-copilot/cli/getting-started/configure/)
- [Troubleshooting](/github-copilot/cli/guides/troubleshooting/)
- [Best Practices](/github-copilot/cli/examples/best-practices/)
