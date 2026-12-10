import {ERO} from '@hxbl/data';
import {HxWithCheckInput} from '@hxbl/components';

const model = ERO.reactive({email: 'user@example.com'});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckInput
			$model={model}
			$field="email"
			placeholder="you@example.com"
			$check={{handle: (_event, m) => (m as {email?: string}).email?.includes('@') ? void 0 : 'Email must contain @'}}
		/>
	</div>
);
