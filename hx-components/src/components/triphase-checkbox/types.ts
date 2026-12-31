import type {HTMLAttributes, ReactElement, ReactNode, RefAttributes} from 'react';
import type {
	HxCommonProps,
	HxEditSingleFieldProps,
	HxHtmlElementProps,
	HxOmittedAtomicAttributes,
	HxOmittedDataAttributes
} from '../../types';

/** Supported model value types for the triphase checkbox states. */
export type HxTriphaseCheckboxValue = string | number | boolean | null | undefined;

/** Value triple mapping the model values of the checked, intermediate and unchecked states. */
export type HxTriphaseCheckboxValuePair = [
	checkedValue: HxTriphaseCheckboxValue,
	intermediateValue: HxTriphaseCheckboxValue,
	uncheckedValue: HxTriphaseCheckboxValue
];

export type ExcludedTriphaseCheckboxDataAttrNames =
	| HxOmittedDataAttributes
	| 'data-hx-triphase-checkbox'
	| 'data-hx-triphase-checkbox-state'
	| 'data-hx-triphase-checkbox-control'
	| 'data-hx-triphase-checkbox-curtain'
	| 'data-hx-triphase-checkbox-icon';

/** Props of the triphase checkbox. */
export interface HxExtTriphaseCheckboxProps<T extends object = object>
	extends HxEditSingleFieldProps<T>, HxCommonProps<ExcludedTriphaseCheckboxDataAttrNames, T> {
	/** Value triple for the checked, intermediate and unchecked states (default [1, 0.5, 0]). */
	values?: HxTriphaseCheckboxValuePair;
	/** Label text content shown after the checkbox */
	text?: ReactNode;
	/** State after toggling an intermediate checkbox; overrides HxTriphaseCheckboxDefaults.nextOfIntermediate. */
	nextOfIntermediate?: 'checked' | 'unchecked';
	/** Enter key toggles the value (default from HxTriphaseCheckboxDefaults, false). */
	enterToSwitchValue?: boolean;
	/** Space key toggles the value (default from HxTriphaseCheckboxDefaults, true). */
	spaceToSwitchValue?: boolean;
}

export type OmittedTriphaseCheckboxHTMLProps = HxOmittedAtomicAttributes;

/** Complete props of the HxTriphaseCheckbox component. */
export type HxTriphaseCheckboxProps<T extends object = object> =
	& HxExtTriphaseCheckboxProps<T>
	& HxHtmlElementProps<HTMLDivElement, HTMLAttributes<HTMLDivElement>, OmittedTriphaseCheckboxHTMLProps, T>;

export type HxTriphaseCheckboxType = <T extends object = object>(
	props: HxTriphaseCheckboxProps<T> & RefAttributes<HTMLDivElement>
) => ReactElement | null;
