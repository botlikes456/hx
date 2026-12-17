import {ERO} from '@hxbl/data';
import {findClosestHxOverlayInstance, type HxOverlayInstanceHandle} from '@hxbl/components';
import type {Meta, StoryObj} from '@storybook/react-vite';
import React from 'react';
import {
	alert,
	box,
	button,
	callout,
	dialog,
	drawer,
	flex,
	grid,
	icon,
	input,
	label,
	overlay,
	page,
	renderPage,
	toast
} from '../src';

const meta: Meta = {
	title: 'Page/Overlays',
	parameters: {layout: 'padded'}
};

export default meta;
type Story = StoryObj<typeof meta>;

const showButton = (handle: string, text: string) => button(text, {
	$events: {
		onClick: (_event, model, context) => {
			context.overlay.show(handle, model ?? ERO.reactive({}));
		}
	}
});

const closeButton = (text = 'Close') => button(text, {
	$events: {
		onClick: (_event, _model, context) => {
			findClosestHxOverlayInstance(context)?.hide(() => (void 0));
		}
	}
});

export const OverlayTemplates: Story = {
	render: () => {
		const [model] = React.useState(() => ERO.reactive({profile: {name: 'Ada Lovelace'}}));
		return renderPage(page.flex.vertical({gapY: 'md', paddingX: 'lg', paddingY: 'md', $model: model}, [
			callout.info({message: 'Overlay nodes are templates registered by a handle string. The factory method name is the handle, for example dialog.edit(...) registers "edit"; trigger templates directly through context.overlay.show("edit", model).'}),
			box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'md'}, [
				label('Base overlay template with role, width, height and backdrop/escape close', {paddingX: 'sm', border: true, borderRadius: 'sm'}),
				flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
					showButton('baseOverlay', 'Open base overlay'),
					button('Edit profile', {
						color: 'primary',
						$events: {
							onClick: (_event, boundModel, context) => context.overlay.show('baseOverlay', boundModel ?? ERO.reactive({}))
						}
					})
				]),
				overlay.baseOverlay({
					role: 'dialog',
					width: 'md',
					maxHeight: 'lg',
					autoGrabFocus: true,
					hideOnClickBackdrop: true,
					hideOnEscape: true,
					tabTrap: true,
					zIndex: 1200
				}, [
					flex.vertical({gapY: 'sm'}, [
						label('Profile', {color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
						input({$field: 'profile.name', $label: 'Name', placeholder: 'Profile name'}),
						flex.horizontal({gapX: 'sm', justifyContent: 'end'}, [closeButton('Done')])
					])
				])
			])
		]));
	}
};

export const DialogsAndDrawers: Story = {
	render: () => {
		const [model] = React.useState(() => ERO.reactive({
			customer: {name: 'Ada Lovelace', email: 'ada@example.com'},
			note: ''
		}));
		return renderPage(page.flex.vertical({gapY: 'md', paddingX: 'lg', paddingY: 'md', $model: model}, [
			box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'md'}, [
				label('Dialog and drawer templates with editable content and close actions', {paddingX: 'sm', border: true, borderRadius: 'sm'}),
				flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
					showButton('edit', 'Edit dialog'),
					showButton('history', 'History drawer (right)'),
					showButton('filters', 'Filters drawer (bottom)')
				])
			]),
			dialog.edit({
				width: 'md',
				maxHeight: 'lg',
				autoGrabFocus: true,
				hideOnClickBackdrop: true,
				hideOnEscape: true,
				tabTrap: true,
				zIndex: 1200
			}, [
				flex.vertical({gapY: 'sm'}, [
					flex.horizontal({gapX: 'xs', alignItems: 'center'}, [icon('house'), label('Customer')]),
					grid.c12({gapX: 'md', gapY: 'sm'}, [
						input({$field: 'customer.name', gridColumnSpan: 12, $label: 'Name', $labelTooltip: {content: 'Customer full name', icon: 'info'}}),
						input({$field: 'customer.email', gridColumnSpan: 12, $label: 'Email'})
					]),
					flex.horizontal({gapX: 'sm', justifyContent: 'end'}, [
						button('Cancel', {variant: 'ghost', $events: {onClick: (_e, _m, context) => findClosestHxOverlayInstance(context)?.hide(() => (void 0))}}),
						button('Save', {color: 'primary', $events: {onClick: (_e, _m, context) => findClosestHxOverlayInstance(context)?.hide(() => (void 0))}})
					])
				])
			]),
			drawer.history({
				position: 'right',
				width: 'md',
				hideOnEscape: true,
				hideOnClickBackdrop: true,
				$model: model
			}, [
				flex.vertical({gapY: 'sm'}, [
					label('Order history', {color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
					label('Latest note:'),
					input({$field: 'note', placeholder: 'Add a note'}),
					flex.horizontal({gapX: 'sm', justifyContent: 'end'}, [closeButton('Close drawer')])
				])
			]),
			drawer.filters({
				position: 'bottom',
				width: 'lg',
				hideOnEscape: true,
				hideOnClickBackdrop: true
			}, [
				flex.horizontal({gapX: 'md', alignItems: 'center', wrap: true}, [
					label('Quick filters'),
					button('Clear'),
					button('Apply', {color: 'primary'}),
					closeButton('Close')
				])
			])
		]));
	}
};

