import MiniSearch from 'minisearch';
import {DEFAULT_LANGUAGE} from './languages';

export interface PageMeta {
	title: string;
	description?: string;
	order?: number;
}

export interface PageEntry {
	/** Full URL id, including the language: en/components/table. */
	id: string;
	lang: string;
	/** Language-neutral content id: components/table. */
	contentId: string;
	area: string;
	slug: string;
	meta: PageMeta;
	/** False when the requested language page is absent and English content is used. */
	translated: boolean;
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

const splitId = (id: string) => {
	const [lang, ...rest] = id.split('/');
	const contentId = rest.join('/');
	const [area, ...slug] = contentId.split('/');
	return {lang, contentId, area, slug: slug.join('/')};
};

const byPage = new Map<string, PageEntry>();

for (const [file, meta] of Object.entries(metaModules)) {
	const id = file.replace(/^\/content\//, '').replace(/\/page\.json$/, '');
	const {lang, contentId, area, slug} = splitId(id);
	byPage.set(id, {
		id, lang, contentId, area, slug, meta,
		translated: true,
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

const fallbackCache = new Map<string, PageEntry>();

/**
 * Resolve a full page id (en/components/table). A missing translation falls back
 * to the default-language page, keeping the requested language in the URL.
 */
export const resolvePage = (id: string): PageEntry | undefined => {
	const direct = byPage.get(id);
	if (direct != null) {
		return direct;
	}
	const cached = fallbackCache.get(id);
	if (cached != null) {
		return cached;
	}
	const {lang, contentId, area, slug} = splitId(id);
	if (lang === DEFAULT_LANGUAGE || contentId === '') {
		return (void 0);
	}
	const source = byPage.get(`${DEFAULT_LANGUAGE}/${contentId}`);
	if (source == null) {
		return (void 0);
	}
	const fallback: PageEntry = {
		id, lang, contentId, area, slug,
		meta: source.meta,
		translated: false,
		sections: source.sections,
		demos: source.demos
	};
	fallbackCache.set(id, fallback);
	return fallback;
};

const demoKey = (pageId: string, id: string) => `/content/${pageId}/demos/${id}.tsx`;

const resolveDemoFile = (pageId: string, id: string): string | undefined => {
	const direct = demoKey(pageId, id);
	if (demoLoaders[direct] != null) {
		return direct;
	}
	const {lang, contentId} = splitId(pageId);
	if (lang === DEFAULT_LANGUAGE) {
		return (void 0);
	}
	const fallback = demoKey(`${DEFAULT_LANGUAGE}/${contentId}`, id);
	return demoLoaders[fallback] == null ? (void 0) : fallback;
};

const demoCache = new Map<string, {load: () => Promise<any>; html: string; raw: string}>();

export const getDemo = (pageId: string, id: string): {load: () => Promise<any>; html: string; raw: string} | undefined => {
	const key = resolveDemoFile(pageId, id);
	if (key == null) {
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

const indexPromises = new Map<string, Promise<MiniSearch>>();

export const getSearchIndex = (lang: string): Promise<MiniSearch> => {
	let promise = indexPromises.get(lang);
	if (promise == null) {
		promise = (async () => {
			const index = new MiniSearch({
				fields: ['title', 'text'],
				storeFields: ['id', 'title']
			});
			await Promise.all(allPages.filter(page => page.lang === lang).map(async page => {
				const texts = await Promise.all(page.sections.map(async section => String((await section.load()).source ?? '')));
				index.add({id: page.contentId, title: page.meta.title, text: stripMarkdown(texts.join(' '))});
			}));
			return index;
		})();
		indexPromises.set(lang, promise);
	}
	return promise;
};
