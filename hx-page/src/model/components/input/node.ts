import {HxPageRuntime} from '../../../runtime';
import {inputFormat} from '../format-input';
import {renderInput} from './render';
import type {InputConstructors, InputFactory, InputNode, InputOptions} from './types';
import {validateInput} from './validate';

const createInput = (type?: 'text' | 'password'): InputFactory => {
	return (options: InputOptions): InputNode => {
		return HxPageRuntime.buildContentNode<InputNode>('$hx-input', options, type == null ? (void 0) : {type});
	};
};

/** Create a text input; $model and $field bind the value to the reactive model. */
export const input: InputConstructors = Object.assign(createInput(), {
	/** Create a text input. */
	text: createInput('text'),
	/** Create a password input; same options as input. */
	pwd: createInput('password'),
	...inputFormat
});

HxPageRuntime.register('$hx-input', renderInput, validateInput);
