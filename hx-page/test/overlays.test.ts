import {cleanup, fireEvent, render, screen, waitFor} from '@testing-library/react';
import {ERO} from '@hxbl/data';
import {findClosestHxOverlayInstance, type HxOverlayInstanceHandle} from '@hxbl/components';
import {afterEach, describe, expect, it, vi} from 'vitest';
import {
	alert,
	button,
	dialog,
	drawer,
	input,
	label,
	overlay,
	page,
	renderRoot,
	toast,
	validatePage
} from '../src';

afterEach(() => {
	cleanup();
	document.querySelectorAll('[data-hx-portal-root]').forEach((el) => el.remove());
});

const openButton = (id: string, text = 'Open') => button(text, {
	$events: {
		onClick: (_event, model, context) => {
			context.overlay.show(id, model ?? ERO.reactive({}));
		}
	}
});

const findOverlayContent = () => document.querySelector('[data-hx-overlay]') as HTMLElement | null;

describe('overlay node', () => {
	it('shows the registered template with model, layout and DOM groups, and hides on backdrop/escape', async () => {
		const model = ERO.reactive({user: {name: 'Ada'}});
		let clicked = 0;
		const {container} = render(renderRoot(page.flex.vertical({$model: model}, [
			button('Open', {$events: {onClick: (_e, _m, context) => context.overlay.show('base-overlay', model)}}),
			overlay({
				id: 'base-overlay',
				role: 'dialog',
				width: 'md',
				maxHeight: 'lg',
				autoGrabFocus: true,
				hideOnClickBackdrop: true,
				hideOnEscape: true,
				tabTrap: true,
				zIndex: 1234,
				$attrs: {'data-testid': 'overlay-content', className: 'content'},
				$style: {minHeight: '20px'},
				$events: {onClick: () => { clicked += 1; }},
				$tooltip: 'Overlay tip'
			}, [label('Overlay body'), input({$field: 'user.name'})])
		])));
		fireEvent.click(screen.getByText('Open'));
		await waitFor(() => expect(findOverlayContent()).not.toBeNull());
		const content = screen.getByTestId('overlay-content');
		expect(content.hasAttribute('data-hx-overlay')).toBe(true);
		expect(content.getAttribute('role')).toBe('dialog');
		expect(content.classList.contains('content')).toBe(true);
		expect((content as HTMLElement).style.minHeight).toBe('20px');
		expect(content.getAttribute('data-hx-tooltip-podium')).toBe('');
		expect(screen.getByText('Overlay body')).toBeTruthy();
		expect((content.querySelector('input') as HTMLInputElement).value).toBe('Ada');
		expect(content.getAttribute('tabindex')).toBe('-1');
		const portalRoot = document.querySelector('[data-hx-portal-root]') as HTMLElement;
		expect(portalRoot.style.zIndex).toBe('1234');
		content.click();
		expect(clicked).toBe(1);
		// Escape hides the overlay
		fireEvent.keyDown(content, {key: 'Escape'});
		await waitFor(() => expect(findOverlayContent()).toBeNull());
		// reopen and hide by clicking the backdrop
		fireEvent.click(screen.getByText('Open'));
		await waitFor(() => expect(findOverlayContent()).not.toBeNull());
		fireEvent.click(document.querySelector('[data-hx-overlay-backdrop]') as HTMLElement);
		await waitFor(() => expect(findOverlayContent()).toBeNull());
		void container;
	});

	it('supports every role and rejects invalid ids/roles', async () => {
		const roles = [
			'alert', 'dialog', 'drawer-top', 'drawer-left', 'drawer-right', 'drawer-bottom',
			'toast-tl', 'toast-tr', 'toast-br', 'toast-bl'
		] as const;
		for (const role of roles) {
			const id = `role-${role}`;
			render(renderRoot(page.flex.vertical([
				button('Show', {$events: {onClick: (_e, _m, context) => context.overlay.show(id, ERO.reactive({}))}}),
				overlay({id, role}, [label(role)])
			])));
			fireEvent.click(screen.getByText('Show'));
			await waitFor(() => expect(findOverlayContent()?.getAttribute('role')).toBe(role));
			cleanup();
			document.querySelectorAll('[data-hx-portal-root]').forEach((el) => el.remove());
		}
		const missing = validatePage({$nodeType: '$hx-overlay', role: 'bad'}).result();
		expect(missing.valid).toBe(false);
		expect(missing.errors.map((error) => error.message)).toEqual([
			'Property[id] is required.',
			'Property[role] must be one of alert, dialog, drawer-top, drawer-left, drawer-right, drawer-bottom, toast-tl, toast-tr, toast-br, toast-bl.'
		]);
		const missingRole = validatePage({$nodeType: '$hx-overlay', id: 'no-role'}).result();
		expect(missingRole.valid).toBe(false);
		expect(missingRole.errors.map((error) => error.message)).toEqual(['Property[role] is required.']);
	});

	it('rejects duplicate overlay template ids across the page tree', () => {
		const result = validatePage(page.flex.vertical([
			dialog.edit({width: 'md'}),
			overlay.edit({role: 'dialog'}, [label('Duplicate')])
		])).result();
		expect(result.valid).toBe(false);
		expect(result.errors.some((error) => error.message.includes('Property[id] must be unique') && error.message.includes('"edit"'))).toBe(true);
	});

	it('ignores model data when checking duplicate overlay ids', () => {
		const result = validatePage({
			$nodeType: '$hx-flex',
			direction: 'dir-y',
			$model: {cached: {$nodeType: '$hx-dialog', id: 'edit'}},
			$children: [{$nodeType: '$hx-dialog', id: 'edit', width: 'md'}]
		}).result();
		expect(result.valid).toBe(true);
	});
});

