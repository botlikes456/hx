import {buttonSpec, componentSpec, flexSpec, gridSpec, type NodeSpec} from '../model/ai-index';

export interface PageVocabulary {
	readonly version: string;
	readonly description: string;
	readonly example: string;
	readonly nodes: readonly NodeSpec[];
}

/** Node specs, in vocabulary order. */
export const NODES: readonly NodeSpec[] = [flexSpec, gridSpec, buttonSpec, componentSpec];

/**
 * Aggregated vocabulary. The build writes this to `dist/ai/vocabulary.json`,
 * so AI can read a static file instead of importing the library.
 */
export const PAGE_VOCABULARY: PageVocabulary = {
	version: typeof __HX_PAGE_VERSION__ === 'string' ? __HX_PAGE_VERSION__ : '0.0.0',
	description:
		'Page DSL vocabulary. Build a tree with page.flex.vertical, page.flex.horizontal, page.grid, flex.horizontal, flex.vertical, grid, button and component, then pass it to renderPage.',
	example: "page.flex.vertical([flex.horizontal([button('New order'), button('Export')])], {gapY: 'md'})",
	nodes: NODES
};
