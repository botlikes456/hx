import {ERO, type ReactiveRoot} from '@hxbl/data';
// @ts-expect-error import React
import React, {type MutableRefObject, useEffect, useState} from 'react';
import {useHxContext} from '../../contexts';
import {useFuncResultRef} from '../../hooks';
import {HxCheckbox} from '../checkbox';
import {type HxTableBodyRowContext, useHxTableBodyRow} from './table-body-row-provider';
import {type HxTableContext, useHxTable} from './table-provider';

interface SelectToModelFuncs {
	checkSelected: (rowContext: HxTableBodyRowContext, callback: (selected: boolean) => void) => void;
	select: (rowContext: HxTableBodyRowContext, value: boolean) => void;
}

const useSelectToModel = (funcsRef: MutableRefObject<SelectToModelFuncs>) => {
	const context = useHxContext();
	const rowContext = useHxTableBodyRow();
	const modelRef = useFuncResultRef<ReactiveRoot & { value: boolean }>(() => ERO.reactive({value: false}));
	useEffect(() => {
		const $model = modelRef.current;
		const onValueChanged = () => {
			funcsRef.current.select(rowContext, $model.value);
		};
		ERO.on($model, 'value', onValueChanged);
		return () => {
			ERO.off($model, 'value', onValueChanged);
		};
	}, [modelRef, funcsRef, rowContext]);
	useEffect(() => {
		funcsRef.current.checkSelected(rowContext, (selected) => {
			// mute to avoid listener, to select to
			ERO.setValueSilent(modelRef.current, 'value', selected, 'mute-all');
			context.forceUpdate();
		});

		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [ERO.revoke(rowContext.rowData()), modelRef, funcsRef, context]);

	return {rowContext, modelRef};
};

/**
 * a checkbox to select/deselect row to remove queue
 */
export const HxTableRowSelectToRemoveQueue = () => {
	const context = useHxContext();
	const tableContext = useHxTable();
	const funcsRef = useFuncResultRef<SelectToModelFuncs>(() => {
		return {
			checkSelected: (rowContext: HxTableBodyRowContext, callback: (selected: boolean) => void) => rowContext.isSelectedOfRemoveQueue(callback),
			select: (rowContext: HxTableBodyRowContext, value: boolean) => rowContext.selectToRemoveQueue(value)
		};
	});
	const {modelRef} = useSelectToModel(funcsRef);
	// follows the bulk changes made from the rendered rows perspective (the header select-all)
	useEffect(() => {
		const onSelectRenderedToRemoveQueue = (selected: boolean) => {
			const value = modelRef.current.value;
			if (value != selected) {
				ERO.setValueSilent(modelRef.current, 'value', selected, 'mute-all');
				context.forceUpdate();
			}
		};
		tableContext.onSelectRenderedToRemoveQueue(onSelectRenderedToRemoveQueue);
		return () => {
			tableContext.offSelectRenderedToRemoveQueue(onSelectRenderedToRemoveQueue);
		};
	}, [modelRef, tableContext, context]);

	// eslint-disable-next-line react-hooks/refs
	return <HxCheckbox $model={modelRef.current} $field="value"/>;
};

const createSelectToCategoryFuncs = (name: string) => {
	return {
		checkSelected: (rowContext: HxTableBodyRowContext, callback: (selected: boolean) => void) => rowContext.isSelectedOfCategory(name, callback),
		select: (rowContext: HxTableBodyRowContext, value: boolean) => rowContext.selectToCategory(name, value)
	};
};

// noinspection JSUnusedGlobalSymbols
/**
 * a checkbox to select/deselect row to category
 */
export const HxTableRowSelectToCategory = (props: { name: string }) => {
	const {name} = props;

	const context = useHxContext();
	const tableContext = useHxTable();
	const funcsRef = useFuncResultRef<SelectToModelFuncs>(() => createSelectToCategoryFuncs(name));
	// make it synchronized
	// eslint-disable-next-line react-hooks/refs
	funcsRef.current = createSelectToCategoryFuncs(name);
	const {modelRef} = useSelectToModel(funcsRef);
	// follows the bulk changes made from the rendered rows perspective (the header select-all)
	useEffect(() => {
		const onSelectRenderedToCategory = (categoryName: string, selected: boolean) => {
			if (name !== categoryName) {
				return;
			}
			const value = modelRef.current.value;
			if (value != selected) {
				ERO.setValueSilent(modelRef.current, 'value', selected, 'mute-all');
				context.forceUpdate();
			}
		};
		tableContext.onSelectRenderedToCategory(onSelectRenderedToCategory);
		return () => {
			tableContext.offSelectRenderedToCategory(onSelectRenderedToCategory);
		};
	}, [name, modelRef, tableContext, context]);

	// eslint-disable-next-line react-hooks/refs
	return <HxCheckbox $model={modelRef.current} $field="value"/>;
};

interface HeaderSelectToModelFuncs {
	onSelectionsChanged: (tableContext: HxTableContext, listener: () => void) => void;
	offSelectionsChanged: (tableContext: HxTableContext, listener: () => void) => void;
	selectTo: (tableContext: HxTableContext, selected: boolean) => void;
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	askSelectedRows: (tableContext: HxTableContext, callback: (rows: Array<any>) => void) => void;
}

const useHeaderSelect = (funcsRef: MutableRefObject<HeaderSelectToModelFuncs>) => {
	const context = useHxContext();
	const tableContext = useHxTable();
	const modelRef = useFuncResultRef(() => ERO.reactive({value: false}));
	const [hasRow, setHasRow] = useState(false);

	useEffect(() => {
		const $model = modelRef.current;
		// select/deselect all
		const onValueChanged = () => {
			funcsRef.current.selectTo(tableContext, $model.value);
		};
		ERO.on($model, 'value', onValueChanged);
		return () => {
			ERO.off($model, 'value', onValueChanged);
		};
	}, [modelRef, funcsRef, tableContext, context]);
	useEffect(() => {
		const refresh = () => context.forceUpdate();

		const funcsOnOff = funcsRef.current;
		funcsOnOff.onSelectionsChanged(tableContext, refresh);
		tableContext.onAddRows(refresh);
		tableContext.onRemoveRows(refresh);
		tableContext.onDataChanged(refresh);

		return () => {
			funcsOnOff.offSelectionsChanged(tableContext, refresh);
			tableContext.offAddRows(refresh);
			tableContext.offRemoveRows(refresh);
			tableContext.offDataChanged(refresh);
		};
	}, [funcsRef, modelRef, tableContext, context]);
	useEffect(() => {
		// reset by other changed
		const $model = modelRef.current;
		let hasRenderedRows = false;
		tableContext.askRenderedRows(rendered => {
			hasRenderedRows = rendered.length !== 0;
			// same value will be bailed by react, don't worry
			// and will be combined to one painting if following force update invoked, since they are in same batch
			setHasRow(hasRenderedRows);
			if (!hasRenderedRows) {
				return;
			}
			funcsRef.current.askSelectedRows(tableContext, rows => {
				const selectedMap = new Set(rows.map(ERO.revoke));
				const all = rendered.every(row => selectedMap.has(ERO.revoke(row)));
				if ($model.value !== all) {
					ERO.setValueSilent($model, 'value', all, 'mute-all');
					context.forceUpdate();
				}
			});
		});
		if (!hasRenderedRows && $model.value) {
			ERO.setValueSilent($model, 'value', false, 'mute-all');
			context.forceUpdate();
		}
	});

	return {modelRef, hasRow};
};

/**
 * a checkbox to select/deselect rows in header to remove queue
 */
export const HxTableHeaderSelectToRemoveQueue = () => {
	const funcsRef = useFuncResultRef<HeaderSelectToModelFuncs>(() => {
		return {
			onSelectionsChanged: (tableContext: HxTableContext, listener: () => void) => {
				tableContext.onSelectToRemoveQueue(listener);
			},
			offSelectionsChanged: (tableContext: HxTableContext, listener: () => void) => {
				tableContext.offSelectToRemoveQueue(listener);
			},
			selectTo: (tableContext: HxTableContext, selected: boolean) => {
				tableContext.selectRenderedToRemoveQueue(selected);
			},
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			askSelectedRows: (tableContext: HxTableContext, callback: (rows: Array<any>) => void) => {
				tableContext.askSelectedOfRemoveQueue(callback);
			}
		};
	});
	const {modelRef, hasRow} = useHeaderSelect(funcsRef);

	if (!hasRow) {
		return (void 0);
	}

	// eslint-disable-next-line react-hooks/refs
	return <HxCheckbox $model={modelRef.current} $field="value"/>;
};

const createHeaderSelectToCategoryFuncs = (name: string) => {
	return {
		onSelectionsChanged: (tableContext: HxTableContext, listener: () => void) => {
			tableContext.onSelectToCategory(listener);
		},
		offSelectionsChanged: (tableContext: HxTableContext, listener: () => void) => {
			tableContext.offSelectToCategory(listener);
		},
		selectTo: (tableContext: HxTableContext, selected: boolean) => {
			tableContext.selectRenderedToCategory(name, selected);
		},
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		askSelectedRows: (tableContext: HxTableContext, callback: (rows: Array<any>) => void) => {
			tableContext.askSelectedRowsOfCategory(name, callback);
		}
	};
};

// noinspection JSUnusedGlobalSymbols
/**
 * a checkbox to select/deselect rows in header to category
 */
export const HxTableHeaderSelectToCategory = (props: { name: string }) => {
	const {name} = props;

	const funcsRef = useFuncResultRef<HeaderSelectToModelFuncs>(() => createHeaderSelectToCategoryFuncs(name));
	// make it synchronized
	// eslint-disable-next-line react-hooks/refs
	funcsRef.current = createHeaderSelectToCategoryFuncs(name);
	const {modelRef, hasRow} = useHeaderSelect(funcsRef);

	if (!hasRow) {
		return (void 0);
	}

	// eslint-disable-next-line react-hooks/refs
	return <HxCheckbox $model={modelRef.current} $field="value"/>;
};
