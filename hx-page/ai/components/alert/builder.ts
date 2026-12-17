import {composeFields} from '../../builder/std';
import {registerNodeSpec} from '../../registry';
import type {NodeSpec} from '../../types';
import {FIELDS} from './fields';

export const alertSpec: NodeSpec = {
	type: '$hx-alert',
	description: 'Alert overlay template: base HxAlert or pre-built info/success/warn/error/question alert variants.',
	fields: composeFields(FIELDS),
	element: FIELDS.base,
	authoring: {
		factories: ['alert', 'alert.<handle>', 'alert.info', 'alert.success', 'alert.warn', 'alert.error', 'alert.question', 'alert.<preset>.<handle>'],
		call: 'alert({id, kind, message, ...options}), alert.<handle>({kind, message, ...options}), alert.<preset>({id, message, ...callback/options}), or alert.<preset>.<handle>({message, ...callback/options}) — direct calls require id; named base and preset handle methods fix id to the method name.',
		notes: 'Base alert accepts kind, leadingFooter and tailingFooter; alert.<handle>(...) creates a base alert whose id is the method name. Preset factories set variant and render HxInfoAlert/HxSuccessAlert/HxWarnAlert/HxErrorAlert (confirm callback) or HxQuestionAlert (yes required, no optional); direct preset calls require an explicit id, while preset handle methods such as alert.question.deleteConfirm(...) or alert.info.infoAlert(...) (or an alias like const confirm = alert.question; confirm.deleteConfirm(...)) use the method name as id. Trigger from an event handler with context.overlay.show(id, model). Hide from outside with context.overlay.hide(instanceHandle, callback?) using the native instance handle passed to the show callback. Alert/backdrop/escape dismissal is disabled by the component. message is rendered through HxLabel; pass plain strings or ~i18n keys, not label(...) nodes. Layout: default width sm maps to 40vw (alert width tokens xs..xl = 30/40/50/60/70vw); inner padding 20px X/T/B; message row gap 8px and margin-bottom 16px with 22px icon; footer buttons auto justify space-between/end/start; backdrop and Escape dismissal disabled.',
		examples: [
			'alert({id: \'infoAlert\', kind: \'info\', message: \'Saved\'})',
			'alert.notice({kind: \'info\', message: \'Notice\', tailingFooter: button(\'OK\')}); button(\'Notice\', {$events: {onClick: (_e, m, ctx) => ctx.overlay.show(\'notice\', m)}})',
			'alert.question.questionAlert({message: \'Delete?\', yes: (_e, m) => remove(m)}); button(\'Delete\', {$events: {onClick: (_e, m, ctx) => ctx.overlay.show(\'questionAlert\', m)}})',
			'alert.question.deleteConfirm({message: \'Delete item?\', yes: (_e, model, ctx) => remove(model)})',
			'alert.error.errorAlert({message: \'Save failed\', confirm: () => retry(), $attrs: {\'data-testid\': \'error-alert\'}})'
		]
	}
};

registerNodeSpec(alertSpec);
