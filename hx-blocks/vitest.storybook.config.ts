import {storybookTest} from '@storybook/addon-vitest/vitest-plugin';
import {readFileSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {defineConfig} from 'vite-plus';
import {playwright} from 'vite-plus/test/browser-playwright';

const dirname = typeof __dirname !== 'undefined' ? __dirname : path.dirname(fileURLToPath(import.meta.url));
const pkg = JSON.parse(readFileSync(path.join(dirname, 'package.json'), 'utf8')) as {version: string};

export default defineConfig({
	define: {
		__HX_BLOCKS_VERSION__: JSON.stringify(pkg.version)
	},
	test: {
		globals: true,
		projects: [{
			extends: true,
			plugins: [
				storybookTest({
					configDir: path.join(dirname, '.storybook')
				})
			],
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
				}
			}
		}]
	}
});
