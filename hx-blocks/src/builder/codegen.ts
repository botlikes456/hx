import {
	button,
	icon,
	label,
	page,
	type FlexNode
} from '@hxbl/page';
import {appHeader} from '../app-header';
import {pageHeader} from '../page-header';
import type {BuilderState} from './types';

const NOOP = () => (void 0);

export const buildBuilderPageTree = (state: BuilderState): FlexNode => {
	if (state.block === 'app-header') {
		const {brandText, brandIcon, home, signout, content, sticky, zIndex} = state.appHeader;
		const node = appHeader({
			...(brandIcon ? {brandIcon: icon('house')} : {}),
			...(brandText.trim().length === 0 ? {} : {brandText}),
			...(home ? {home: NOOP as never} : {}),
			...(signout ? {signout: NOOP as never} : {}),
			content: content.map((item) => label(item.text, {
				active: item.active,
				clickable: true,
				hoverable: true,
				$events: {onClick: NOOP}
			})),
			sticky,
			zIndex
		});
		return page.flex.vertical({gapY: 'md'}, [node]);
	}
	const {title, description, breadcrumb, actions} = state.pageHeader;
	const lastIndex = breadcrumb.length - 1;
	const node = pageHeader({
		breadcrumb: breadcrumb.map((text, index) => label(text, index === lastIndex
			? {color: 'primary'}
			: {clickable: true, hoverable: true, $events: {onClick: NOOP}})),
		title,
		...(description.trim().length === 0 ? {} : {description}),
		actions: actions.map((action) => button(action.text, {
			variant: action.variant,
			color: action.color,
			$events: {onClick: NOOP}
		}))
	});
	return page.flex.vertical({gapY: 'md'}, [node]);
};

const quote = (value: string): string => `'${value.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;

const appHeaderCall = (state: BuilderState): string => {
	const {brandText, brandIcon, home, signout, content, sticky, zIndex} = state.appHeader;
	const lines: string[] = ['appHeader({'];
	if (brandIcon) {
		lines.push('\tbrandIcon: icon(\'house\'),');
	}
	if (brandText.trim().length > 0) {
		lines.push(`\tbrandText: ${quote(brandText)},`);
	}
	if (home) {
		lines.push('\thome: () => (void 0),');
	}
	if (content.length > 0) {
		lines.push('\tcontent: [');
		content.forEach((item) => {
			lines.push(`\t\tlabel(${quote(item.text)}, {active: ${item.active}, clickable: true, hoverable: true, $events: {onClick: () => (void 0)}}),`);
		});
		lines.push('\t],');
	}
	if (signout) {
		lines.push('\tsignout: () => (void 0),');
	}
	lines.push(`\tsticky: ${sticky},`);
	lines.push(`\tzIndex: ${zIndex}`);
	lines.push('})');
	return lines.join('\n');
};

const pageHeaderCall = (state: BuilderState): string => {
	const {title, description, breadcrumb, actions} = state.pageHeader;
	const lines: string[] = ['pageHeader({'];
	if (breadcrumb.length > 0) {
		lines.push('\tbreadcrumb: [');
		const lastIndex = breadcrumb.length - 1;
		breadcrumb.forEach((text, index) => {
			const options = index === lastIndex
				? "{color: 'primary'}"
				: '{clickable: true, hoverable: true, $events: {onClick: () => (void 0)}}';
			lines.push(`\t\tlabel(${quote(text)}, ${options}),`);
		});
		lines.push('\t],');
	}
	lines.push(`\ttitle: ${quote(title)},`);
	if (description.trim().length > 0) {
		lines.push(`\tdescription: ${quote(description)},`);
	}
	if (actions.length > 0) {
		lines.push('\tactions: [');
		actions.forEach((action) => {
			lines.push(`\t\tbutton(${quote(action.text)}, {variant: '${action.variant}', color: '${action.color}', $events: {onClick: () => (void 0)}}),`);
		});
		lines.push('\t],');
	}
	for (let index = lines.length - 2; index >= 0; index -= 1) {
		const line = lines[index];
		if (line.endsWith(',')) {
			lines[index] = line.slice(0, -1);
			break;
		}
	}
	lines.push('})');
	return lines.join('\n');
};

export const generateBuilderCode = (state: BuilderState): string => {
	const isAppHeader = state.block === 'app-header';
	const usesIcon = isAppHeader && state.appHeader.brandIcon;
	const usesLabel = isAppHeader ? state.appHeader.content.length > 0 : state.pageHeader.breadcrumb.length > 0;
	const usesButton = !isAppHeader && state.pageHeader.actions.length > 0;
	const pageImports = ['page'];
	if (usesIcon) {
		pageImports.push('icon');
	}
	if (usesLabel) {
		pageImports.push('label');
	}
	if (usesButton) {
		pageImports.push('button');
	}
	const blockName = isAppHeader ? 'appHeader' : 'pageHeader';
	const header = isAppHeader ? appHeaderCall(state) : pageHeaderCall(state);
	const call = header.split('\n').map(line => `\t${line}`).join('\n');
	return [
		`import {${pageImports.join(', ')}} from '@hxbl/page';`,
		`import {${blockName}} from '@hxbl/blocks';`,
		'',
		'const root = page.flex.vertical({gapY: \'md\'}, [',
		call,
		']);',
		''
	].join('\n');
};
