import {ERO} from '@hxbl/data';
import {HxBox, HxInput} from '@hxbl/components';
import type {Meta, StoryObj} from '@storybook/react-vite';
import React, {createElement, type ReactNode} from 'react';
import {button, rc, flex, hxc, input, label, page, renderPage} from '../src';

const meta: Meta = {
	title: 'Page/Components',
	parameters: {
		layout: 'padded'
	}
};

export default meta;

type Story = StoryObj<typeof meta>;

const showcaseUser = ERO.reactive({
	name: 'Ada Lovelace',
	role: 'Engineer'
});

const showcaseModel = ERO.reactive({
	title: 'Model title',
	locked: false,
	submitted: false,
	showActions: true,
	clicks: 0,
	changes: 0,
	email: 'ada@example.com',
	password: 'hunter2',
	confirmPassword: 'hunter2',
	stock: 12,
	createdAt: '2026-01-15T10:30:00Z',
	price: 1234.5,
	user: showcaseUser
});

const checkModel = ERO.reactive({
	email: 'ada@example.com',
	password: 'hunter2',
	confirmPassword: 'hunter3',
	stock: 4,
	submitted: false
});

const bumpClicks = (_event: unknown, model: unknown) => {
	const target = model as {clicks?: number} | undefined;
	if (target != null) {
		target.clicks = (target.clicks ?? 0) + 1;
	}
};

const trackChange = (_event: unknown, model: unknown): 'repaint' => {
	const target = model as {changes?: number} | undefined;
	if (target != null) {
		target.changes = (target.changes ?? 0) + 1;
	}
	return 'repaint';
};

const COLORS = ['primary', 'success', 'warn', 'danger', 'info', 'waive'] as const;
const VARIANTS = ['solid', 'outline', 'ghost', 'link'] as const;

export const Buttons: Story = {
	render: () => renderPage(
		page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: showcaseModel}, [
			label('Button color and variant combinations', {paddingX: 'sm', border: true, borderRadius: 'sm'}),
			flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, COLORS.map((color) => button(`color: ${color}`, {
				color,
				variant: 'solid'
			}))),
			flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, VARIANTS.map((variant) => button(`variant: ${variant}`, {
				color: 'primary',
				variant
			}))),
			flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
				button('uppercase: true', {uppercase: true}),
				button('uppercase: false', {uppercase: false}),
				button('valueUseI18N: true', {valueUseI18N: true}),
				button('model-bound text', {$field: 'title', valueUseI18N: false}),
				button(rc('span', {children: 'Page node text'}), {color: 'info', variant: 'outline'}),
				button(createElement('strong', null, 'React node text'), {color: 'success', variant: 'ghost'})
			]),
			label('Button with reactive state, DOM groups, events and tooltip'),
			flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
				button('Click and change tracker', {
					color: 'primary',
					$attrs: {
						'data-testid': 'tracked-button',
						className: 'tracked-button',
						'data-clicks': (model) => ((model as {clicks?: number} | undefined)?.clicks ?? 0)
					},
					$style: {letterSpacing: '0.02em'},
					$events: {onClick: bumpClicks},
					$change: {
						on: 'clicks',
						handle: trackChange
					},
					$tooltip: {
						content: 'Tooltip on button',
						position: 'top',
						showDelay: 100,
						hideDelay: 50
					}
				}),
				button('disabled: false', {$disabled: false}),
				button('disabled: true', {$disabled: true}),
				button('disabled: function', {
					$disabled: (model) => Boolean((model as {locked?: boolean}).locked)
				}),
				button('disabled: monitor', {
					$disabled: {
						on: 'locked',
						handle: (_event, model) => Boolean((model as {locked?: boolean}).locked),
						default: false
					}
				}),
				button('visible: function', {$visible: (model) => Boolean((model as {showActions?: boolean}).showActions)}),
				button('visible: monitor', {
					$visible: {
						on: 'showActions',
						handle: (_event, model) => Boolean((model as {showActions?: boolean}).showActions),
						default: true
					}
				})
			]),
			label('Changes counter:'),
			label({$field: 'changes', color: 'primary'})
		])
	)
};

