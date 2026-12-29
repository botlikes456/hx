import react from '@vitejs/plugin-react';
import {readFileSync, writeFileSync} from 'fs';
import {resolve} from 'path';
import {defineConfig, lazyPlugins} from 'vite-plus';
import {generateBarrelJsPlugin} from '../scripts/generate-barrel-index-js-plugin';
import {tsgoPlugin} from '../scripts/tsgo-plugin';
import {viteConfig} from '../scripts/vite.config.default';
import {writeVocabulary} from './ai/write';

const pkg = JSON.parse(readFileSync(resolve(__dirname, 'package.json'), 'utf8')) as {version: string};

export default defineConfig({
	plugins: lazyPlugins(() => [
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
			}
		}
	]),
	fmt: viteConfig.fmt,
	build: {
		lib: {
			entry: {
				index: resolve(__dirname, 'src/index.ts'),
				builder: resolve(__dirname, 'src/builder/index.ts')
			},
			name: 'hx-blocks',
			fileName: (format, entryName) => entryName === 'index'
				? `hx-blocks.${format}.js`
				: `hx-blocks-${entryName}.${format}.js`,
			cssFileName: 'hx-blocks'
		},
		rolldownOptions: {
			external: [
				'react', 'react-dom',
				'@hxbl/components', '@hxbl/data', '@hxbl/page'
			],
			output: [
				{
					format: 'es',
					codeSplitting: true,
					preserveModules: true,
					preserveModulesRoot: 'src',
					entryFileNames: () => '[format]/[name].js',
					exports: 'named'
				},
				{
					format: 'es',
					preserveModules: false,
					entryFileNames: (chunkInfo: {name: string}) => chunkInfo.name === 'index'
						? 'hx-blocks.esm.js'
						: 'hx-blocks-builder.esm.js',
					minify: false,
					sourcemap: false
				}
			]
		},
		cssMinify: true
	}
});
