import react from '@vitejs/plugin-react';
import {copyFileSync, readFileSync, writeFileSync} from 'fs';
import {resolve} from 'path';
import {defineConfig, lazyPlugins} from 'vite-plus';
import {generateBarrelJsPlugin} from '../scripts/generate-barrel-index-js-plugin';
import {tsgoPlugin} from '../scripts/tsgo-plugin';
import {viteConfig} from '../scripts/vite.config.default';
import {writeGeneratedAiFields} from './ai/generate-fields';
import {writeVocabulary} from './ai/write';

const pkg = JSON.parse(readFileSync(resolve(__dirname, 'package.json'), 'utf8')) as {version: string};

export default defineConfig({
	define: {
		__HX_PAGE_VERSION__: JSON.stringify(pkg.version)
	},
	plugins: lazyPlugins(() => [
		{
			name: 'generate-ai-fields',
			buildStart() {
				writeGeneratedAiFields();
			}
		},
		react({
			jsxRuntime: 'classic'
		}),
		tsgoPlugin({
			projectRoot: __dirname,
			post() {
				const dts = resolve(__dirname, 'dist/esm/index.d.ts');
				const content = readFileSync(dts, 'utf8')
					.replace(/^import\s+['"]\.\/styles\/index\.css['"];\s*\n?/gm, '');
				writeFileSync(dts, content);
			}
		}),
		generateBarrelJsPlugin(resolve(__dirname, 'dist/esm')),
		{
			name: 'write-ai-vocabulary',
			closeBundle() {
				writeVocabulary(resolve(__dirname, 'dist/ai'), pkg.version);
				copyFileSync(resolve(__dirname, 'ai/README.md'), resolve(__dirname, 'dist/ai/README.md'));
			}
		}
	]),
	fmt: viteConfig.fmt,
	build: {
		lib: {
			entry: resolve(__dirname, 'src/index.ts'),
			name: 'hx-page',
			fileName: (format) => `hx-page.${format}.js`,
			cssFileName: 'hx-page'
		},
		rolldownOptions: {
			external: [
				'react', 'react-dom',
				// dayjs and its plugin subpaths (e.g. dayjs/plugin/utc) are peer-side
				// dependencies; leave them to the consumer's resolver instead of
				// inlining a private copy into the preserved module tree.
				/^dayjs(\/|$)/, 'nanoid',
				'@hxbl/components', '@hxbl/data'
			],
			output: [
				{
					format: 'es',
					// preserveModules requires code splitting; Vite's lib default is `false`.
					codeSplitting: true,
					preserveModules: true,
					preserveModulesRoot: 'src',
					entryFileNames: () => '[format]/[name].js',
					exports: 'named'
				},
				{
					format: 'es',
					preserveModules: false,
					entryFileNames: 'hx-page.esm.js',
					minify: false,
					sourcemap: false
				}
			]
		},
		cssMinify: true
	}
});