export const Labels: Story = {
	render: () => renderPage(
		page.flex.vertical({gapY: 'sm', paddingX: 'md', paddingY: 'md', $model: showcaseModel}, [
			label('Label colors', {paddingX: 'sm', border: true, borderRadius: 'sm'}),
			flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, COLORS.map((color) => label(`color: ${color}`, {
				color,
				opaque: true,
				paddingX: 'sm',
				borderRadius: 'sm'
			}))),
			flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
				label('clickable', {clickable: true}),
				label('hoverable', {hoverable: true}),
				label('hovered', {hovered: true}),
				label('active', {active: true}),
				label('opaque', {opaque: true, color: 'primary'}),
				label('indent', {indent: true}),
				label('paddingX text-indent', {paddingX: 'text-indent'}),
				label('paddingX none', {paddingX: 'none'}),
				label('valueUseI18N true', {valueUseI18N: true})
			]),
			label('Label text sources', {paddingX: 'sm', border: true, borderRadius: 'sm'}),
			flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
				label('Plain string'),
				label('~i18n-key-demo'),
				label('\\~escaped-tilde'),
				label(createElement('em', null, 'React element text')),
				label(rc('span', {children: 'Page node text'})),
				label('Label with options', {color: 'success', opaque: true, clickable: true})
			]),
			label('Model-bound labels', {paddingX: 'sm', border: true, borderRadius: 'sm'}),
			flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
				label({$field: 'createdAt', format: 'df', color: 'primary'}),
				label({$field: 'price', format: 'nf2', valueUseI18N: false}),
				label({$field: 'user.name', valueUseI18N: true}),
				flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center', $field: 'user'}, [
					label({$field: './name'}),
					label({$field: './role', valueUseI18N: true})
				])
			]),
			label('Label state, events, DOM groups and tooltip'),
			flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
				label('disabled: false', {$disabled: false}),
				label('disabled: true', {$disabled: true}),
				label('disabled: function', {
					$disabled: (model) => Boolean((model as {locked?: boolean}).locked)
				}),
				label('disabled: monitor', {
					$disabled: {
						on: 'locked',
						handle: (_event, model) => Boolean((model as {locked?: boolean}).locked),
						default: false
					}
				}),
				label('visible: false', {$visible: false}),
				label('visible: function', {$visible: () => true}),
				label('change: repaint', {
					$change: {
						on: 'clicks',
						handle: trackChange
					}
				}),
				label('DOM groups and tooltip', {
					$attrs: {
						'data-testid': 'label-dom',
						className: 'label-dom',
						'data-clicks': (model) => ((model as {clicks?: number} | undefined)?.clicks ?? 0)
					},
					$style: {textDecoration: 'underline'},
					$events: {onClick: bumpClicks},
					$tooltip: rc('span', {children: 'Label page node tooltip'})
				})
			])
		])
	)
};

export const Inputs: Story = {
	render: () => renderPage(
		page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: showcaseModel}, [
			label('Input value, placeholder, prefix/suffix and box groups', {paddingX: 'sm', border: true, borderRadius: 'sm'}),
			flex.horizontal({gapX: 'md', wrap: true, alignItems: 'start'}, [
				input({
					$field: 'email',
					placeholder: 'you@example.com',
					selectAll: true,
					$attrs: {'data-testid': 'email-input', className: 'email-input'},
					$style: {minWidth: '220px'},
					$events: {onFocus: () => (void 0)},
					$tooltip: 'Input tooltip'
				}),
				input({
					$field: 'price',
					placeholder: rc('span', {children: 'Page node placeholder'}),
					prefix: ['$ ', createElement('span', null, 'USD ')],
					suffix: [label('cents', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-suffix']})],
					toModel: (value) => Number(value ?? 0),
					fromModel: (value) => String(value ?? ''),
					emitChangeOnBlur: false,
					emitChangeDelay: 0,
					$box: {
						$attrs: {'data-testid': 'price-box'},
						$style: {padding: '4px'},
						$events: {onClick: () => (void 0)}
					},
					$attrs: {'data-testid': 'price-input'}
				}),
				input.pwd({
					$field: 'password',
					placeholder: 'Password',
					selectAll: false,
					emitChangeOnBlur: true,
					$attrs: {'data-testid': 'password-input'}
				}),
				input({
					$field: 'title',
					placeholder: createElement('span', null, 'React node placeholder'),
					prefix: [createElement('span', null, 'T ')],
					suffix: [rc('span', {children: ' page'})]
				})
			]),
			label('Model paths: relative and absolute', {paddingX: 'sm', border: true, borderRadius: 'sm'}),
			flex.horizontal({gapX: 'md', wrap: true, alignItems: 'center', $field: 'user'}, [
				input({$field: './name', placeholder: 'Relative to inherited user model'}),
				input({$field: './role', placeholder: 'Inherited user model'})
			]),
			flex.horizontal({gapX: 'md', wrap: true, alignItems: 'center'}, [
				input({$field: '/user.name', placeholder: 'Absolute path'})
			]),
			label('Explicit child $model overrides the inherited model'),
			flex.horizontal({gapX: 'md', wrap: true, alignItems: 'center', $model: showcaseModel.user}, [
				input({$field: './name', placeholder: 'Explicit $model override'})
			]),
			label('Input reactive state forms', {paddingX: 'sm', border: true, borderRadius: 'sm'}),
			flex.horizontal({gapX: 'md', wrap: true, alignItems: 'start'}, [
				input({
					$field: 'user.name',
					placeholder: 'readonly boolean',
					$readonly: true
				}),
				input({
					$field: 'user.role',
					placeholder: 'readonly function',
					$readonly: (model) => Boolean((model as {locked?: boolean}).locked)
				}),
				input({
					$field: 'title',
					placeholder: 'readonly monitor',
					$readonly: {
						on: 'locked',
						handle: (_event, model) => Boolean((model as {locked?: boolean}).locked),
						default: false
					}
				}),
				input({
					$field: 'email',
					placeholder: 'disabled boolean',
					$disabled: true
				}),
				input({
					$field: 'password',
					placeholder: 'disabled function',
					$disabled: (model) => Boolean((model as {submitted?: boolean}).submitted)
				}),
				input({
					$field: 'stock',
					placeholder: 'disabled monitor',
					$disabled: {
						on: 'submitted',
						handle: (_event, model) => Boolean((model as {submitted?: boolean}).submitted),
						default: false
					}
				}),
				input({
					$field: 'confirmPassword',
					placeholder: 'visible monitor',
					$visible: {
						on: 'showActions',
						handle: (_event, model) => Boolean((model as {showActions?: boolean}).showActions),
						default: true
					}
				}),
				input({
					$field: 'createdAt',
					placeholder: 'change rules',
					$change: [
						{
							on: 'createdAt',
							handle: () => 'repaint'
						},
						{
							on: ['createdAt', 'title'],
							handle: () => ['repaint']
						}
					]
				})
			])
		])
	)
};

