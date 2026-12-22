import {ERO} from '@hxbl/data';
import {useEffect, useReducer} from 'react';
import type {SiteStrings} from './order-page';
import {modelEvents, orderModel} from './order-model';

interface ModelLine {
	path: string;
	text: string;
	value: string;
	closing?: string;
}

const buildLines = (): ModelLine[] => [
	{path: 'order', text: 'order', value: '{'},
	{path: 'order.number', text: 'number', value: JSON.stringify(orderModel.order.number) + ','},
	{path: 'order.customer', text: 'customer', value: JSON.stringify(orderModel.order.customer) + ','},
	{path: 'order.email', text: 'email', value: JSON.stringify(orderModel.order.email) + ','},
	{path: 'order.priority', text: 'priority', value: JSON.stringify(orderModel.order.priority) + ','},
	{path: 'order.amount', text: 'amount', value: String(orderModel.order.amount)},
	{path: 'order', text: '}', value: '', closing: '}'},
	{path: 'items', text: 'items', value: `Array(${orderModel.items.length}),`},
	{path: 'lastActionLabel', text: 'lastAction', value: JSON.stringify(orderModel.lastActionLabel)}
];

export const ModelPanel = ({strings}: {strings: SiteStrings}) => {
	const r = strings.reactive;
	const [, forceUpdate] = useReducer((n: number) => n + 1, 0);

	useEffect(() => {
		const onChange = () => {
			forceUpdate();
		};
		ERO.on(orderModel, '*', onChange);
		return () => {
			ERO.off(orderModel, '*', onChange);
		};
	}, []);

	const hotPath = modelEvents.path;
	const lines = buildLines();
	const isHot = (path: string): boolean => {
		if (hotPath === path) {
			return true;
		}
		return path === 'items' && hotPath.startsWith('items.');
	};

	return (
		<div className="model-panel">
			<div className="model-tree" aria-label={r.modelTitle}>
				{lines.map((line, index) => {
					const indent = line.path === 'order' && line.text === '}' ? 0 : line.text === '}' ? 0 : line.path.startsWith('order.') ? 1 : 0;
					if (line.text === '}') {
						return (
							<div className="model-line" key={`close-${index}`}>
								<span className="model-key">{'}'}</span>
							</div>
						);
					}
					return (
						<div className={isHot(line.path) ? 'model-line hot' : 'model-line'} key={`${line.path}-${index}`}>
							<span className="model-indent">{indent > 0 ? '  ' : ''}</span>
							<span className="model-key">{line.text}</span>
							<span className="model-punct">: </span>
							<span className={line.value.startsWith('"') ? 'model-str' : 'model-num'}>{line.value}</span>
						</div>
					);
				})}
			</div>
			<div className="model-event">
				<i className="model-event-dot" />
				<span className="model-event-kind">{r.eventLabel}</span>
				<code className="model-event-path">{hotPath.length > 0 ? hotPath : r.eventIdle}</code>
			</div>
		</div>
	);
};
