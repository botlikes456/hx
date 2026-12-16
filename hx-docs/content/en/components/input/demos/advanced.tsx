import {ERO} from '@hxbl/data';
import {Calendar, HxInput, HxLabel, MagnifyingGlass} from '@hxbl/components';

const model = ERO.reactive({search: '', date: '', weight: '', handle: ''});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 10, width: 260}}>
		<HxInput $model={model} $field="search"
		         prefix={[
			         <HxLabel key="search"
			                  text={<MagnifyingGlass/>}
			                  data-hx-label-input-embed=""
			                  data-hx-label-svg-icon=""/>
		         ]}
		         placeholder="Search"/>
		<HxInput $model={model} $field="date"
		         suffix={[
			         <HxLabel key="calendar"
			                  text={<Calendar/>}
			                  data-hx-label-input-embed=""
			                  data-hx-label-svg-icon=""/>
		         ]}
		         placeholder="Pick a date"/>
		<HxInput $model={model} $field="weight"
		         suffix={[
			         <HxLabel key="kg" text="kg"
			                  data-hx-label-input-embed=""
			                  data-hx-label-input-suffix=""/>
		         ]}
		         placeholder="Weight"/>
		<HxInput $model={model} $field="handle"
		         prefix={[
			         <HxLabel key="at" text="@"
			                  data-hx-label-input-embed=""
			                  data-hx-label-input-prefix=""/>
		         ]}
		         placeholder="Handle"/>
	</div>
);
