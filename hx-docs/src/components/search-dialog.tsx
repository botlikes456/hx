import {ERO} from '@hxbl/data';
import {HxDialog, useHxOverlay} from '@hxbl/components';
import {useEffect, useRef} from 'react';
import {useNavigate} from 'react-router';
import {getSearchIndex} from '../lib/content';
import {getDocsStrings, type DocsStrings} from '../lib/i18n';
import type MiniSearch from 'minisearch';

type OverlayHandle = Parameters<ReturnType<typeof useHxOverlay>['hide']>[0];

/* The search index is a module-level singleton: overlay content is rendered from a
 * snapshot taken at show() time (see HxOverlayTemplateProvider), so the dialog keeps
 * ALL of its state out of React re-renders and updates the DOM imperatively instead. */
const indexCache = new Map<string, Promise<MiniSearch>>();

const ensureIndex = (lang: string) => {
	let index = indexCache.get(lang);
	if (index == null) {
		index = getSearchIndex(lang);
		indexCache.set(lang, index);
	}
	return index;
};

export const SearchDialog = ({lang, onClose}: {lang: string; onClose: () => void}) => {
	const overlay = useHxOverlay();
	const navigate = useNavigate();
	const handleRef = useRef<OverlayHandle | null>(null);
	const inputRef = useRef<HTMLInputElement | null>(null);
	const resultsRef = useRef<HTMLDivElement | null>(null);
	const strings = getDocsStrings(lang);

	useEffect(() => {
		let alive = true;
		const effectStrings = getDocsStrings(lang);
		overlay.show('docs-search', ERO.reactive({}), handle => {
			handleRef.current = handle;
		});
		void ensureIndex(lang).then(index => {
			if (!alive || inputRef.current == null) {
				return;
			}
			inputRef.current.placeholder = effectStrings.searchPlaceholder;
			renderResults(resultsRef.current, inputRef.current.value, index, id => onResult(id), effectStrings);
		});
		return () => {
			alive = false;
		};
	}, [overlay, lang]);

	const onResult = (id: string) => {
		close();
		void navigate(`/${lang}/${id}`);
	};

	const close = () => {
		if (handleRef.current != null) {
			overlay.hide(handleRef.current, () => onClose());
		} else {
			onClose();
		}
	};

	return (
		<HxDialog id="docs-search" hideOnEscape={true} hideOnClickBackdrop={true} width="sm">
			<div className="search-panel">
				<input
					ref={inputRef}
					className="search-input"
					placeholder={strings.loading}
					autoFocus
					onInput={event => {
						// capture synchronously - synthetic event targets are nulled after dispatch
						const value = event.currentTarget.value;
						void ensureIndex(lang).then(index => {
							renderResults(resultsRef.current, value, index, id => onResult(id), strings);
						});
					}}
				/>
				<div ref={resultsRef} className="search-results">
					<div className="search-empty">{strings.searchEmpty}</div>
				</div>
			</div>
		</HxDialog>
	);
};

const renderResults = (
	container: HTMLDivElement | null,
	query: string,
	index: MiniSearch,
	onResult: (id: string) => void,
	strings: DocsStrings
) => {
	if (container == null) {
		return;
	}
	const trimmed = query.trim();
	if (trimmed === '') {
		container.replaceChildren(createEmptyNode(strings.searchEmpty));
		return;
	}
	const results = index.search(trimmed, {prefix: true}).slice(0, 8);
	if (results.length === 0) {
		container.replaceChildren(createEmptyNode(strings.searchNoResults));
		return;
	}
	container.replaceChildren(...results.map(result => {
		const button = document.createElement('button');
		button.type = 'button';
		button.className = 'search-item';
		button.textContent = String(result.title);
		button.addEventListener('click', () => onResult(String(result.id)));
		return button;
	}));
};

const createEmptyNode = (text: string) => {
	const node = document.createElement('div');
	node.className = 'search-empty';
	node.textContent = text;
	return node;
};