describe('dialog and drawer nodes', () => {
	it('shows dialog content and closes through a native overlay instance handler', async () => {
		const model = ERO.reactive({name: 'Ada'});
		render(renderRoot(page.flex.vertical({$model: model}, [
			openButton('edit-dialog'),
			dialog({
				id: 'edit-dialog',
				width: 'lg',
				maxHeight: 'md',
				autoGrabFocus: false,
				hideOnClickBackdrop: true,
				hideOnEscape: true,
				tabTrap: false,
				$attrs: {'data-testid': 'dialog-content'}
			}, [
				label('Edit'),
				input({$field: 'name'}),
				button('Close', {
					$events: {
						onClick: (_event, _m, context) => {
							findClosestHxOverlayInstance(context)?.hide(() => (void 0));
						}
					}
				})
			])
		])));
		fireEvent.click(screen.getByText('Open'));
		await waitFor(() => expect(findOverlayContent()).not.toBeNull());
		const content = screen.getByTestId('dialog-content');
		expect(content.getAttribute('role')).toBe('dialog');
		expect(content.hasAttribute('data-hx-dialog')).toBe(true);
		expect(content.querySelector('input') as HTMLInputElement).toBeTruthy();
		expect((content.querySelector('input') as HTMLInputElement).value).toBe('Ada');
		expect(content.hasAttribute('tabindex')).toBe(false);
		fireEvent.click(screen.getByText('Close'));
		await waitFor(() => expect(findOverlayContent()).toBeNull());
	});

	it('supports drawer positions and content', async () => {
		for (const position of ['top', 'right', 'bottom', 'left'] as const) {
			const id = `drawer-${position}`;
			render(renderRoot(page.flex.vertical([
				openButton(id),
				drawer({id, position, width: 'md', hideOnEscape: true}, [label(`Drawer ${position}`)])
			])));
			fireEvent.click(screen.getByText('Open'));
			await waitFor(() => expect(findOverlayContent()?.getAttribute('role')).toBe(`drawer-${position}`));
			expect(screen.getByText(`Drawer ${position}`)).toBeTruthy();
			cleanup();
			document.querySelectorAll('[data-hx-portal-root]').forEach((el) => el.remove());
		}
	});
});

