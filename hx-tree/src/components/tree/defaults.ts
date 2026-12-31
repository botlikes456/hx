import type {ReactNode} from 'react';
import type {HxTreeToolbar} from './types';

/** Global configuration settings of HxTree. */
export interface HxTreeSettings {
	/** Whether the tree root renders its border. */
	border?: boolean;
	/** Tree-level global checkable switch. */
	checkable?: boolean;
	/** When true, checking a node does not cascade to its parents or children. */
	strictCheck?: boolean;
	/** Renders a search input above the tree. */
	searchable?: boolean;
	/** Toolbar actions rendered in the header row. */
	toolbar?: HxTreeToolbar;
	/** i18n key or content shown when no node is visible. */
	noDataKey?: ReactNode;
	/** i18n key or text of the built-in search input placeholder. */
	searchPlaceholderKey?: ReactNode;
}

/** Default configuration values of HxTree. */
export const HxTreeDefaults: Required<HxTreeSettings> = {
	border: true,
	checkable: false,
	strictCheck: false,
	searchable: false,
	toolbar: [],
	noDataKey: '~HxTree.NoData',
	searchPlaceholderKey: '~HxTree.SearchPlaceholder'
};

/** Configure global default settings for all HxTree instances. */
export const configHxTree = (settings: HxTreeSettings): void => {
	HxTreeDefaults.border = settings.border ?? HxTreeDefaults.border;
	HxTreeDefaults.checkable = settings.checkable ?? HxTreeDefaults.checkable;
	HxTreeDefaults.strictCheck = settings.strictCheck ?? HxTreeDefaults.strictCheck;
	HxTreeDefaults.searchable = settings.searchable ?? HxTreeDefaults.searchable;
	HxTreeDefaults.toolbar = settings.toolbar ?? HxTreeDefaults.toolbar;
	HxTreeDefaults.noDataKey = settings.noDataKey ?? HxTreeDefaults.noDataKey;
	HxTreeDefaults.searchPlaceholderKey = settings.searchPlaceholderKey ?? HxTreeDefaults.searchPlaceholderKey;
};
