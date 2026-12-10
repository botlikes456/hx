import {ERO} from '@hxbl/data';
import {HxTabs} from '@hxbl/components';

const model = ERO.reactive({canBill: false});

export default () => (
	<HxTabs
		$model={model}
		content={[
			{mark: 'general', header: 'General', body: <div style={{padding: 12}}>General settings.</div>, defaultActive: true},
			{
				mark: 'billing',
				header: 'Billing',
				body: <div style={{padding: 12}}>Billing requires the billing role.</div>,
				$disabled: {on: 'canBill', handle: (_event, m) => !(m as {canBill?: boolean}).canBill, default: (m) => !(m as {canBill?: boolean}).canBill}
			}
		]}
		border
		borderRadius="md"
	/>
);
