import {ERO} from '@hxbl/data';
import {
	HxConsole,
	HxDataPropToAttrValueComputer,
	HxLabel,
	I18NUtils,
	useDataMonitor,
	useDualRef,
	useHxContext,
	usePropsToDomExpose
} from '@hxbl/components';
// @ts-expect-error import React
import React, {
	forwardRef,
	type ForwardedRef,
	useEffect,
	useRef,
	useState
} from 'react';
import {HxTreeDefaults} from './defaults';
import {HxTreeHeader} from './tree-header';
import {HxTreeNodeRow} from './tree-node';
import {useHxTree} from './tree-provider';
import {
	collectSubtreeKeys,
	computeTreeCheckState,
	createTreeIndex,
	defaultTreeFilter,
	filterTreeNodes,
	flattenVisibleItems,
	resolveTreeNodes,
	toggleTreeCheckNodes,
	type HxTreeIndexEntry
} from './tree-utils';
import type {
	HxTreeFilter,
	HxTreeKey,
	HxTreeNode,
	HxTreeProps,
	HxTreeType
} from './types';

export const HxTreeInner = forwardRef(<T extends object = object, D extends HxTreeNode = HxTreeNode>(
	props: HxTreeProps<T, D>,
	ref: ForwardedRef<HTMLDivElement>
) => {
	const {
		$model, $field,
		getKey,
		render,
		leaf,
		expanded,
		disabled,
		checkable = HxTreeDefaults.checkable,
		strictCheck = HxTreeDefaults.strictCheck,
		searchable = HxTreeDefaults.searchable,
		toolbar = HxTreeDefaults.toolbar,
		searchPlaceholderKey = HxTreeDefaults.searchPlaceholderKey,
		filterTreeNode,
		loadData,
		scrollHeight,
		noDataKey = HxTreeDefaults.noDataKey,
		fromModel, toModel,
		onNodeClick, onCheck,
		...rest
	} = props;

	const context = useHxContext();
	const treeContext = useHxTree();
	const {visible} = useDataMonitor(props);
	const containerRef = useDualRef(ref);

	const [loadedChildren, setLoadedChildren] = useState<ReadonlyMap<HxTreeKey, readonly D[]>>(() => {
		return new Map();
	});
	const [loadingKeys, setLoadingKeys] = useState<ReadonlySet<HxTreeKey>>(() => {
		return new Set();
	});
	const [expandedOverrides, setExpandedOverrides] = useState<ReadonlyMap<HxTreeKey, boolean>>(() => {
		return new Map();
	});
	const [searchKeyword, setSearchKeyword] = useState('');
	const [activeKeyState, setActiveKeyState] = useState<HxTreeKey | undefined>((void 0));
	const loadingKeysRef = useRef<Set<HxTreeKey>>(new Set());

	useEffect(() => {
		if ($model == null || $field == null || $field.length === 0) {
			return;
		}
		const path = ERO.pathOf($model, $field);
		const onChange = (): void => {
			context.forceUpdate();
		};
		const descendantsPath = `${path}.*`;
		ERO.on($model, path, onChange);
		ERO.on($model, descendantsPath, onChange);
		return () => {
			ERO.off($model, path, onChange);
			ERO.off($model, descendantsPath, onChange);
		};
	}, [$model, $field, context]);

	useEffect(() => {
		const container = containerRef.current;
		if (container == null) {
			return;
		}
		const handleFocusOut = (ev: FocusEvent): void => {
			const next = ev.relatedTarget as Node | null;
			if (next == null || !container.contains(next)) {
				setActiveKeyState((void 0));
			}
		};
		container.addEventListener('focusout', handleFocusOut);
		return () => {
			container.removeEventListener('focusout', handleFocusOut);
		};
	}, [containerRef]);

	const modelValue = ERO.getValue($model, $field);
	const modelNodes = fromModel != null ? fromModel(modelValue, context) : modelValue;
	const rawTreeData: readonly D[] = Array.isArray(modelNodes) ? modelNodes as readonly D[] : [];

	const persistTreeData = (): void => {
		if (fromModel != null || toModel != null) {
			const nodes = resolveTreeNodes(rawTreeData, getKey, loadedChildren);
			const value = toModel == null ? nodes : toModel(nodes, context);
			ERO.setValue($model, $field, value);
		}
		context.forceUpdate();
	};

	const indexOptions = {getKey, leaf};
	const index = createTreeIndex(rawTreeData, indexOptions, loadedChildren);
	const resolvedNodes = resolveTreeNodes(rawTreeData, getKey, loadedChildren);
	const keyword = searchKeyword;
	const trimmedKeyword = keyword.trim();
	const effectiveFilter: HxTreeFilter<D> = filterTreeNode ?? ((node, word) => {
		return defaultTreeFilter(node, word, render);
	});
	const filterResult = trimmedKeyword.length > 0
		? filterTreeNodes(resolvedNodes, trimmedKeyword, getKey, effectiveFilter)
		: (void 0);
	const displayIndex = filterResult == null
		? index
		: createTreeIndex(filterResult.nodes, indexOptions, loadedChildren);

	const isNodeExpanded = (entry: HxTreeIndexEntry<D>): boolean => {
		const override = expandedOverrides.get(entry.key);
		if (override !== (void 0)) {
			return override;
		}
		return expanded?.(entry.node) === true;
	};
	const expandedKeys = new Set<HxTreeKey>();
	index.orderedKeys.forEach((key) => {
		const entry = index.entries.get(key);
		if (entry != null && isNodeExpanded(entry)) {
			expandedKeys.add(key);
		}
	});
	if (filterResult != null) {
		filterResult.forcedExpandedKeys.forEach((key) => {
			expandedKeys.add(key);
		});
	}
	const visibleItems = flattenVisibleItems(displayIndex, expandedKeys);
	const visibleKeys = visibleItems.map((item) => item.entry.key);

	const checkOptions = {checkable, strictCheck};
	const checkState = computeTreeCheckState(index, checkOptions);

	let activeKey: HxTreeKey | undefined = activeKeyState;
	if (activeKey == null || !visibleKeys.includes(activeKey)) {
		activeKey = (void 0);
	}
	const tabbableKey: HxTreeKey | undefined = activeKey ?? visibleKeys[0];

	const isNodeDisabled = (node: D): boolean => {
		return disabled?.(node) === true;
	};

	const isExpandable = (entry: HxTreeIndexEntry<D>): boolean => {
		return entry.hasChildren || (entry.lazy && loadData != null);
	};

	const loadChildrenFor = (entry: HxTreeIndexEntry<D>): void => {
		if (loadData == null || !entry.lazy || entry.hasChildren) {
			return;
		}
		if (loadingKeysRef.current.has(entry.key)) {
			return;
		}
		loadingKeysRef.current.add(entry.key);
		setLoadingKeys((previous) => {
			const next = new Set(previous);
			next.add(entry.key);
			return next;
		});
		const key = entry.key;
		new Promise<readonly D[] | void>((resolve) => {
			resolve(loadData(entry.node));
		})
			.then((loaded) => {
				if (loaded == null) {
					return;
				}
				setLoadedChildren((previous) => {
					const next = new Map(previous);
					next.set(key, loaded);
					return next;
				});
			})
			.catch((error: unknown) => {
				HxConsole.error(`Failed to load tree node[${String(key)}] children.`, error);
			})
			.finally(() => {
				loadingKeysRef.current.delete(key);
				setLoadingKeys((previous) => {
					const next = new Set(previous);
					next.delete(key);
					return next;
				});
			});
	};

	const toggleExpand = (entry: HxTreeIndexEntry<D>): void => {
		if (!isExpandable(entry)) {
			return;
		}
		const nextExpanded = !expandedKeys.has(entry.key);
		setExpandedOverrides((previous) => {
			const next = new Map(previous);
			next.set(entry.key, nextExpanded);
			return next;
		});
		if (nextExpanded) {
			loadChildrenFor(entry);
		}
	};

	const findActiveBranchEntry = (): HxTreeIndexEntry<D> | undefined => {
		if (activeKey == null) {
			return (void 0);
		}
		const entry = index.entries.get(activeKey);
		return entry != null && entry.hasChildren ? entry : (void 0);
	};

	const expandAll = (): void => {
		const activeBranch = findActiveBranchEntry();
		const keys = activeBranch == null ? index.orderedKeys : collectSubtreeKeys(index, activeBranch.key);
		setExpandedOverrides((previous) => {
			const next = new Map(previous);
			keys.forEach((key) => {
				const entry = index.entries.get(key);
				if (entry != null && entry.hasChildren) {
					next.set(key, true);
				}
			});
			return next;
		});
	};

	const collapseAll = (): void => {
		const activeBranch = findActiveBranchEntry();
		const keys = activeBranch == null ? index.orderedKeys : collectSubtreeKeys(index, activeBranch.key);
		setExpandedOverrides((previous) => {
			const next = new Map(previous);
			keys.forEach((key) => {
				const entry = index.entries.get(key);
				if (entry != null && (entry.hasChildren || expandedKeys.has(key))) {
					next.set(key, false);
				}
			});
			return next;
		});
	};

	const toggleCheck = (entry: HxTreeIndexEntry<D>, nextChecked: boolean): void => {
		if (isNodeDisabled(entry.node) || !checkState.checkableKeys.has(entry.key)) {
			return;
		}
		toggleTreeCheckNodes(index, checkOptions, entry.key, nextChecked);
		persistTreeData();
		const nextState = computeTreeCheckState(index, checkOptions);
		onCheck?.($model, {
			checkedKeys: nextState.checkedKeys,
			halfCheckedKeys: nextState.halfCheckedKeys,
			node: entry.node,
			checked: nextChecked
		}, context);
	};

	const focusNode = (key: HxTreeKey): void => {
		setActiveKeyState(key);
		const container = containerRef.current;
		if (container == null) {
			return;
		}
		const targetKey = String(key);
		const elements = container.querySelectorAll<HTMLElement>('[data-hx-tree-node]');
		for (const element of elements) {
			if (element.getAttribute('data-hx-tree-node-key') === targetKey) {
				element.focus();
				break;
			}
		}
	};

	useEffect(() => {
		const handleToggleExpand = (key: HxTreeKey): void => {
			const entry = index.entries.get(key);
			if (entry != null) {
				toggleExpand(entry);
			}
		};
		const handleExpandAll = (): void => {
			expandAll();
		};
		const handleCollapseAll = (): void => {
			collapseAll();
		};
		const handleNodeClickEvent = (key: HxTreeKey): void => {
			const entry = index.entries.get(key);
			if (entry == null || isNodeDisabled(entry.node)) {
				return;
			}
			onNodeClick?.($model, {node: entry.node, key: entry.key}, context);
		};
		const handleNodeFocus = (key: HxTreeKey): void => {
			setActiveKeyState(key);
		};
		const handleNodeKeyDown = (key: HxTreeKey, eventKey: string): void => {
			const entry = index.entries.get(key);
			if (entry == null) {
				return;
			}
			const position = visibleKeys.indexOf(entry.key);
			switch (eventKey) {
				case 'ArrowDown': {
					const nextKey = visibleKeys[position + 1];
					if (nextKey != null) {
						focusNode(nextKey);
					}
					break;
				}
				case 'ArrowUp': {
					const previousKey = position > 0 ? visibleKeys[position - 1] : (void 0);
					if (previousKey != null) {
						focusNode(previousKey);
					}
					break;
				}
				case 'ArrowRight': {
					if (isExpandable(entry)) {
						if (!expandedKeys.has(entry.key)) {
							toggleExpand(entry);
						} else if (entry.childrenKeys.length > 0) {
							focusNode(entry.childrenKeys[0]);
						}
					}
					break;
				}
				case 'ArrowLeft': {
					if (expandedKeys.has(entry.key) && isExpandable(entry)) {
						toggleExpand(entry);
					} else if (entry.parentKey != null) {
						focusNode(entry.parentKey);
					}
					break;
				}
				case 'Home': {
					const firstKey = visibleKeys[0];
					if (firstKey != null) {
						focusNode(firstKey);
					}
					break;
				}
				case 'End': {
					const lastKey = visibleKeys[visibleKeys.length - 1];
					if (lastKey != null) {
						focusNode(lastKey);
					}
					break;
				}
				case 'Enter': {
					if (!isNodeDisabled(entry.node)) {
						onNodeClick?.($model, {node: entry.node, key: entry.key}, context);
					}
					break;
				}
				case ' ': {
					if (checkState.checkableKeys.has(entry.key)) {
						const status = checkState.statuses.get(entry.key) ?? 'unchecked';
						toggleCheck(entry, status !== 'checked');
					}
					break;
				}
				default: {
					break;
				}
			}
		};
		const handleCheck = (key: HxTreeKey, checked: boolean): void => {
			const entry = index.entries.get(key);
			if (entry != null) {
				toggleCheck(entry, checked);
			}
		};
		const handleSearchValueChange = (value: string): void => {
			setSearchKeyword(value);
		};

		treeContext.onToggleExpand(handleToggleExpand);
		treeContext.onExpandAll(handleExpandAll);
		treeContext.onCollapseAll(handleCollapseAll);
		treeContext.onNodeClick(handleNodeClickEvent);
		treeContext.onNodeFocus(handleNodeFocus);
		treeContext.onNodeKeyDown(handleNodeKeyDown);
		treeContext.onCheck(handleCheck);
		treeContext.onSearchValueChange(handleSearchValueChange);
		return () => {
			treeContext.offToggleExpand(handleToggleExpand);
			treeContext.offExpandAll(handleExpandAll);
			treeContext.offCollapseAll(handleCollapseAll);
			treeContext.offNodeClick(handleNodeClickEvent);
			treeContext.offNodeFocus(handleNodeFocus);
			treeContext.offNodeKeyDown(handleNodeKeyDown);
			treeContext.offCheck(handleCheck);
			treeContext.offSearchValueChange(handleSearchValueChange);
		};
	});

	const restProps = usePropsToDomExpose(rest, $model, context, {
		key: 'HxTree', default: HxTreeDefaults, visible
	});
	const expandCollapseAll = toolbar.includes('expand-collapse-all');
	const searchPlaceholder = I18NUtils.asText(searchPlaceholderKey, context);

	return <div {...restProps}
	            data-hx-tree=""
	            data-hx-model-path={ERO.loosePathOf($model, $field)}
	            data-hx-tree-checkable={checkable ? '' : (void 0)}
	            data-hx-tree-searchable={searchable ? '' : (void 0)}
	            role="tree"
	            ref={containerRef}>
		{searchable || expandCollapseAll
			? <HxTreeHeader searchable={searchable}
			                expandCollapseAll={expandCollapseAll}
			                keyword={keyword}
			                searchPlaceholder={searchPlaceholder}/>
			: (void 0)}
		<div data-hx-tree-viewport=""
		     style={scrollHeight == null ? (void 0) : {maxHeight: `${scrollHeight}px`}}>
			<div data-hx-tree-nodes="">
				{visibleItems.map((item) => {
					const entry = index.entries.get(item.entry.key) ?? item.entry;
					const key = entry.key;
					const expandable = isExpandable(entry);
					const expanded = expandedKeys.has(key);
					const checkStatus = checkState.statuses.get(key) ?? 'unchecked';
					const nodeCheckable = checkState.checkableKeys.has(key);
					const nodeDisabled = isNodeDisabled(entry.node);
					const isLoading = loadingKeys.has(key);
					return <HxTreeNodeRow key={`${typeof key}:${String(key)}`}
					                      entry={entry}
					                      content={render(entry.node)}
					                      expandable={expandable}
					                      expanded={expanded}
					                      checkable={nodeCheckable}
					                      checked={checkStatus === 'checked'}
					                      intermediate={checkStatus === 'intermediate'}
					                      disabled={nodeDisabled}
					                      loading={isLoading}
					                      focused={activeKey === key}
					                      tabbable={tabbableKey === key}/>;
				})}
			</div>
			{visibleItems.length === 0
				? <div data-hx-tree-empty=""><HxLabel text={noDataKey}/></div>
				: (void 0)}
		</div>
	</div>;
}) as unknown as HxTreeType;
// @ts-expect-error assign component name
HxTreeInner.displayName = 'HxTreeInner';

HxDataPropToAttrValueComputer.create('HxTree').register();
