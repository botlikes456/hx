import {HxInput, HxSelect} from '@hxbl/components';
import type {SiteStrings} from './OrderPage';
import {orderModel} from './orderModel';
import {HxScope} from '../components/HxScope';

export const BoundFields = ({strings}: {strings: SiteStrings}) => {
	const r = strings.reactive;
	return (
		<HxScope>
			<div className="bound-fields">
			<div className="bound-field">
				<label className="bound-field-label">
					<span>{r.customer}</span>
					<code>$field=&quot;customer&quot;</code>
				</label>
				<HxInput
					$model={orderModel}
					$field="order.customer"
					placeholder={r.customerPlaceholder}
					style={{width: '100%'}}
				/>
			</div>
			<div className="bound-field">
				<label className="bound-field-label">
					<span>{r.email}</span>
					<code>$field=&quot;email&quot;</code>
				</label>
				<HxInput
					$model={orderModel}
					$field="order.email"
					placeholder={r.emailPlaceholder}
					style={{width: '100%'}}
				/>
			</div>
			<div className="bound-field">
				<label className="bound-field-label">
					<span>{r.priority}</span>
					<code>$field=&quot;priority&quot;</code>
				</label>
				<HxSelect
					$model={orderModel}
					$field="order.priority"
					options={[
						{value: 'normal', label: r.priorityNormal},
						{value: 'high', label: r.priorityHigh}
					]}
					filter={false}
					style={{width: '100%'}}
				/>
			</div>
			<div className="bound-field-footnote">{r.footnote}</div>
			</div>
		</HxScope>
	);
};
