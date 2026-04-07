// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	server: {
		port: 4321,
	},
	integrations: [
		starlight({
			title: 'ATC Docs',
			description: 'Comprehensive documentation for the GitHub Copilot ecosystem',
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/github/cli' }],
			sidebar: [
				{
					label: '🤖 GitHub Copilot',
					items: [
						{
							label: '🖥️ Copilot CLI',
							items: [
								{
									label: 'Getting Started',
									items: [
										{ label: 'Installation', slug: 'github-copilot/cli/getting-started/installation' },
										{ label: 'Authentication', slug: 'github-copilot/cli/getting-started/authentication' },
										{
											label: 'Configure CLI',
											items: [
												{ label: 'Overview', slug: 'github-copilot/cli/getting-started/configure' },
												{ label: 'Models', slug: 'github-copilot/cli/getting-started/configure/models' },
												{ label: 'Providers', slug: 'github-copilot/cli/getting-started/configure/providers' },
												{ label: 'Environment Variables', slug: 'github-copilot/cli/getting-started/configure/environment' },
												{ label: 'Defaults', slug: 'github-copilot/cli/getting-started/configure/defaults' },
												{ label: 'Custom Commands', slug: 'github-copilot/cli/getting-started/configure/custom-commands' },
											],
										},
										{ label: 'Quick Start', slug: 'github-copilot/cli/getting-started/quickstart' },
									],
								},
								{
									label: 'Guides',
									items: [
										{ label: 'Basic Commands', slug: 'github-copilot/cli/guides/basic-commands' },
										{ label: 'Advanced Usage', slug: 'github-copilot/cli/guides/advanced-usage' },
										{ label: 'Agent Skills', slug: 'github-copilot/cli/guides/agent-skills' },
										{ label: 'IDE Integration', slug: 'github-copilot/cli/guides/integration' },
										{ label: 'Troubleshooting', slug: 'github-copilot/cli/guides/troubleshooting' },
									],
								},
								{
									label: 'Reference',
									items: [
										{ label: 'Commands', slug: 'github-copilot/cli/reference/commands' },
										{ label: 'Options & Flags', slug: 'github-copilot/cli/reference/options' },
										{ label: 'Configuration', slug: 'github-copilot/cli/reference/config' },
										{ label: 'Limitations', slug: 'github-copilot/cli/reference/limitations' },
									],
								},
								{
									label: 'Examples',
									items: [
										{ label: 'Common Workflows', slug: 'github-copilot/cli/examples/common-workflows' },
										{ label: 'Best Practices', slug: 'github-copilot/cli/examples/best-practices' },
									],
								},
								{
									label: 'Cookbooks',
									items: [
										{ label: 'Overview', slug: 'github-copilot/cli/cookbooks' },
									],
								},
							],
						},
						{
							label: '📦 Copilot SDK',
							items: [
								{
									label: 'Getting Started',
									items: [
										{ label: 'Installation', slug: 'github-copilot/sdk/getting-started/installation' },
										{ label: 'Authentication', slug: 'github-copilot/sdk/getting-started/authentication' },
										{ label: 'Quick Start', slug: 'github-copilot/sdk/getting-started/quickstart' },
									],
								},
								{
									label: 'Guides',
									items: [
										{ label: 'Basic Usage', slug: 'github-copilot/sdk/guides/basic-usage' },
										{ label: 'Advanced Features', slug: 'github-copilot/sdk/guides/advanced-features' },
									],
								},
								{
									label: 'Reference',
									items: [
										{ label: 'API Reference', slug: 'github-copilot/sdk/reference/api' },
									],
								},
							],
						},
						{
							label: '🤖 Agents',
							items: [
								{
									label: 'Getting Started',
									items: [
										{ label: 'Overview', slug: 'github-copilot/agents/getting-started' },
									],
								},
							],
						},
					],
				},
			],
		}),
	],
});
