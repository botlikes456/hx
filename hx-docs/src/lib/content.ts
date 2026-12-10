import MiniSearch from 'minisearch';

export interface PageMeta {
	title: string;
	description?: string;
	order?: number;
}

export interface PageEntry {
	id: string;
	area: string;
	slug: string;
	meta: PageMeta;
	sections: {file: string; load: () => Promise<any>;}[];
	demos: {id: string; load: () => Promise<any>;}[];
}

/* glob patterns must be string literals */
const metaModules = import.meta.glob('/content/**/page.json', {eager: true, import: 'default'}) as Record<string, PageMeta>;
const sectionLoaders = import.meta.glob('/content/**/sections/*.mdx') as Record<string, () => Promise<any>>;
const demoLoaders = import.meta.glob('/content/**/demos/*.tsx') as Record<string, () => Promise<any>>;
interface DemoSource {
	html: string;
	raw: string;
}

const demoSources = import.meta.glob('/content/**/demos/*.tsx', {query: '?source', import: 'default', eager: true}) as Record<string, DemoSource>;

const byPage = new Map<string, PageEntry>();

for (const [file, meta] of Object.entries(metaModules)) {
	const id = file.replace(/^\/content\//, '').replace(/\/page\.json$/, '');
	const [area, ...rest] = id.split('/');
	byPage.set(id, {
		id, area, slug: rest.join('/'), meta,
		sections: [],
		demos: []
	});
}

const sectionsByPage = new Map<string, string[]>();
for (const file of Object.keys(sectionLoaders)) {
	const id = file.replace(/^\/content\//, '').replace(/\/sections\/[^/]+$/, '');
	const list = sectionsByPage.get(id) ?? [];
	list.push(file);
	sectionsByPage.set(id, list);
}
for (const [id, files] of sectionsByPage) {
	const entry = byPage.get(id);
	if (entry == null) {
		continue;
	}
	entry.sections = files.sort((a, b) => a.localeCompare(b)).map(file => ({file, load: sectionLoaders[file]}));
}

for (const file of Object.keys(demoLoaders)) {
	const id = file.replace(/^\/content\//, '').replace(/\/demos\/[^/]+$/, '');
	const entry = byPage.get(id);
	if (entry == null) {
		continue;
	}
	const name = file.replace(/^.*\/demos\//, '').replace(/\.tsx$/, '');
	entry.demos.push({id: name, load: demoLoaders[file]});
}

export const allPages = [...byPage.values()].sort((a, b) => a.id.localeCompare(b.id));

export const resolvePage = (id: string): PageEntry | undefined => byPage.get(id);

const demoCache = new Map<string, {load: () => Promise<any>; html: string; raw: string}>();

export const getDemo = (pageId: string, id: string): {load: () => Promise<any>; html: string; raw: string} | undefined => {
	const key = `/content/${pageId}/demos/${id}.tsx`;
	if (demoLoaders[key] == null) {
		return (void 0);
	}
	// stable identity per demo: callers pass the result into effect deps
	let demo = demoCache.get(key);
	if (demo == null) {
		const source = demoSources[key];
		demo = {load: demoLoaders[key], html: source?.html ?? '', raw: source?.raw ?? ''};
		demoCache.set(key, demo);
	}
	return demo;
};

/* ---- search index, built lazily from the compiled modules' `source` export ---- */

const stripMarkdown = (md: string) => md
	.replace(/^---[\s\S]*?---/, '')
	.replace(/```[\s\S]*?```/g, ' ')
	.replace(/<Demo[^>]*\/>/g, ' ')
	.replace(/[#*`>[\]()!-]+/g, ' ')
	.replace(/\s+/g, ' ');

let indexPromise: Promise<MiniSearch> | null = null;

export const getSearchIndex = (): Promise<MiniSearch> => {
	indexPromise ??= (async () => {
		const index = new MiniSearch({
			fields: ['title', 'text'],
			storeFields: ['id', 'title']
		});
		await Promise.all(allPages.map(async page => {
			const texts = await Promise.all(page.sections.map(async section => String((await section.load()).source ?? '')));
			index.add({id: page.id, title: page.meta.title, text: stripMarkdown(texts.join(' '))});
		}));
		return index;
	})();
	return indexPromise;
};
