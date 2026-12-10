import {ERO} from '@hxbl/data';
import {HxInput} from '@hxbl/components';

const model = ERO.reactive({username: '', password: ''});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 10, width: 240}}>
		<HxInput $model={model} $field="username" placeholder="Enter username"/>
		<HxInput $model={model} $field="password" type="password" placeholder="Password"/>
	</div>
);