describe('alert node', () => {
	it('renders the base alert with kind, message, footers and custom icon', async () => {
		const action = vi.fn();
		render(renderRoot(page.flex.vertical([
			openButton('base-alert'),
			alert({
				id: 'base-alert',
				width: 'md',
				autoGrabFocus: true,
				zIndex: 1200,
				tabTrap: true,
				kind: 'warn',
				message: label('Careful now'),
				leadingFooter: button('Later', {$events: {onClick: action}}),
				tailingFooter: button('Continue', {color: 'primary'})
			})
		])));
		fireEvent.click(screen.getByText('Open'));
		await waitFor(() => expect(findOverlayContent()).not.toBeNull());
		const content = findOverlayContent() as HTMLElement;
		expect(content.hasAttribute('data-hx-alert')).toBe(true);
		expect(content.getAttribute('data-hx-width')).toBe('md');
		expect(content.textContent).toContain('Careful now');
		expect(content.querySelector('[data-hx-alert-content-icon] svg')?.getAttribute('data-hx-svg-icon-name')).toBe('exclamation');
		expect(content.querySelector('[data-hx-alert-buttons]')?.textContent).toContain('Later');
		fireEvent.click(screen.getByText('Later'));
		expect(action).toHaveBeenCalledTimes(1);
	});

	it('runs preset ok alert confirm callbacks and closes', async () => {
		const confirm = vi.fn();
		render(renderRoot(page.flex.vertical([
			openButton('ok-alert'),
			alert.success({id: 'ok-alert', message: label('Saved'), confirm})
		])));
		fireEvent.click(screen.getByText('Open'));
		await waitFor(() => expect(findOverlayContent()).not.toBeNull());
		expect(document.querySelector('[data-hx-alert-content-icon] svg')?.getAttribute('data-hx-svg-icon-name')).toBe('success');
		const buttons = [...document.querySelectorAll('[data-hx-alert-buttons] button')] as HTMLElement[];
		expect(buttons).toHaveLength(1);
		fireEvent.click(buttons[0]);
		expect(confirm).toHaveBeenCalledTimes(1);
		await waitFor(() => expect(findOverlayContent()).toBeNull());
	});

	it('renders question alerts with yes/no callbacks and validates required yes', async () => {
		const yes = vi.fn();
		const no = vi.fn();
		const {container} = render(renderRoot(page.flex.vertical([
			openButton('question-alert'),
			alert.question({id: 'question-alert', message: 'Delete?', yes, no})
		])));
		fireEvent.click(screen.getByText('Open'));
		await waitFor(() => expect(findOverlayContent()).not.toBeNull());
		const buttons = [...document.querySelectorAll('[data-hx-alert-buttons] button')] as HTMLElement[];
		expect(buttons).toHaveLength(2);
		fireEvent.click(buttons[0]);
		expect(no).toHaveBeenCalledTimes(1);
		await waitFor(() => expect(findOverlayContent()).toBeNull());
		fireEvent.click(screen.getByText('Open'));
		await waitFor(() => expect(findOverlayContent()).not.toBeNull());
		const again = [...document.querySelectorAll('[data-hx-alert-buttons] button')] as HTMLElement[];
		fireEvent.click(again[1]);
		expect(yes).toHaveBeenCalledTimes(1);
		const invalid = validatePage({$nodeType: '$hx-alert', id: 'q', message: 'x', variant: 'question'}).result();
		expect(invalid.valid).toBe(false);
		expect(invalid.errors.map((error) => error.message)).toContain('Property[yes] must be a function.');
		void container;
	});
});

	it('renders every alert preset with the matching icon and fires confirm', async () => {
		const presets = [
			{name: 'info', factory: alert.info, icon: 'info'},
			{name: 'success', factory: alert.success, icon: 'success'},
			{name: 'warn', factory: alert.warn, icon: 'exclamation'},
			{name: 'error', factory: alert.error, icon: 'error'}
		] as const;
		for (const preset of presets) {
			const id = `preset-${preset.name}`;
			const confirm = vi.fn();
			render(renderRoot(page.flex.vertical([
				openButton(id),
				preset.factory({id, message: `${preset.name} message`, confirm})
			])));
			fireEvent.click(screen.getByText('Open'));
			await waitFor(() => expect(findOverlayContent()).not.toBeNull());
			expect(document.querySelector('[data-hx-alert-content-icon] svg')?.getAttribute('data-hx-svg-icon-name')).toBe(preset.icon);
			const button = document.querySelector('[data-hx-alert-buttons] button') as HTMLElement;
			fireEvent.click(button);
			expect(confirm).toHaveBeenCalledTimes(1);
			await waitFor(() => expect(findOverlayContent()).toBeNull());
			cleanup();
			document.querySelectorAll('[data-hx-portal-root]').forEach((el) => el.remove());
		}
	});

