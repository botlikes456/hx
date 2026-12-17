import {HxPageRuntime} from '../../../runtime';
import {renderDateTime} from './render';
import type {
	DateFactory,
	DateNode,
	DateTimeFactory,
	DateTimeNode,
	DateTimeOptions,
	TimeFactory,
	TimeNode
} from './types';
import {validateDateTime} from './validate';

const createNode = <N extends DateTimeNode | DateNode | TimeNode>(
	$nodeType: N['$nodeType'],
	options: DateTimeOptions
): N => {
	return HxPageRuntime.buildContentNode<N>($nodeType, options);
};

/** Create a datetime picker bound to the reactive model; displayFormat defaults to '@d/ymd :hns'. */
export const datetime: DateTimeFactory = (options: DateTimeOptions): DateTimeNode => createNode('$hx-datetime', options);

/** Create a date picker bound to the reactive model; displayFormat defaults to '@d/ymd'. */
export const date: DateFactory = (options: DateTimeOptions): DateNode => createNode('$hx-date', options);

/** Create a time picker bound to the reactive model; displayFormat defaults to '@d:hns'. */
export const time: TimeFactory = (options: DateTimeOptions): TimeNode => createNode('$hx-time', options);

HxPageRuntime.register('$hx-datetime', renderDateTime, validateDateTime);
HxPageRuntime.register('$hx-date', renderDateTime, validateDateTime);
HxPageRuntime.register('$hx-time', renderDateTime, validateDateTime);
