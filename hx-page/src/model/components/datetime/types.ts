import type {
	HxDateTimePickerDisplayFormat,
	HxExtDateTimePickerProps,
	HxObject,
	OmittedDateTimePickerHTMLProps
} from '@hxbl/components';
import type {HTMLAttributes} from 'react';
import type {
	PageContentNode,
	PageContentNodeStdProps,
	PageContentNodeWithCheckProps,
	PageContentNodeWithLabelProps,
	PageContentOrReactNode
} from '../../../runtime';
import type {StripDataAttrs} from '../types';

/** Date/time picker props with page content labels/icons and wrapper groups. */
export type DateTimeProps =
	& StripDataAttrs<Omit<HxExtDateTimePickerProps<object>,
		| 'tooltip' | 'displayFormat' | 'placeholderKey' | 'calendarIcon'
		| 'startOfDayKey' | 'noonOfDayKey' | 'endOfDayKey'
		| 'todayKey' | 'clearKey' | 'confirmKey'
		| '$model'>>
	& {
	readonly $model?: HxObject<object>;
	/** Display format; defaults to the constructor kind: datetime '@d/ymd :hns', date '@d/ymd', time '@d:hns'. */
	readonly displayFormat?: HxDateTimePickerDisplayFormat;
	readonly placeholderKey?: PageContentOrReactNode;
	readonly calendarIcon?: PageContentOrReactNode;
	readonly startOfDayKey?: PageContentOrReactNode;
	readonly noonOfDayKey?: PageContentOrReactNode;
	readonly endOfDayKey?: PageContentOrReactNode;
	readonly todayKey?: PageContentOrReactNode;
	readonly clearKey?: PageContentOrReactNode;
	readonly confirmKey?: PageContentOrReactNode;
}
	& PageContentNodeWithCheckProps
	& PageContentNodeWithLabelProps;

/** Everything accepted by a datetime/date/time constructor. */
export interface DateTimeOptions
	extends DateTimeProps, PageContentNodeStdProps<HTMLDivElement, HTMLAttributes<HTMLDivElement>, object, OmittedDateTimePickerHTMLProps> {
}

/** Date-time picker element (date + time). */
export interface DateTimeNode extends DateTimeOptions, PageContentNode {
	readonly $nodeType: '$hx-datetime';
}

/** Date-only picker element. */
export interface DateNode extends DateTimeOptions, PageContentNode {
	readonly $nodeType: '$hx-date';
}

/** Time-only picker element. */
export interface TimeNode extends DateTimeOptions, PageContentNode {
	readonly $nodeType: '$hx-time';
}

/** Any date/time picker page node. */
export type DateTimeLikeNode = DateTimeNode | DateNode | TimeNode;

/** Creates a datetime picker node. */
export interface DateTimeFactory {
	(options: DateTimeOptions): DateTimeNode;
}

/** Creates a date picker node. */
export interface DateFactory {
	(options: DateTimeOptions): DateNode;
}

/** Creates a time picker node. */
export interface TimeFactory {
	(options: DateTimeOptions): TimeNode;
}
