import {ERO} from '@hxbl/data';
import type {Meta, StoryObj} from '@storybook/react-vite';
import {button, flex, input, label, page, renderPage} from '../src';

const meta: Meta = {
	title: 'Page/Reactive',
	parameters: {
		layout: 'padded'
	}
};

export default meta;

type Story = StoryObj<typeof meta>;

const reactiveModel = ERO.reactive({
	name: 'Ada',
	email: 'ada@example.com',
	locked: false,
	submitted: false,
	showDetails: true,
	clicks: 0,
	changes: 0
});

const pathProfileModel = ERO.reactive({title: 'Engineer'});
const pathUserModel = ERO.reactive({name: 'Ada Lovelace', profile: pathProfileModel});
const pathModel = ERO.reactive({user: pathUserModel});

const toggleBoolean = (field: 'locked' | 'submitted' | 'showDetails') =>
	(_event: unknown, model: unknown) => {
		const target = model as Record<string, boolean> | undefined;
		if (target != null) {
			target[field] = !target[field];
		}
	};

const bumpClicks = (_event: unknown, model: unknown) => {
	const target = model as {clicks?: number} | undefined;
	if (target != null) {
		target.clicks = (target.clicks ?? 0) + 1;
	}
};

const trackChanges = (_event: unknown, model: unknown): Array<'repaint'> => {
	const target = model as {changes?: number} | undefined;
	if (target != null) {
		target.changes = (target.changes ?? 0) + 1;
	}
	return ['repaint'];
};

export const ReactiveStatePlayground: Story = {
	render: () => renderPage(
		page.flex.vertical({
			gapY: 'md',
			paddingX: 'md',
			paddingY: 'md',
			$model: reactiveModel,
			$attrs: {
				'data-testid': 'reactive-playground',
				'data-locked': (model) => String((model as {locked?: boolean} | undefined)?.locked ?? false),
				'data-clicks': (model) => ((model as {clicks?: number} | undefined)?.clicks ?? 0)
			},
			$style: {minHeight: '100vh'},
			$events: {onClick: bumpClicks},
			$change: [
				{
					on: 'name',
					handle: trackChanges
				},
				{
					on: ['email'],
					handle: (_event, model) => {
						const target = model as {changes?: number} | undefined;
						if (target != null) {
							target.changes = (target.changes ?? 0) + 1;
						}
						return 'repaint';
					}
				}
			]
		}, [
			label('Reactive $visible / $disabled / $readonly / $change / $check'),
			flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
				button('Toggle locked', {
					$events: {onClick: toggleBoolean('locked')}
				}),
				button('Toggle submitted', {
					$events: {onClick: toggleBoolean('submitted')}
				}),
				button('Toggle details', {
					$events: {onClick: toggleBoolean('showDetails')}
				}),
				label('locked:'),
				label({$field: 'locked'}),
				label('submitted:'),
				label({$field: 'submitted'}),
				label('clicks:'),
				label({$field: 'clicks'}),
				label('changes:'),
				label({$field: 'changes'})
			]),
			flex.horizontal({gapX: 'md', wrap: true, alignItems: 'start'}, [
				input({
					$field: 'name',
					placeholder: 'Name (readonly when locked, disabled when submitted)',
					emitChangeDelay: 0,
					$readonly: {
						on: 'locked',
						handle: (_event, model) => Boolean((model as {locked?: boolean}).locked),
						default: false
					},
					$disabled: {
						on: 'submitted',
						handle: (_event, model) => Boolean((model as {submitted?: boolean}).submitted),
						default: false
					},
					$change: {
						on: 'name',
						handle: () => 'repaint'
					}
				}),
				input({
					$field: 'email',
					placeholder: 'Email with $check rule',
					emitChangeDelay: 0,
					alwaysKeepMessageDOM: true,
					$visible: {
						on: 'showDetails',
						handle: (_event, model) => Boolean((model as {showDetails?: boolean}).showDetails),
						default: true
					},
					$check: {
						on: 'email',
						handle: (_event, model) => {
							const email = (model as {email?: string}).email;
							if (!email) {
								return 'Email is required';
							}
							return email.includes('@') ? (void 0) : 'Email must contain @';
						}
					}
				}),
				button('Visible with monitor', {
					color: 'primary',
					$visible: {
						on: 'showDetails',
						handle: (_event, model) => Boolean((model as {showDetails?: boolean}).showDetails),
						default: true
					}
				}),
				button('Disabled with monitor', {
					color: 'danger',
					$disabled: {
						on: 'locked',
						handle: (_event, model) => Boolean((model as {locked?: boolean}).locked),
						default: false
					}
				})
			])
		])
	)
};

export const ModelPathsAndBindings: Story = {
	render: () => renderPage(
		page.flex.vertical({
			gapY: 'sm',
			paddingX: 'md',
			paddingY: 'md',
			$model: pathModel,
			$change: {
				on: ['user.name', 'user.profile.title'],
				handle: () => 'repaint'
			}
		}, [
			label('Model path bindings: root model, inherited models via container $field, and absolute paths'),
			flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
				label({$field: 'user.name'}),
				label({$field: 'user.profile.title'}),
				label({$field: '/user.profile.title'})
			]),
			flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center', $field: 'user'}, [
				label({$field: 'name'}),
				label({$field: './name'}),
				flex.horizontal({gapX: 'sm', alignItems: 'center', $field: 'profile'}, [
					label({$field: 'title'}),
					label({$field: '../name'})
				])
			]),
			flex.horizontal({gapX: 'md', wrap: true, alignItems: 'center'}, [
				input({$field: 'user.name', placeholder: 'Dot path'}),
				input({$field: '/user.profile.title', placeholder: 'Absolute path'})
			]),
			flex.horizontal({gapX: 'md', wrap: true, alignItems: 'center', $field: 'user'}, [
				input({$field: './name', placeholder: 'Dot-relative path'}),
				flex.horizontal({gapX: 'md', alignItems: 'center', $field: 'profile'}, [
					input({$field: '../name', placeholder: 'Parent-relative path'})
				])
			]),
			label('Model-bound button text uses $field on the inherited model:'),
			button('Fallback text', {
				$field: 'user.profile.title',
				valueUseI18N: true
			})
		])
	)
};
