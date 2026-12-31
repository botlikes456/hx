import type {HxTriphaseCheckboxValuePair} from './types';

/**
 * Global configuration settings for HxTriphaseCheckbox component
 */
export interface HxTriphaseCheckboxSettings {
	/** Default value triple for the checked, intermediate and unchecked states */
	values?: HxTriphaseCheckboxValuePair;
	/**
	 * State after toggling an intermediate checkbox. The checkbox never enters
	 * the intermediate state by itself; the host writes the intermediate value
	 * to the model, and this setting decides whether the next toggle goes to
	 * checked or unchecked (default 'checked').
	 */
	nextOfIntermediate?: 'checked' | 'unchecked';
	/** Whether the Enter key toggles the value (default false) */
	enterToSwitchValue?: boolean;
	/** Whether the Space key toggles the value (default true) */
	spaceToSwitchValue?: boolean;
}

/**
 * Default configuration values for HxTriphaseCheckbox
 */
export const HxTriphaseCheckboxDefaults: Required<HxTriphaseCheckboxSettings> = {
	values: [1, 0.5, 0],
	nextOfIntermediate: 'checked',
	enterToSwitchValue: false,
	spaceToSwitchValue: true
};

/**
 * Configure global default settings for all HxTriphaseCheckbox instances
 * @param settings - Configuration options to override defaults
 */
export const configHxTriphaseCheckbox = (settings: HxTriphaseCheckboxSettings): void => {
	HxTriphaseCheckboxDefaults.values = settings.values ?? HxTriphaseCheckboxDefaults.values;
	HxTriphaseCheckboxDefaults.nextOfIntermediate = settings.nextOfIntermediate ?? HxTriphaseCheckboxDefaults.nextOfIntermediate;
	HxTriphaseCheckboxDefaults.enterToSwitchValue = settings.enterToSwitchValue ?? HxTriphaseCheckboxDefaults.enterToSwitchValue;
	HxTriphaseCheckboxDefaults.spaceToSwitchValue = settings.spaceToSwitchValue ?? HxTriphaseCheckboxDefaults.spaceToSwitchValue;
};
