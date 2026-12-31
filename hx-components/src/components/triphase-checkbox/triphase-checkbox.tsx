import {ERO} from '@hxbl/data';
// @ts-expect-error import React
import React, {
	forwardRef,
	type ForwardedRef,
	type KeyboardEvent,
	useRef
} from 'react';
import {useHxContext} from '../../contexts';
import {useDataMonitor, usePropsToDomExpose} from '../../hooks';
import {AnyUtils, HxDataPropToAttrValueComputer} from '../../utils';
import {Check, Minus} from '../icons';
import {HxLabel} from '../label';
import {HxTriphaseCheckboxDefaults} from './defaults';
import type {HxTriphaseCheckboxProps, HxTriphaseCheckboxType} from './types';

/**
 * Triphase checkbox styled consistently with HxCheckbox, with the same
 * keyboard interaction and reactive model binding. The model field holds the
 * checked, intermediate or unchecked value of `values`; the checkbox never
 * enters the intermediate state by itself, the host writes the intermediate
 * value to the model. nextOfIntermediate decides whether toggling an
 * intermediate checkbox goes to checked or unchecked.
 */
export const HxTriphaseCheckbox = forwardRef(<T extends object = object>(
	props: HxTriphaseCheckboxProps<T>,
	ref: ForwardedRef<HTMLDivElement>
) => {
	const {
		values = HxTriphaseCheckboxDefaults.values,
		text,
		nextOfIntermediate = HxTriphaseCheckboxDefaults.nextOfIntermediate,
		enterToSwitchValue = HxTriphaseCheckboxDefaults.enterToSwitchValue,
		spaceToSwitchValue = HxTriphaseCheckboxDefaults.spaceToSwitchValue,
		$model, $field,
		...rest
	} = props;
	const context = useHxContext();
	const {visible, disabled} = useDataMonitor(props);
	const checkboxRef = useRef<HTMLSpanElement | null>(null);

	const modelValue = ERO.getValue($model, $field);
	const isIntermediate = modelValue === values[1];
	const isChecked = modelValue === values[0];

	const switchValue = (): void => {
		let nextValue = values[0];
		if (isIntermediate) {
			nextValue = nextOfIntermediate === 'checked' ? values[0] : values[2];
		} else if (isChecked) {
			nextValue = values[2];
		}
		ERO.setValue($model, $field, nextValue);
		context.forceUpdate();
	};
	const onKeyDown = (ev: KeyboardEvent<HTMLSpanElement>): void => {
		if (disabled) {
			return;
		}
		switch (ev.key) {
			case 'Enter': {
				if (enterToSwitchValue) {
					ev.preventDefault();
					switchValue();
				}
				break;
			}
			case ' ': {
				if (spaceToSwitchValue) {
					ev.preventDefault();
					switchValue();
				}
				break;
			}
			default: {
				break;
			}
		}
	};
	const onCheckboxClick = (): void => {
		if (disabled) {
			return;
		}
		switchValue();
	};
	const onCheckboxKeyDown = (ev: KeyboardEvent<HTMLSpanElement>): void => {
		if (disabled) {
			return;
		}
		onKeyDown(ev);
	};
	const onCheckboxLabelClick = (): void => {
		if (disabled) {
			return;
		}
		checkboxRef.current?.focus();
		switchValue();
	};
	const onCheckboxLabelKeyDown = (ev: KeyboardEvent<HTMLSpanElement>): void => {
		if (disabled) {
			return;
		}
		checkboxRef.current?.focus();
		onKeyDown(ev);
	};
	const onCheckboxLabelMouseEnter = (): void => {
		checkboxRef.current?.setAttribute('data-hx-hover', '');
	};
	const onCheckboxLabelMouseLeave = (): void => {
		checkboxRef.current?.removeAttribute('data-hx-hover');
	};

	const restProps = usePropsToDomExpose(rest, $model, context, {
		key: 'HxTriphaseCheckbox', visible, disabled
	});
	const hasText = !AnyUtils.isEmpty(text, false);
	const state = isIntermediate ? 'intermediate' : (isChecked ? 'checked' : 'unchecked');

	return <div {...restProps}
	            data-hx-triphase-checkbox=""
	            data-hx-model-path={ERO.loosePathOf($model, $field)}
	            data-hx-triphase-checkbox-state={state}
	            ref={ref}>
		<span role="checkbox"
		      tabIndex={disabled ? (void 0) : 0}
		      data-hx-triphase-checkbox-control=""
		      ref={checkboxRef}
		      onClick={onCheckboxClick}
		      onKeyDown={onCheckboxKeyDown}>
			{isIntermediate
				? <Minus data-hx-triphase-checkbox-icon=""/>
				: <Check data-hx-triphase-checkbox-icon=""/>}
			<span data-hx-triphase-checkbox-curtain=""/>
		</span>
		{hasText
			? <HxLabel $model={$model}
			           text={text}
			           onClick={onCheckboxLabelClick}
			           onKeyDown={onCheckboxLabelKeyDown}
			           onMouseEnter={onCheckboxLabelMouseEnter}
			           onMouseLeave={onCheckboxLabelMouseLeave}/>
			: (void 0)}
	</div>;
}) as unknown as HxTriphaseCheckboxType;
// @ts-expect-error assign component name
HxTriphaseCheckbox.displayName = 'HxTriphaseCheckbox';

HxDataPropToAttrValueComputer.create('HxTriphaseCheckbox').register();
