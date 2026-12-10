import {ERO} from '@hxbl/data';
import {HxTextarea} from '@hxbl/components';

const model = ERO.reactive({notes: ''});

export default () => (
	<div style={{width: 300}}>
		<HxTextarea $model={model} $field="notes" autoRows={10} charLimit={500} placeholder="Type more…"/>
	</div>
);
