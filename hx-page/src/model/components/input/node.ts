import {HxPageRuntime} from '../../../runtime';
import {renderInput} from './render';
import type {InputConstructors, InputFactory, InputNode, InputOptions} from './types';
import {validateInput} from './validate';

const createInput = (type?: 'text' | 'password'): InputFactory => {
	return (options: InputOptions): InputNode => {
		const {$box, attrs, style, events, ...props} = options;
		return {
			$nodeType: '$hx-input',
			...(type == null ? {} : {type}),
			...props,
			...($box == null ? {} : {$box}),
			...(attrs ? {attrs} : {}),
			...(style ? {style} : {}),
			...(events ? {events} : {})
		};
	};
};

/** Create a text input; $model and $field bind the value to the reactive model. */
export const input: InputConstructors = Object.assign(createInput(), {
	/** Create a password input; same options as input. */
	pwd: createInput('password')
});

HxPageRuntime.register('$hx-input', renderInput, validateInput);
