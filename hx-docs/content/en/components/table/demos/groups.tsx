import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';
import type {HxTableRtColumnCells} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', score: 95, detail: 'Lead · On-site'},
		{id: 'A002', name: 'Bob', score: 76, detail: 'Contractor · Remote'},
		{id: 'A003', name: 'Carol', score: 85, detail: 'Full-time · Hybrid'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Score', width: 100}
		]}
		columns={(_model, _rows, row) => {
			const std = [
				{content: <HxLabel $field="id"/>},
				{content: <HxLabel $field="name"/>},
				{content: <HxLabel $field="score"/>},
				{nested: true, content: <HxLabel $field="detail"/>}
			];
			const score = (row as {score?: number}).score ?? 0;
			if (score < 80) {
				return [...std, [{fullLine: true, content: `Low score (${score}) — attention required`}]] as unknown as HxTableRtColumnCells;
			}
			if (score >= 90) {
				return [...std, [{fullLine: true, content: `Excellent score (${score})`}]] as unknown as HxTableRtColumnCells;
			}
			return std as unknown as HxTableRtColumnCells;
		}}
	/>
);
