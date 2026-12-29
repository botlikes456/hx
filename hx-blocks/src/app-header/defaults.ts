export interface HxAppHeaderSettings {
	sticky?: boolean;
	zIndex?: number;
}

export const HxAppHeaderDefaults: Required<HxAppHeaderSettings> = {
	sticky: true,
	zIndex: 100
};

export const configHxAppHeader = (settings: HxAppHeaderSettings): void => {
	HxAppHeaderDefaults.sticky = settings.sticky ?? HxAppHeaderDefaults.sticky;
	HxAppHeaderDefaults.zIndex = settings.zIndex ?? HxAppHeaderDefaults.zIndex;
};
