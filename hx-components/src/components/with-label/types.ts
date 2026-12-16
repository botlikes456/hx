import type {HTMLAttributes, ReactNode} from 'react';
import type {HxComponentMightHaveDataProps, HxHtmlElementProps, HxOmittedAttributes, HxTooltipProps} from '../../types';

/**
 * Tooltip configuration shown when hovering the label icon.
 */
export interface HxWithLabelTooltipProps extends HxTooltipProps {
	/**
	 * Icon that triggers the tooltip. Preset values render the matching built-in icon
	 * with its theme color: `'required'` (asterisk, danger), `'info'` (info, info),
	 * or `'question'` (question, primary). Any other ReactNode is rendered as-is.
	 * Defaults to `'required'`.
	 */
	icon?: 'required' | 'info' | 'question' | ReactNode;
}

// @ts-expect-error Generic P type extends component props with $model field
export interface HxExtWithLabelProps<T extends object, P extends HxComponentMightHaveDataProps<T>> extends P {
	/** Label rendered above the wrapped component through HxLabel */
	$label?: ReactNode;
	/** Tooltip shown when hovering the label icon */
	$labelTooltip?: HxWithLabelTooltipProps;
	/** Additional HTML attributes to apply to the wrapper div element */
	$domLabelBox?: HxHtmlElementProps<HTMLDivElement, HTMLAttributes<HTMLDivElement>, HxOmittedAttributes, T>;
}

/** Props for a component wrapped with HxWithLabel HOC */
export type HxWithLabelProps<T extends object, P extends HxComponentMightHaveDataProps<T>> = HxExtWithLabelProps<T, P>;
