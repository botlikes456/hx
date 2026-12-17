import {composeFields} from '../../builder/std';
import {registerNodeSpec} from '../../registry';
import type {NodeSpec} from '../../types';
import {FIELDS} from './fields';

export const toastSpec: NodeSpec = {
	type: '$hx-toast',
	description: 'Toast notification overlay template: base HxToast or pre-built info/success/question/warn/error toast variants.',
	fields: composeFields(FIELDS),
	element: FIELDS.base,
	authoring: {
		factories: ['toast', 'toast.<handle>', 'toast.info', 'toast.success', 'toast.question', 'toast.warn', 'toast.error', 'toast.<preset>.<handle>'],
		call: 'toast({id, type, message, ...options}), toast.<handle>({type, message, ...options}), toast.<preset>({id, message, ...options}), or toast.<preset>.<handle>({message, ...options}) — direct calls require id; named base and preset handle methods fix id to the method name.',
		notes: 'Base toast accepts type, leadingFooter and tailingFooter; toast.<handle>(...) creates a base toast whose id is the method name. Preset factories set variant and render HxInfoToast/HxSuccessToast/HxQuestionToast/HxWarnToast/HxErrorToast with a Dismiss button; info/success/question/warn auto-dismiss by default, error does not; direct preset calls require an explicit id, while preset handle methods such as toast.info.infoToast(...) (or an alias like const infoToast = toast.info; infoToast.customHandle(...)) use the method name as id. Trigger from an event handler with context.overlay.show(id, model). Hide from outside with context.overlay.hide(instanceHandle, callback?) using the native instance handle passed to the show callback. Does not support common layout props. message is rendered through HxLabel; pass plain strings or ~i18n keys, not label(...) nodes. Layout: default width md maps to 30vw (toast width tokens xs..xl = 20/25/30/35/40vw); corner edge gap 24px; inner padding 20px with content gap 8px and margin-bottom 16px; auto dismiss defaults 5000ms (number min 2000ms, false manual); no tab trap or focus restore.',
		examples: [
			'toast({id: \'note\', type: \'info\', message: \'Saved\'})',
			'toast.draftSaved({type: \'success\', message: \'Draft saved\'}); button(\'Save\', {$events: {onClick: (_e, m, ctx) => ctx.overlay.show(\'draftSaved\', m)}})',
			'toast.success.savedToast({position: \'bottom-right\', message: \'Profile saved\', dismissDelay: 3000}); button(\'Save\', {$events: {onClick: (_e, m, ctx) => ctx.overlay.show(\'savedToast\', m)}})',
			'toast.error.failedToast({message: \'Upload failed\', dismissDelay: false, onDismissed: () => retry(), $attrs: {\'data-testid\': \'error-toast\'}})'
		]
	}
};

registerNodeSpec(toastSpec);
