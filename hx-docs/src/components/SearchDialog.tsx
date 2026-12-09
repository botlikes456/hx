import {ERO} from '@hxbl/data';
import {HxDialog, useHxOverlay} from '@hxbl/components';
import {useEffect, useRef} from 'react';
import {useNavigate} from 'react-router';
import {getSearchIndex} from '../lib/content';
import type MiniSearch from 'minisearch';

type OverlayHandle = Parameters<ReturnType<typeof useHxOverlay>['hide']>[0];

/* The search index is a module-level singleton: overlay content is rendered from a
 * snapshot taken at show() time (see HxOverlayTemplateProvider), so the dialog keeps
 * ALL of its state out of React re-renders and updates the DOM imperatively instead. */
let indexCache: Promise<MiniSearch> | null = null;

const ensureIndex = () => {
	indexCache ??= getSearchIndex();
	return indexCache;
};

export const SearchDialog = ({onClose}: {onClose: () => void}) => {
	const overlay = useHxOverlay();
	const navigate = useNavigate();
	const handleRef = useRef<OverlayHandle | null>(null);
	const inputRef = useRef<HTMLInputElement | null>(null);
	const resultsRef = useRef<HTMLDivElement | null>(null);

	useEffect(() => {
		let alive = true;
		overlay.show('docs-search', ERO.reactive({}), handle => {
			handleRef.current = handle;
		});
		ensureIndex().then(index => {
			if (!alive || inputRef.current == null) {
				return;
			}
			inputRef.current.placeholder = 'Search the docs…';
			renderResults(resultsRef.current, inputRef.current.value, index, onResult);
		});
		return () => {
			alive = false;
		};
	}, [overlay]);

	const onResult = (id: string) => {
		close();
		navigate(`/${id}`);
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
					placeholder="Loading search index…"
					autoFocus
					onInput={event => {
						// capture synchronously - synthetic event targets are nulled after dispatch
						const value = event.currentTarget.value;
						ensureIndex().then(index => {
							renderResults(resultsRef.current, value, index, onResult);
						});
					}}
				/>
				<div ref={resultsRef} className="search-results">
					<div className="search-empty">Type to search the docs.</div>
				</div>
			</div>
		</HxDialog>
	);
};

const renderResults = (
	container: HTMLDivElement | null,
	query: string,
	index: MiniSearch,
	onResult: (id: string) => void
) => {
	if (container == null) {
		return;
	}
	const trimmed = query.trim();
	if (trimmed === '') {
		container.replaceChildren(createEmptyNode('Type to search the docs.'));
		return;
	}
	const results = index.search(trimmed, {prefix: true}).slice(0, 8);
	if (results.length === 0) {
		container.replaceChildren(createEmptyNode('No results.'));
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