export const ExternalHide: Story = {
	render: () => {
		const [model] = React.useState(() => ERO.reactive({profile: {name: 'Ada Lovelace'}}));
		const handleRef = React.useRef<HxOverlayInstanceHandle | undefined>((void 0));
		return renderPage(page.flex.vertical({gapY: 'md', paddingX: 'lg', paddingY: 'md', $model: model}, [
			callout.info({message: 'The show callback receives the native instance handle. Store it and call context.overlay.hide(handle, callback) from outside the overlay to close it.'}),
			box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'md'}, [
				label('Open a dialog, then close it from a page-level button using the native instance handle', {paddingX: 'sm', border: true, borderRadius: 'sm'}),
				flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
					button('Open externally closable dialog', {
						color: 'primary',
						$events: {
							onClick: (_event, boundModel, context) => {
								context.overlay.show('externalHide', boundModel ?? ERO.reactive({}), (handle) => {
									handleRef.current = handle;
								});
							}
						}
					}),
					button('Close from outside', {
						$events: {
							onClick: (_event, _boundModel, context) => {
								const handle = handleRef.current;
								if (handle != null) {
									context.overlay.hide(handle, () => (void 0));
								}
							}
						}
					})
				])
			]),
			dialog.externalHide({width: 'md', hideOnEscape: true, hideOnClickBackdrop: true}, [
				flex.vertical({gapY: 'sm'}, [
					label('External hide dialog', {color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
					input({$field: 'profile.name', $label: 'Name'}),
					flex.horizontal({gapX: 'sm', justifyContent: 'end'}, [closeButton('Close inside')])
				])
			])
		]));
	}
};