export const ValidationInputs: Story = {
	render: () => renderPage(
		page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: checkModel}, [
			label('$check validation rules', {paddingX: 'sm', border: true, borderRadius: 'sm'}),
			flex.horizontal({gapX: 'md', wrap: true, alignItems: 'start'}, [
				input({
					$field: 'email',
					placeholder: 'Email with string error',
					emitChangeDelay: 0,
					alwaysKeepMessageDOM: true,
					$check: {
						handle: (_event, model) => {
							const email = (model as {email?: string}).email;
							if (!email) {
								return 'Email is required';
							}
							return email.includes('@') ? (void 0) : 'Email must contain @';
						}
					},
					$checkBox: {
						$attrs: {'data-testid': 'email-check-box'},
						$style: {padding: '4px'},
						$events: {onClick: () => (void 0)}
					},
					$checkMsg: {
						$attrs: {'data-testid': 'email-check-msg'},
						$style: {fontSize: 'xs'}
					}
				}),
				input({
					$field: 'stock',
					placeholder: 'Stock with warn result and scopes',
					emitChangeDelay: 0,
					$check: {
						on: ['stock', 'submitted'],
						scopes: ['save', 'submit'],
						handle: (_event, model) => {
							const stock = (model as {stock?: number}).stock;
							return stock != null && stock < 10 ? {level: 'warn' as const, message: 'Low stock'} : (void 0);
						}
					},
					$checkBox: {$attrs: {'data-testid': 'stock-check-box'}},
					$checkMsg: {$attrs: {'data-testid': 'stock-check-msg'}}
				}),
				input.pwd({
					$field: 'password',
					placeholder: 'Password for cross-field check'
				}),
				input({
					$field: 'confirmPassword',
					placeholder: 'Confirm with multi-field on',
					emitChangeDelay: 0,
					$check: {
						on: ['password', 'confirmPassword'],
						scopes: 'save',
						handle: (_event, model) => {
							const target = model as {password?: string; confirmPassword?: string};
							return target.password === target.confirmPassword ? (void 0) : 'Passwords do not match';
						}
					}
				})
			]),
			label('Wrapper options are ignored when $check is absent'),
			input({
				$field: 'email',
				placeholder: 'No $check: wrapper options ignored',
				alwaysKeepMessageDOM: true,
				$checkBox: {$attrs: {'data-testid': 'ignored-check-box'}},
				$checkMsg: {$attrs: {'data-testid': 'ignored-check-msg'}}
			})
		])
	)
};

interface InfoBoxProps {
	readonly title: string;
	readonly children?: ReactNode;
}

const InfoBox = ({title, children}: InfoBoxProps) => createElement('div', {
	style: {
		padding: '8px',
		border: '1px dashed #888',
		borderRadius: '4px'
	}
}, createElement('strong', null, title), children);

export const RcEscapeHatch: Story = {
	render: () => renderPage(
		page.flex.vertical({gapY: 'sm', paddingX: 'md', paddingY: 'md'}, [
			rc('section', {
				className: 'native-tag-component',
				style: {padding: '8px', border: '1px solid #ccc'}
			}, [
				label('Component node with a native tag'),
				button('Nested page node button')
			]),
			rc(InfoBox, {title: 'Custom React component', className: 'custom-component'}, [
				label('Children rendered as page nodes'),
				rc('span', {children: 'Nested native span component'})
			]),
			rc('span', {children: 'Component node using props.children'})
		])
	)
};

export const HxcEscapeHatch: Story = {
	render: () => {
		const [model] = React.useState(() => ERO.reactive({profile: {name: 'Ada Lovelace'}}));
		return renderPage(
			page.flex.vertical({gapY: 'sm', paddingX: 'md', paddingY: 'md', $model: model}, [
				hxc(HxInput, {
					$field: 'profile.name',
					paddingX: 'sm',
					$attrs: {'data-testid': 'story-hx-input'},
					$tooltip: 'HX input through hxc'
				}),
				hxc(HxBox, {
					$field: 'profile',
					border: true,
					borderRadius: 'md',
					paddingX: 'sm',
					$attrs: {'data-testid': 'story-hx-box'}
				}, [
					label('Model passed to child page nodes'),
					input({$field: 'name'})
				])
			])
		);
	}
};
