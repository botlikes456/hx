import {defineConfig} from 'vite-plus';
import react from '@vitejs/plugin-react';
import mdx from '@mdx-js/rollup';
import remarkGfm from 'remark-gfm';
import remarkFrontmatter from 'remark-frontmatter';
import remarkMdxFrontmatter from 'remark-mdx-frontmatter';
import rehypeSlug from 'rehype-slug';
import rehypeShiki from '@shikijs/rehype';
import {readFileSync} from 'fs';
import {createHighlighter, type Highlighter} from 'shiki';

/**
 * Exports the original markdown of every MDX module as `export const source`.
 * `?raw` imports are not usable here: the mdx plugin filter strips query strings,
 * so it would compile the raw request. Exporting from the compile itself is query-free.
 */
const remarkExportSource = () => (tree: {children: Array<unknown>;}, file: {value: unknown}) => {
	const value = String(file.value);
	tree.children.unshift({
		type: 'mdxjsEsm',
		value: `export const source = ${JSON.stringify(value)}`,
		data: {
			estree: {
				type: 'Program',
				sourceType: 'module',
				body: [{
					type: 'ExportNamedDeclaration',
					specifiers: [],
					declaration: {
						type: 'VariableDeclaration',
						kind: 'const',
						declarations: [{
							type: 'VariableDeclarator',
							id: {type: 'Identifier', name: 'source'},
							init: {type: 'Literal', value}
						}]
					}
				}]
			}
		}
	});
};

const mdxPlugin = mdx({
    // section files use the .mdx extension: format detection then treats JSX as components
    // (in .md files JSX is plain HTML pass-through and <Demo/> tags would be dropped)
    // jsx stays at its default (false): MDX lowers JSX to react/jsx-runtime calls itself,
    // which is required because rolldown does not parse raw JSX
    remarkPlugins: [remarkExportSource, remarkGfm, remarkFrontmatter, [remarkMdxFrontmatter, {name: 'frontmatter'}]],
    rehypePlugins: [
        rehypeSlug,
        // dual themes: shiki emits --shiki-light/--shiki-dark and site.css picks per docs theme
        [rehypeShiki, {themes: {light: 'github-light', dark: 'github-dark'}, defaultColor: false}]
    ]
});

/** Serves demo sources: `demos/x.tsx?source` imports {html, raw} - highlighted for the
 * source panel, raw for the copy button. Highlighting runs once per module at transform
 * time with the same dual themes as the prose code blocks. */
const demoSourcePlugin = () => {
    let highlighterPromise: Promise<Highlighter> | null = null;
    const highlight = async (code: string) => {
        highlighterPromise ??= createHighlighter({
            themes: ['github-light', 'github-dark'],
            langs: ['tsx']
        });
        const highlighter = await highlighterPromise;
        return highlighter.codeToHtml(code, {
            lang: 'tsx',
            themes: {light: 'github-light', dark: 'github-dark'},
            defaultColor: false
        });
    };
    return {
        name: 'hx-docs-demo-source',
        enforce: 'pre' as const,
        async transform(_value: string, id: string) {
            if (!id.endsWith('?source')) {
                return null;
            }
            const file = id.slice(0, -'?source'.length);
            const raw = readFileSync(file, 'utf8');
            return `export default ${JSON.stringify({html: await highlight(raw), raw})};`;
        }
    };
};

// DOCS_BASE supports versioned deployments: each release tag builds to /r/<tag>/, main builds to /
export default defineConfig({
    base: process.env.DOCS_BASE ?? '/',
    plugins: [{enforce: 'pre', ...mdxPlugin}, demoSourcePlugin(), react()],
    resolve: {
        dedupe: ['react', 'react-dom']
    }
});
