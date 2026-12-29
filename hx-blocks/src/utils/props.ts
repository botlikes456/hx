const EVENT_KEY = /^on[A-Z]/;

/** Convert React/HX component props into page node option groups. */
export const toPageNodeProps = (props: Record<string, unknown>): Record<string, unknown> => {
	const {$model, $field, $visible, $change, className, style, tooltip, ...rest} = props;
	const attrs: Record<string, unknown> = {};
	const events: Record<string, unknown> = {};
	const nodeProps: Record<string, unknown> = {};
	if (className != null) {
		attrs.className = className;
	}
	Object.entries(rest).forEach(([key, value]) => {
		if (value === (void 0)) {
			return;
		}
		if (EVENT_KEY.test(key)) {
			events[key] = value;
		} else {
			nodeProps[key] = value;
		}
	});
	return {
		...nodeProps,
		...($model === (void 0) ? {} : {$model}),
		...($field === (void 0) ? {} : {$field}),
		...($visible === (void 0) ? {} : {$visible}),
		...($change === (void 0) ? {} : {$change}),
		...(Object.keys(attrs).length === 0 ? {} : {$attrs: attrs}),
		...(style === (void 0) ? {} : {$style: style}),
		...(Object.keys(events).length === 0 ? {} : {$events: events}),
		...(tooltip === (void 0) ? {} : {$tooltip: tooltip})
	};
};

export const mergeRootAttrs = (attrs: unknown, marker: string): Record<string, unknown> => {
	if (Array.isArray(attrs)) {
		const result: Record<string, unknown> = {};
		attrs.forEach((name) => {
			if (typeof name === 'string' && name.trim().length > 0) {
				result[name] = '';
			}
		});
		result[marker] = '';
		return result;
	}
	return {...(attrs as Record<string, unknown> | undefined), [marker]: ''};
};
