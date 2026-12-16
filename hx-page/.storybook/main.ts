import type {StorybookConfig} from '@storybook/react-vite';

const config: StorybookConfig = {
	'stories': [
		'../stories/**/*.mdx',
		'../stories/**/*.stories.@(js|jsx|mjs|ts|tsx)'
	],
	'addons': [
		'@chromatic-com/storybook',
		'@storybook/addon-vitest',
		'@storybook/addon-a11y',
		'@storybook/addon-docs',
		'@storybook/addon-onboarding'
	],
	'framework': '@storybook/react-vite',
	// Workspace dependencies resolve to their real paths outside node_modules, so the
	// react-docgen plugin would run over the large prebuilt bundles and block the dev
	// server for minutes. Page stories do not use docgen argTypes, so disable it.
	'typescript': {reactDocgen: false}
};
export default config;