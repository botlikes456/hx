import {storybookTest} from '@storybook/addon-vitest/vitest-plugin';
import {readFileSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {defineConfig} from 'vite-plus';
import {playwright} from 'vite-plus/test/browser-playwright';

const dirname = typeof __dirname !== 'undefined' ? __dirname : path.dirname(fileURLToPath(import.meta.url));
const pkg = JSON.parse(readFileSync(path.join(dirname, 'package.json'), 'utf8')) as {version: string};

// More info at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon
export default defineConfig({
	define: {
		__HX_PAGE_VERSION__: JSON.stringify(pkg.version)
	},
	test: {
		globals: true,
		projects: [{
			extends: true,
			plugins: [
				// The plugin will run tests for the stories defined in your Storybook config
				// See options at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon#storybooktest
				storybookTest({
					configDir: path.join(dirname, '.storybook')
				})],
			test: {
				name: 'storybook',
				browser: {
					enabled: true,
					headless: true,
					// @ts-expect-error ignore the whatever check
					provider: playwright({}),
					instances: [{
						browser: 'chromium'
					}]
				},
				setupFiles: ['.storybook/vitest.setup.ts']
			}
		}]
	}
});