describe('toast node', () => {
	it('renders the base toast with type, message, footers, position and delay', async () => {
		const action = vi.fn();
		render(renderRoot(page.flex.vertical([
			openButton('base-toast'),
			toast({
				id: 'base-toast',
				position: 'bottom-left',
				zIndex: 1300,
				type: 'info',
				message: label('Heads up'),
				leadingFooter: button('Undo', {$events: {onClick: action}}),
				tailingFooter: button('Close'),
				dismissDelay: false,
				$attrs: {'data-testid': 'toast-content'}
			})
		])));
		fireEvent.click(screen.getByText('Open'));
		await waitFor(() => expect(screen.getByTestId('toast-content')).toBeTruthy());
		const content = screen.getByTestId('toast-content');
		expect(content.hasAttribute('data-hx-toast')).toBe(true);
		expect(content.getAttribute('role')).toBe('toast-bl');
		expect(content.textContent).toContain('Heads up');
		expect(content.querySelector('[data-hx-toast-content-icon] svg')?.getAttribute('data-hx-svg-icon-name')).toBe('info');
		expect(content.querySelector('[data-hx-toast-dismiss-bar]')).toBeNull();
		fireEvent.click(screen.getByText('Undo'));
		expect(action).toHaveBeenCalledTimes(1);
	});

	it('renders preset toasts, auto-dismiss bars and dismiss callbacks', async () => {
		const onDismissed = vi.fn();
		render(renderRoot(page.flex.vertical([
			openButton('success-toast'),
			toast.success({
				id: 'success-toast',
				position: 'top-left',
				message: label('Done'),
				dismissDelay: 2000,
				onDismissed
			})
		])));
		fireEvent.click(screen.getByText('Open'));
		await waitFor(() => expect(findOverlayContent()).not.toBeNull());
		const content = findOverlayContent() as HTMLElement;
		expect(content.hasAttribute('data-hx-toast')).toBe(true);
		expect(content.getAttribute('role')).toBe('toast-tl');
		expect(content.querySelector('[data-hx-toast-content-icon] svg')?.getAttribute('data-hx-svg-icon-name')).toBe('success');
		expect(content.querySelector('[data-hx-toast-dismiss-bar]')).not.toBeNull();
		const dismiss = [...content.querySelectorAll('button')].find((el) => el.textContent?.includes('HxCommon.DismissButton')) as HTMLElement;
		expect(dismiss).toBeTruthy();
		fireEvent.click(dismiss);
		await waitFor(() => expect(onDismissed).toHaveBeenCalledTimes(1));
		await waitFor(() => expect(findOverlayContent()).toBeNull());
	});

	it('supports error preset, custom icon and rejects invalid delay/type', async () => {
		render(renderRoot(page.flex.vertical([
			openButton('error-toast'),
			toast.error({id: 'error-toast', message: 'Failed', position: 'bottom-right'})
		])));
		fireEvent.click(screen.getByText('Open'));
		await waitFor(() => expect(findOverlayContent()).not.toBeNull());
		const content = findOverlayContent() as HTMLElement;
		expect(content.getAttribute('role')).toBe('toast-br');
		expect(content.querySelector('[data-hx-toast-content-icon] svg')?.getAttribute('data-hx-svg-icon-name')).toBe('error');
		expect(content.querySelector('[data-hx-toast-dismiss-bar]')).toBeNull();
		const invalid = validatePage({$nodeType: '$hx-toast', id: 't', message: 'x', dismissDelay: 'later'}).result();
		expect(invalid.valid).toBe(false);
		expect(invalid.errors.map((error) => error.message)).toEqual([
			'Property[type] must be a non-empty string, a page node or a React element.',
			'Property[dismissDelay] must be a boolean or a finite number.'
		]);
		const nanDelay = validatePage({$nodeType: '$hx-toast', id: 't2', message: 'x', type: 'info', dismissDelay: Number.NaN}).result();
		expect(nanDelay.valid).toBe(false);
		expect(nanDelay.errors.map((error) => error.message)).toContain('Property[dismissDelay] must be a boolean or a finite number.');
		const infiniteDelay = validatePage({$nodeType: '$hx-toast', id: 't3', message: 'x', type: 'info', dismissDelay: Number.POSITIVE_INFINITY}).result();
		expect(infiniteDelay.valid).toBe(false);
	});
	it('renders the question toast preset with icon, Dismiss button and dismissal callback', async () => {
		const onDismissed = vi.fn();
		render(renderRoot(page.flex.vertical([
			openButton('questionToast'),
			toast.question.questionToast({message: label('Continue?'), onDismissed})
		])));
		fireEvent.click(screen.getByText('Open'));
		await waitFor(() => expect(findOverlayContent()).not.toBeNull());
		const content = findOverlayContent() as HTMLElement;
		expect(content.querySelector('[data-hx-toast-content-icon] svg')?.getAttribute('data-hx-svg-icon-name')).toBe('question');
		expect(content.querySelector('[data-hx-toast-dismiss-bar]')).not.toBeNull();
		const dismiss = [...content.querySelectorAll('button')].find((el) => el.textContent?.includes('HxCommon.DismissButton')) as HTMLElement;
		expect(dismiss).toBeTruthy();
		fireEvent.click(dismiss);
		await waitFor(() => expect(onDismissed).toHaveBeenCalledTimes(1));
		await waitFor(() => expect(findOverlayContent()).toBeNull());
	});

	it('renders info and warn toast presets with icons and positions', async () => {
		const presets = [
			{name: 'info', factory: toast.info, icon: 'info', position: 'top-left' as const},
			{name: 'warn', factory: toast.warn, icon: 'exclamation', position: 'bottom-left' as const}
		] as const;
		for (const preset of presets) {
			const id = `toast-${preset.name}`;
			render(renderRoot(page.flex.vertical([
				openButton(id),
				preset.factory({id, message: `${preset.name} toast`, position: preset.position})
			])));
			fireEvent.click(screen.getByText('Open'));
			await waitFor(() => expect(findOverlayContent()).not.toBeNull());
			expect(findOverlayContent()?.querySelector('[data-hx-toast-content-icon] svg')?.getAttribute('data-hx-svg-icon-name')).toBe(preset.icon);
			expect(findOverlayContent()?.getAttribute('role')).toBe(preset.position === 'top-left' ? 'toast-tl' : 'toast-bl');
			cleanup();
			document.querySelectorAll('[data-hx-portal-root]').forEach((el) => el.remove());
		}
	});

});


