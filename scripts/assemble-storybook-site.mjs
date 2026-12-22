import {cpSync, existsSync, mkdirSync, rmSync, writeFileSync} from 'node:fs';
import {dirname, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outputDir = resolve(root, 'storybook-site');

const bundles = [
	{name: 'components', source: resolve(root, 'hx-components/storybook-static')},
	{name: 'page', source: resolve(root, 'hx-page/storybook-static')}
];

for (const bundle of bundles) {
	if (!existsSync(bundle.source)) {
		throw new Error(`Missing Storybook build output: ${bundle.source}`);
	}
}

rmSync(outputDir, {recursive: true, force: true});
mkdirSync(outputDir, {recursive: true});

for (const bundle of bundles) {
	cpSync(bundle.source, resolve(outputDir, bundle.name), {recursive: true});
}

const indexHtml = `<!doctype html>
<html lang="en">
	<head>
		<meta charset="utf-8" />
		<meta name="viewport" content="width=device-width, initial-scale=1" />
		<title>HX Storybook</title>
		<style>
			:root {
				color-scheme: light dark;
				font-family: system-ui, -apple-system, sans-serif;
			}
			body {
				margin: 0;
				min-height: 100vh;
				display: grid;
				place-items: center;
				background: #fafafa;
				color: #111;
			}
			main {
				width: min(640px, calc(100% - 48px));
			}
			h1 {
				margin: 0 0 8px;
				font-size: 24px;
				font-weight: 600;
			}
			p {
				margin: 0 0 32px;
				color: #555;
			}
			code {
				font-family: ui-monospace, 'SF Mono', Menlo, Consolas, monospace;
				font-size: 0.9em;
				padding: 1px 5px;
				border-radius: 5px;
				background: #f0f0f2;
			}
			.build-badge {
				display: inline-flex;
				align-items: center;
				gap: 6px;
				margin-bottom: 12px;
				padding: 4px 10px;
				border-radius: 999px;
				background: #eef4ff;
				color: #0066cc;
				font-size: 12px;
				font-weight: 600;
			}
			.build-badge i {
				width: 6px;
				height: 6px;
				border-radius: 50%;
				background: #30d158;
				box-shadow: 0 0 8px #30d158;
			}
			ul {
				list-style: none;
				margin: 0;
				padding: 0;
				display: grid;
				gap: 16px;
			}
			a {
				display: block;
				padding: 20px 24px;
				border: 1px solid #e5e5e5;
				border-radius: 10px;
				background: #fff;
				color: inherit;
				text-decoration: none;
			}
			a:hover {
				border-color: #999;
			}
			strong {
				display: block;
				font-size: 16px;
				margin-bottom: 4px;
			}
			span {
				color: #666;
				font-size: 14px;
			}
			@media (prefers-color-scheme: dark) {
				body {
					background: #111;
					color: #f5f5f5;
				}
				p,
				span {
					color: #aaa;
				}
				a {
					background: #1a1a1a;
					border-color: #2a2a2a;
				}
				code {
					background: #262626;
				}
				.build-badge {
					background: rgba(41, 151, 255, 0.15);
					color: #6cc7ff;
				}
				a:hover {
					border-color: #666;
				}
			}
		</style>
	</head>
	<body>
		<main>
			<h1>HX Storybook</h1>
			<p><span class="build-badge"><i></i>Latest build</span></p>
			<p>Interactive component and page playgrounds, rebuilt from <code>main</code> on every push.</p>
			<ul>
				<li>
					<a href="./components/">
						<strong>@hxbl/components</strong>
						<span>Design-system components</span>
					</a>
				</li>
				<li>
					<a href="./page/">
						<strong>@hxbl/page</strong>
						<span>Page DSL and runtime</span>
					</a>
				</li>
			</ul>
		</main>
	</body>
</html>
`;

writeFileSync(resolve(outputDir, 'index.html'), indexHtml);
console.log(`Storybook site assembled at ${outputDir}`);
