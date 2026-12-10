import {ERO} from '@hxbl/data';
import {HxMCheckbox} from '@hxbl/components';

const options = [
	{value: 'js', label: 'JavaScript'},
	{value: 'ts', label: 'TypeScript'},
	{value: 'rs', label: 'Rust'},
	{value: 'go', label: 'Go'},
	{value: 'py', label: 'Python'},
	{value: 'java', label: 'Java'}
];
const model = ERO.reactive({skills: ['ts', 'go']});

export default () => (
	<HxMCheckbox $model={model} $field="skills" options={options} direction="dir-x" lanes={3}/>
);