describe('overlay preset validation', () => {
	it('rejects invalid kind and type strings on base alert and toast nodes', () => {
		const alertResult = validatePage({
			$nodeType: '$hx-alert',
			id: 'bad-kind-alert',
			kind: 'bogus',
			message: 'Alert'
		}).result();
		expect(alertResult.valid).toBe(false);
		expect(alertResult.errors.map((error) => error.message)).toEqual([
			'Property[kind] must be one of info, success, question, warn, error, a page node or a React element.'
		]);
		const toastResult = validatePage({
			$nodeType: '$hx-toast',
			id: 'bad-type-toast',
			type: 'bogus',
			message: 'Toast'
		}).result();
		expect(toastResult.valid).toBe(false);
		expect(toastResult.errors.map((error) => error.message)).toEqual([
			'Property[type] must be one of info, success, question, warn, error, a page node or a React element.'
		]);
	});

	it('rejects base-only fields on alert and toast presets', () => {
		const alertResult = validatePage({
			$nodeType: '$hx-alert',
			id: 'preset-alert',
			variant: 'info',
			message: 'Info',
			kind: 'warn',
			leadingFooter: 'Leading'
		}).result();
		expect(alertResult.valid).toBe(false);
		expect(alertResult.errors.map((error) => error.message)).toEqual([
			'Property[kind] is not allowed for preset alert variants.',
			'Property[leadingFooter] is not allowed for preset alert variants.'
		]);
		const toastResult = validatePage({
			$nodeType: '$hx-toast',
			id: 'preset-toast',
			variant: 'success',
			message: 'Saved',
			type: 'error',
			tailingFooter: 'Tailing'
		}).result();
		expect(toastResult.valid).toBe(false);
		expect(toastResult.errors.map((error) => error.message)).toEqual([
			'Property[type] is not allowed for preset toast variants.',
			'Property[tailingFooter] is not allowed for preset toast variants.'
		]);
	});
});

