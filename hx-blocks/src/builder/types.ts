export type BuilderBlock = 'app-header' | 'page-header';
export type BuilderPreviewWidth = 'full' | 'narrow';
export type BuilderButtonVariant = 'solid' | 'outline' | 'ghost';
export type BuilderButtonColor = 'primary' | 'danger';

export interface BuilderAppHeaderContentItem {
	text: string;
	active: boolean;
}

export interface BuilderPageHeaderAction {
	text: string;
	variant: BuilderButtonVariant;
	color: BuilderButtonColor;
}

export interface BuilderState {
	block: BuilderBlock;
	previewWidth: BuilderPreviewWidth;
	appHeader: {
		brandText: string;
		brandIcon: boolean;
		home: boolean;
		signout: boolean;
		content: BuilderAppHeaderContentItem[];
		sticky: boolean;
		zIndex: number;
	};
	pageHeader: {
		title: string;
		description: string;
		breadcrumb: string[];
		actions: BuilderPageHeaderAction[];
	};
}
