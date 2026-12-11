import {readFileSync} from 'fs';
import {resolve} from 'path';
import {defineConfig} from 'vite-plus';

const pkg = JSON.parse(readFileSync(resolve(__dirname, 'package.json'), 'utf8')) as {version: string};

// More info at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon
export default defineConfig({
	define: {
		__HX_PAGE_VERSION__: JSON.stringify(pkg.version)
	},
	test: {
		environment: 'happy-dom',
		globals: true,
		include: ['**/*.test.{ts,tsx}', '**/*.spec.{ts,tsx}'],
		setupFiles: ['./test/setup.ts'],
	}
});
