// @ts-expect-error import React
import React, {type FC, type ForwardedRef, forwardRef, type ReactNode} from 'react';
import {useHxContext} from '../../contexts';
import {useDataMonitor, usePropsToDomExpose} from '../../hooks';
import type {HxColor, HxComponentDataProps, HxComponentMightHaveDataProps, HxTooltipProps} from '../../types';
import {DOMUtils, HxDataPropToAttrValueComputer} from '../../utils';
import {Asterisk, Info, Question} from '../icons';
import {HxLabel} from '../label';
import type {HxWithLabelProps} from './types';

type PresetLabelIcon = 'required' | 'info' | 'question';

const isPresetLabelIcon = (icon: ReactNode): icon is PresetLabelIcon => {
	return icon === 'required' || icon === 'info' || icon === 'question';
};

const resolvePresetLabelIcon = (icon: PresetLabelIcon): { icon: ReactNode, color: HxColor } => {
	switch (icon) {
		case 'info': {
			return {icon: <Info/>, color: 'info'};
		}
		case 'question': {
			return {icon: <Question/>, color: 'primary'};
		}
		case 'required':
		default: {
			return {icon: <Asterisk/>, color: 'danger'};
		}
	}
};

type HxWithLabelViewProps<T extends object, P extends HxComponentDataProps<T>> = HxWithLabelProps<T, P>;

interface HxWithLabelInnerProps<T extends object, P extends HxComponentDataProps<T>> {
	C: FC<P>;
	originProps: HxWithLabelViewProps<T, P>;
}

/** Shared render logic of the with-label wrapper: the label row above the wrapped component. */
const HxWithLabelInner =
	forwardRef(<T extends object, P extends HxComponentDataProps<T>, EL extends HTMLElement>(props: HxWithLabelInnerProps<T, P>, ref: ForwardedRef<EL>) => {
		const {C, originProps} = props;
		const {
			$model, $label, $labelTooltip, $domLabelBox,
			...rest
		} = originProps;

		const context = useHxContext();
		const {visible, disabled, readonly} = useDataMonitor(originProps);
		const $wrapper = {...$domLabelBox, ...DOMUtils.pickCommonPositionProps(rest)};
		const wrapperProps = usePropsToDomExpose($wrapper, $model, context, {
			key: 'HxWithLabel', visible, disabled, readonly
		});

		const hasLabelRow = $label != null || $labelTooltip != null;
		let labelIcon: ReactNode = (void 0);
		let labelIconColor: HxColor | undefined = (void 0);
		let labelIconKind: PresetLabelIcon | undefined = (void 0);
		let tooltip: HxTooltipProps | undefined = (void 0);
		if ($labelTooltip != null) {
			const {icon = 'required', ...tooltipProps} = $labelTooltip;
			if (isPresetLabelIcon(icon)) {
				const resolved = resolvePresetLabelIcon(icon);
				labelIcon = resolved.icon;
				labelIconColor = resolved.color;
				labelIconKind = icon;
			} else {
				labelIcon = icon;
			}
			tooltip = tooltipProps;
		}

		return <div {...wrapperProps}
		            data-hx-with-label-box="">
			{hasLabelRow
				? <div data-hx-with-label-row="">
					{$label != null
						? <HxLabel $model={$model} text={$label} data-hx-with-label-text=""/>
						: (void 0)}
					{$labelTooltip != null
						? <HxLabel $model={$model}
						           text={labelIcon}
						           color={labelIconColor}
						           tooltip={tooltip}
						           data-hx-with-label-icon=""
						           data-hx-with-label-icon-kind={labelIconKind ?? (void 0)}/>
						: (void 0)}
				</div>
				: (void 0)}
			{/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
			<C {...rest as any}
			   $model={$model}
			   $visible={visible} $disabled={disabled} $readonly={readonly}
			   ref={ref}/>
		</div>;
	});
HxWithLabelInner.displayName = 'HxWithLabelInner';

HxDataPropToAttrValueComputer.create('HxWithLabel').register();

/**
 * Higher-order component that adds a label row above any reactive component.
 * The label is rendered through HxLabel, so i18n keys prefixed with "~" are translated.
 * An optional tooltip is attached to an icon next to the label.
 *
 * @example
 * ```tsx
 * const HxWithLabelInput = HxWithLabel(HxInput);
 *
 * <HxWithLabelInput
 *   $label="Email"
 *   $labelTooltip={{content: 'We never share your email', icon: 'required'}}
 *   $model={formModel}
 *   $field="email"
 * />
 * ```
 *
 * @typeParam T - Type of the reactive model object
 * @typeParam P - Props type of the base component to wrap
 * @param C - Base component to wrap with a label row
 * @returns Wrapped component with added `$label` and `$labelTooltip` props
 */
export const HxWithLabel =
	<T extends object, P extends HxComponentMightHaveDataProps<T>, EL extends HTMLElement>(C: FC<P>) => {
		return forwardRef((props: HxWithLabelProps<T, P>, ref: ForwardedRef<EL>) => {
			// @ts-expect-error ignore check
			return <HxWithLabelInner C={C} originProps={props} ref={ref}/>;
		});
	};
