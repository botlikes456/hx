import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

interface Person {
	id: string;
	name: string;
	department: string;
	score: number;
}

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', score: 92},
		{id: 'A002', name: 'Bob', department: 'Marketing', score: 78},
		{id: 'A003', name: 'Carol', department: 'Engineering', score: 85},
		{id: 'A004', name: 'David', department: 'Finance', score: 64},
		{id: 'A005', name: 'Eve', department: 'Marketing', score: 96}
	]
});

const cellText = (row: Person, key: string) => String((row as unknown as Record<string, unknown>)[key] ?? '').toLowerCase();
const matchesFuzzy = (row: Person, fuzzy: unknown) => {
	const contains = (term: unknown) => cellText(row, 'name').includes(String(term).toLowerCase())
		|| cellText(row, 'department').includes(String(term).toLowerCase())
		|| cellText(row, 'id').includes(String(term).toLowerCase());
	const groups = Array.isArray(fuzzy) ? fuzzy : [fuzzy];
	return groups.some(group => Array.isArray(group) ? group.every(contains) : contains(group));
};
const matchesFilter = (row: Person, filter: {key: string; method?: string; value?: unknown}) => {
	const method = filter.method ?? 'match';
	const value = filter.value;
	if (method === 'between' || method === 'not-between') {
		const [low, high] = (Array.isArray(value) ? value : []) as Array<string | undefined>;
		const number = Number((row as unknown as Record<string, unknown>)[filter.key]);
		const inRange = (low == null || low === '' || number >= Number(low)) && (high == null || high === '' || number <= Number(high));
		return method === 'between' ? inRange : !inRange;
	}
	const terms = (Array.isArray(value) ? value.flat() : [value]).filter(term => term != null && String(term).trim() !== '');
	if (terms.length === 0) {
		return true;
	}
	const hit = terms.some(term => cellText(row, filter.key).includes(String(term).toLowerCase()));
	return method === 'match' ? hit : !hit;
};

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'},
			{title: 'Score', width: 90}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>},
			{content: <HxLabel $field="score"/>}
		]}
		sortColumns={[
			{key: 'name', text: 'Name'},
			{key: 'score', text: 'Score', defaultMethod: 'desc'}
		]}
		filterColumns={[
			{
				key: 'department', text: 'Department', type: 'select',
				options: [
					{value: 'Engineering', label: 'Engineering'},
					{value: 'Marketing', label: 'Marketing'},
					{value: 'Finance', label: 'Finance'}
				]
			},
			{key: 'score', text: 'Score', type: 'range'}
		]}
		fuzzyFilter="enter+blur"
		onCriteriaChanged={async () => void 0}
		renderPrepare={(tableModel, criteria) => {
			let rows = [...tableModel.employees] as unknown as Array<Person>;
			const sort = criteria.sort?.[0];
			if (sort != null) {
				const direction = sort.method === 'desc' ? -1 : 1;
				rows.sort((left, right) => {
					const a = (left as unknown as Record<string, unknown>)[sort.key];
					const b = (right as unknown as Record<string, unknown>)[sort.key];
					if (typeof a === 'number' && typeof b === 'number') {
						return (a - b) * direction;
					}
					return String(a).localeCompare(String(b)) * direction;
				});
			}
			if (criteria.fuzzy != null) {
				rows = rows.filter(row => matchesFuzzy(row, criteria.fuzzy));
			}
			for (const filter of criteria.filter ?? []) {
				rows = rows.filter(row => matchesFilter(row, filter));
			}
			// the preparer's row type is generic; the demo rows are structurally compatible
			return rows as never[];
		}}
	/>
);
