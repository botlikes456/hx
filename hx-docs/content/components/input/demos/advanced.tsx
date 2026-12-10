import {ERO} from '@hxbl/data';
import {Calendar, HxInput, HxLabel, MagnifyingGlass} from '@hxbl/components';

const model = ERO.reactive({search: '', date: '', weight: '', handle: ''});
const adornment = {paddingInline: 8, color: 'var(--hx-text-color-assistant)'};

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 10, width: 260}}>
		<HxInput $model={model} $field="search"
		         prefix={[<MagnifyingGlass key="search" style={adornment}/>]}
		         placeholder="Search"/>
		<HxInput $model={model} $field="date"
		         suffix={[<Calendar key="calendar" style={adornment}/>]}
		         placeholder="Pick a date"/>
		<HxInput $model={model} $field="weight"
		         suffix={[<HxLabel key="kg" text="kg" style={adornment}/>]}
		         placeholder="Weight"/>
		<HxInput $model={model} $field="handle"
		         prefix={[<HxLabel key="at" text="@" style={adornment}/>]}
		         placeholder="Handle"/>
	</div>
);