export const Alerts: Story = {
	render: () => {
		const [model] = React.useState(() => ERO.reactive({
			lastAction: 'None',
			deleteTarget: 'SO-1001'
		}));
		const record = (action: string) => (_event: unknown, boundModel: unknown) => {
			const target = boundModel as {lastAction?: string} | undefined;
			if (target != null) {
				target.lastAction = action;
			}
		};
		return renderPage(page.flex.vertical({gapY: 'md', paddingX: 'lg', paddingY: 'md', $model: model}, [
			callout.warn({message: 'Alert presets show the matching icon and color and handle dismissal natively. Use alert.<preset>.<handle>(...), for example alert.question.deleteConfirm(...), so the method name is the template id.'}),
			box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'md'}, [
				label('Base alert and preset alert variants', {paddingX: 'sm', border: true, borderRadius: 'sm'}),
				flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
					showButton('baseAlert', 'Base alert'),
					showButton('infoAlert', 'Info alert'),
					showButton('successAlert', 'Success alert'),
					showButton('warnAlert', 'Warning alert'),
					showButton('errorAlert', 'Error alert'),
					showButton('questionAlert', 'Question alert'),
					showButton('deleteConfirm', 'Delete confirmation')
				]),
				label('Last action:'),
				label({$field: 'lastAction', color: 'success', opaque: true, paddingX: 'sm', borderRadius: 'sm'})
			]),
			alert.baseAlert({
				width: 'md',
				kind: 'info',
				message: label('This is the base alert. Use leadingFooter/tailingFooter for custom actions.'),
				leadingFooter: button('Learn more', {variant: 'ghost'}),
				tailingFooter: closeButton('Dismiss')
			}),
			alert.info.infoAlert({message: label('Informational notification'), confirm: record('info confirmed')}),
			alert.success.successAlert({message: label('Profile saved successfully'), confirm: record('success confirmed')}),
			alert.warn.warnAlert({message: label('This change affects open orders'), confirm: record('warn confirmed')}),
			alert.error.errorAlert({message: label('Could not save the profile'), confirm: record('error confirmed')}),
			alert.question.questionAlert({
				message: label('Continue without saving?'),
				yes: record('continued'),
				no: record('cancelled')
			}),
			alert.question.deleteConfirm({
				width: 'sm',
				message: flex.vertical({gapY: 'xs'}, [
					label('Delete order?'),
					label({$field: 'deleteTarget', color: 'danger', opaque: true, paddingX: 'sm', borderRadius: 'sm'})
				]),
				yes: record('deleted'),
				no: record('kept')
			})
		]));
	}
};

export const Toasts: Story = {
	render: () => {
		const [model] = React.useState(() => ERO.reactive({
			lastDismissed: 'None',
			message: 'Background sync completed'
		}));
		const markDismissed = (name: string) => () => {
			model.lastDismissed = name;
		};
		return renderPage(page.flex.vertical({gapY: 'md', paddingX: 'lg', paddingY: 'md', $model: model}, [
			callout.info({message: 'Toasts are non-intrusive overlay templates with preset icons, dismiss buttons and auto-dismiss progress bars. Use toast.<preset>.<handle>(...), for example toast.info.infoToast(...), so the method name is the template id.'}),
			box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'md'}, [
				label('Toast variants, corners, delays and custom footers', {paddingX: 'sm', border: true, borderRadius: 'sm'}),
				flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
					showButton('baseToast', 'Base toast'),
					showButton('infoToast', 'Info toast'),
					showButton('successToast', 'Success toast'),
					showButton('warnToast', 'Warning toast'),
					showButton('errorToast', 'Error toast'),
					showButton('persistentToast', 'Persistent toast'),
					showButton('questionToast', 'Question toast')
				]),
				label('Last dismissed:'),
				label({$field: 'lastDismissed', color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'})
			]),
			toast.baseToast({
				position: 'top-right',
				type: 'info',
				message: label('A custom toast with leading and tailing buttons'),
				leadingFooter: button('Undo', {variant: 'ghost'}),
				tailingFooter: closeButton('Dismiss'),
				dismissDelay: false
			}),
			toast.info.infoToast({position: 'top-left', message: label({$field: 'message'}), dismissDelay: 4000, onDismissed: markDismissed('info')}),
			toast.success.successToast({position: 'top-right', message: label('Saved successfully'), dismissDelay: 3000, onDismissed: markDismissed('success')}),
			toast.warn.warnToast({position: 'bottom-left', message: label('Disk space is running low'), dismissDelay: 5000, onDismissed: markDismissed('warn')}),
			toast.error.errorToast({position: 'bottom-right', message: label('Upload failed'), dismissDelay: false, onDismissed: markDismissed('error')}),
			toast.success.persistentToast({position: 'bottom-right', message: label('Persistent notification'), dismissDelay: false, onDismissed: markDismissed('persistent')}),
			toast.question.questionToast({position: 'bottom-left', message: label('Continue with unsaved changes?'), dismissDelay: 4000, onDismissed: markDismissed('question')})
		]));
	}
};