describe('overlay named handle factories', () => {
	it('fixes the node id to the factory method name for all overlay types', () => {
		const nodes = [
			overlay.detailOverlay({role: 'dialog'}),
			dialog.edit({width: 'md'}, [label('Edit')]),
			drawer.filters({position: 'bottom'}),
			alert.deleteConfirm({kind: 'info', message: 'Alert message'}),
			toast.saved({type: 'success', message: 'Toast message'}),
			alert.question({id: 'named-question', message: 'Question', yes: () => (void 0)}),
			toast.success({id: 'named-toast', message: 'Preset toast'})
		];
		expect(dialog.edit().id).toBe('edit');
		expect(drawer.options().id).toBe('options');
		const expectedIds = ['detailOverlay', 'edit', 'filters', 'deleteConfirm', 'saved', 'named-question', 'named-toast'];
		nodes.forEach((node, index) => {
			expect(node.id).toBe(expectedIds[index]);
			expect('handle' in node).toBe(false);
			const result = validatePage(node).result();
			expect(result.valid, JSON.stringify(result.errors)).toBe(true);
		});
	});

	it('supports nested preset handle factories with the method name as id', () => {
		const alertNodes = [
			alert.info.infoAlert({message: 'Info'}),
			alert.success.successAlert({message: 'Success'}),
			alert.warn.warnAlert({message: 'Warn'}),
			alert.error.errorAlert({message: 'Error'}),
			alert.question.questionAlert({message: 'Question', yes: () => (void 0)}),
			alert.question.deleteConfirm({message: 'Delete?', yes: () => (void 0)})
		];
		expect(alertNodes.map((node) => node.id)).toEqual([
			'infoAlert', 'successAlert', 'warnAlert', 'errorAlert', 'questionAlert', 'deleteConfirm'
		]);
		const toastNodes = [
			toast.info.infoToast({message: 'Info'}),
			toast.success.successToast({message: 'Success'}),
			toast.question.questionToast({message: 'Question'}),
			toast.warn.warnToast({message: 'Warn'}),
			toast.error.errorToast({message: 'Error'})
		];
		expect(toastNodes.map((node) => node.id)).toEqual([
			'infoToast', 'successToast', 'questionToast', 'warnToast', 'errorToast'
		]);
		expect(toast.question.questionToast({message: 'Question'}).variant).toBe('question');
		const infoToast = toast.info;
		expect(infoToast.aliasedToast({message: 'Alias'}).id).toBe('aliasedToast');
		for (const node of [...alertNodes, ...toastNodes]) {
			const result = validatePage(node).result();
			expect(result.valid, JSON.stringify(result.errors)).toBe(true);
		}
	});

	it('requires explicit ids on direct alert and toast preset calls', () => {
		expect(alert.info({id: 'infoAlert', message: 'Info'}).id).toBe('infoAlert');
		expect(alert.success({id: 'successAlert', message: 'Success'}).id).toBe('successAlert');
		expect(alert.warn({id: 'warnAlert', message: 'Warn'}).id).toBe('warnAlert');
		expect(alert.error({id: 'errorAlert', message: 'Error'}).id).toBe('errorAlert');
		expect(alert.question({id: 'questionAlert', message: 'Question', yes: () => (void 0)}).id).toBe('questionAlert');
		expect(toast.info({id: 'infoToast', message: 'Info'}).id).toBe('infoToast');
		expect(toast.success({id: 'successToast', message: 'Success'}).id).toBe('successToast');
		expect(toast.warn({id: 'warnToast', message: 'Warn'}).id).toBe('warnToast');
		expect(toast.error({id: 'errorToast', message: 'Error'}).id).toBe('errorToast');
		const missingAlert = validatePage(alert.info({message: 'Info'} as never)).result();
		expect(missingAlert.valid).toBe(false);
		expect(missingAlert.errors.map((error) => error.message)).toContain('Property[id] is required.');
		const missingToast = validatePage(toast.success({message: 'Success'} as never)).result();
		expect(missingToast.valid).toBe(false);
		expect(missingToast.errors.map((error) => error.message)).toContain('Property[id] is required.');
	});

	it('shows and hides overlays through direct context.overlay calls and native instance hiding', async () => {
		const model = ERO.reactive({name: 'Ada'});
		let instanceHandle: HxOverlayInstanceHandle | undefined;
		let hideAccepted: boolean | undefined;
		render(renderRoot(page.flex.vertical({$model: model}, [
			button('Open', {
				$events: {
					onClick: (_event, boundModel, context) => {
						context.overlay.show('edit', boundModel ?? model, (instance) => {
							instanceHandle = instance;
						});
					}
				}
			}),
			button('Hide external', {
				$events: {
					onClick: (_event, _boundModel, context) => {
						if (instanceHandle != null) {
							context.overlay.hide(instanceHandle, (accepted) => {
								hideAccepted = accepted;
							});
						}
					}
				}
			}),
			dialog.edit({width: 'md', hideOnEscape: true}, [
				label('Handle dialog'),
				input({$field: 'name'}),
				button('Close inside', {
					$events: {
						onClick: (_event, _model, context) => {
							findClosestHxOverlayInstance(context)?.hide(() => (void 0));
						}
					}
				})
			])
		])));
		fireEvent.click(screen.getByText('Open'));
		await waitFor(() => expect(findOverlayContent()).not.toBeNull());
		expect(findOverlayContent()?.getAttribute('role')).toBe('dialog');
		expect((findOverlayContent()?.querySelector('input') as HTMLInputElement).value).toBe('Ada');
		expect(instanceHandle).toBeTruthy();
		fireEvent.click(screen.getByText('Close inside'));
		await waitFor(() => expect(findOverlayContent()).toBeNull());
		fireEvent.click(screen.getByText('Open'));
		await waitFor(() => expect(findOverlayContent()).not.toBeNull());
		fireEvent.click(screen.getByText('Hide external'));
		await waitFor(() => expect(findOverlayContent()).toBeNull());
		expect(hideAccepted).toBe(true);
	});
});

describe('overlay id validation with repeated node references', () => {
	it('rejects duplicate ids when the same overlay node object is referenced twice', () => {
		const shared = dialog.edit({width: 'md'});
		const result = validatePage(page.flex.vertical([shared, shared])).result();
		expect(result.valid).toBe(false);
		expect(result.errors.some((error) => error.message.includes('Property[id] must be unique') && error.message.includes('"edit"'))).toBe(true);
	});
});
