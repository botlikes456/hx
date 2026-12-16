// @ts-expect-error import React
import React, {type FC, type ForwardedRef, forwardRef} from 'react';
import {useHxContext} from '../../contexts';
import {type CheckPropSuppliedOn, useDataMonitor, usePropsToDomExpose} from '../../hooks';
import type {HxComponentDataProps} from '../../types';
import {DOMUtils, HxDataPropToAttrValueComputer} from '../../utils';
import {HxCheckMessage} from './check-message';
import type {HxWithCheckCreateOptions, HxWithCheckProps} from './types';

type HxWithCheckViewProps<T extends object, P extends HxComponentDataProps<T>> =
	HxWithCheckProps<T, P> & HxWithCheckCreateOptions<T, P>;

interface HxWithCheckInnerProps<T extends object, P extends HxComponentDataProps<T>> {
	C: FC<P>,
	originProps: HxWithCheckViewProps<T, P>,
	optionsSupplyOn?: (props: P) => CheckPropSuppliedOn;
}

/** Shared render logic of the with-check wrappers: the checked component and its message. */
const HxWithCheckInner =
	forwardRef(<T extends object, P extends HxComponentDataProps<T>, EL extends HTMLElement>(props: HxWithCheckInnerProps<T, P>, ref: ForwardedRef<EL>) => {
		const {C, originProps, optionsSupplyOn} = props;
		const {
			$model, $check, $supplyOn, alwaysKeepMessageDOM,
			$domCheckBox, $domCheckMsg,
			...rest
		} = originProps;

		const context = useHxContext();
		const {visible, disabled, readonly} = useDataMonitor(originProps);
		const $wrapper = {...$domCheckBox, ...DOMUtils.pickCommonPositionProps(rest)};
		const wrapperProps = usePropsToDomExpose($wrapper, $model, context, {
			key: 'HxWithCheck', visible, disabled, readonly
		});

		return <div {...wrapperProps}
		            data-hx-with-check={$check?.handle != null ? '' : (void 0)}
		            data-hx-with-check-box="">
			{/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
			<C {...rest as any}
			   $model={$model}
			   $visible={visible} $disabled={disabled} $readonly={readonly}
			   ref={ref}/>
			<HxCheckMessage {...$domCheckMsg} $model={$model}
				// @ts-expect-error ignore the generic type check
				            $check={$check}
				            $checkProps={originProps}
				// @ts-expect-error ignore the generic type check
				            $supplyOn={optionsSupplyOn ?? $supplyOn}
				            alwaysKeepMessageDOM={alwaysKeepMessageDOM}/>
		</div>;
	});
HxWithCheckInner.displayName = 'HxWithCheckInner';

HxDataPropToAttrValueComputer.create('HxWithCheck').register();

/**
 * Higher-order component that adds form validation capabilities to any reactive component.
 * Wraps the base component and automatically displays validation error messages below it.
 * Supports custom validation rules and reactive updates when model values change.
 * The monitor path (`$supplyOn`) is supplied at creation time through `options`; it takes
 * precedence over a per-instance `$supplyOn` prop.
 *
 * @example
 * ```tsx
 * // Basic usage: create a validated input component with a creation-time $supplyOn
 * const HxWithCheckInput = HxWithCheckWithSupplyOn(HxInput, {
 *   $supplyOn: (props) => props.$field // Validate when the input field changes
 * });
 * ```
 *
 * @example
 * ```tsx
 * // Usage in form
 * <HxWithCheckInput
 *   $model={formModel}
 *   $field="email"
 * />
 * ```
 *
 * @features
 * - Adds validation support to any component that accepts $model and $field props
 * - Automatically displays validation errors with proper styling and i18n support
 * - Supports multiple validation rules: required, pattern, minLength, maxLength, custom validators
 * - Reactive validation triggers when monitored fields change
 * - Configurable error message display behavior
 * - Compatible with all existing Hx components
 *
 * @typeParam T - Type of the reactive model object
 * @typeParam P - Props type of the base component to wrap
 * @param C - Base component to wrap with validation capabilities
 * @param options - Required creation options; `options.$supplyOn` supplies the monitor path for checks that omit `on`
 * @returns Wrapped component with added validation props and error message display
 *
 * @remarks
 * When creating a wrapped component, always assign a specific type to ensure proper TypeScript hints:
 * ```ts
 * export type HxWithCheckInputType = <T extends object>(
 *   props: HxInputProps<T> & CheckProps<T> & RefAttributes<HTMLInputElement>
 * ) => ReactElement | null;
 * export const HxWithCheckInput = HxWithCheckWithSupplyOn(HxInput, HxWithCheckInputOptions) as unknown as HxWithCheckInputType;
 * ```
 */
export const HxWithCheckWithSupplyOn =
	<T extends object, P extends HxComponentDataProps<T>, EL extends HTMLElement>(C: FC<P>, options: Required<HxWithCheckCreateOptions<T, P>>) => {
		return forwardRef((props: HxWithCheckProps<T, P>, ref: ForwardedRef<EL>) => {
			// @ts-expect-error ignore check
			return <HxWithCheckInner C={C} originProps={props} optionsSupplyOn={options.$supplyOn} ref={ref}/>;
		});
	};

/**
 * Higher-order component that adds form validation capabilities to any reactive component,
 * with `$supplyOn` supplied on each instance through props.
 *
 * @example
 * ```tsx
 * const ValidatedInput = HxWithCheck(HxInput);
 *
 * <ValidatedInput
 *   $model={formModel}
 *   $field="email"
 *   $supplyOn={(props) => props.$field}
 * />
 * ```
 */
export const HxWithCheck =
	<T extends object, P extends HxComponentDataProps<T>, EL extends HTMLElement>(C: FC<P>) => {
		return forwardRef((props: HxWithCheckProps<T, P> & HxWithCheckCreateOptions<T, P>, ref: ForwardedRef<EL>) => {
			// @ts-expect-error ignore check
			return <HxWithCheckInner C={C} originProps={props} ref={ref}/>;
		});
	};
