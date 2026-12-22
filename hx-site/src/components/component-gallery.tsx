import {HxButton, HxDateTimePicker, HxInput, HxLabel, HxSelect, HxTable, HxTabs} from '@hxbl/components';
import {ERO} from '@hxbl/data';
import {revealStyle} from '../lib/reveal';
import type {SiteStrings} from '../demos/order-page';
import {orderModel} from '../demos/order-model';
import {HxScope} from './hx-scope';

const galleryModel = ERO.reactive({
	name: 'Ada Lovelace',
	priority: 'normal',
	dueDate: '2026-02-03',
	datetime: '2026-02-03 14:30:00'
});

export const ComponentGallery = ({strings}: {strings: SiteStrings}) => {
	const g = strings.gallery;
	const cards = [
		{
			label: 'HxButton',
			body: (
				<div className="gallery-row">
					<HxButton text={g.primary} />
					<HxButton text={g.secondary} color="primary" variant="outline" />
					<HxButton text={g.ghost} variant="ghost" />
				</div>
			)
		},
		{
			label: 'HxInput',
			body: (
				<div className="gallery-full">
					<HxInput $model={galleryModel} $field="name" placeholder={g.inputPlaceholder} style={{width: '100%'}} />
				</div>
			)
		},
		{
			label: 'HxSelect',
			body: (
				<div className="gallery-full">
					<HxSelect
						$model={galleryModel}
						$field="priority"
						options={[
							{value: 'normal', label: strings.reactive.priorityNormal},
							{value: 'high', label: strings.reactive.priorityHigh}
						]}
						filter={false}
						style={{width: '100%'}}
					/>
				</div>
			)
		},
		{
			label: 'HxTabs',
			body: (
				<div className="gallery-full gallery-tabs">
					<HxTabs
						$model={galleryModel}
						content={[
							{mark: 'overview', header: g.overview, body: <div className="gallery-tab-body">{g.overviewBody}</div>, defaultActive: true},
							{mark: 'items', header: g.items, body: <div className="gallery-tab-body">{g.itemsBody}</div>},
							{mark: 'history', header: g.history, body: <div className="gallery-tab-body">{g.historyBody}</div>}
						]}
						border
						borderRadius="md"
					/>
				</div>
			)
		},
		{
			label: 'HxDateTimePicker',
			body: (
				<div className="gallery-row">
					<HxDateTimePicker
						$model={galleryModel}
						$field="dueDate"
						displayFormat="@d/ymd"
						valueFormat="y/m/d"
					/>
				</div>
			)
		},
		{
			label: 'HxTable',
			body: (
				<div className="gallery-full">
					<HxTable
						$model={orderModel}
						$field="items"
						headers={[
							{title: g.tableSku, width: 60},
							{title: g.tableItem},
							{title: g.tableQty, width: 44}
						]}
						columns={[
							{content: <HxLabel $field="sku" />},
							{content: <HxLabel $field="name" />},
							{content: <HxLabel $field="quantity" />}
						]}
					/>
				</div>
			)
		}
	];

	return (
		<section className="gallery" id="components" aria-labelledby="components-title">
			<div className="section-head section-head-dark" data-reveal>
				<div className="section-eyebrow">{g.eyebrow}</div>
				<h2 className="section-title" id="components-title">
					<span className="section-title-line">{g.titleLine1}</span>
					<br />
					<span className="section-gradient">{g.titleLine2}</span>
				</h2>
				<p className="section-desc section-desc-dark">{g.lead}</p>
			</div>
			<div className="gallery-grid">
				{cards.map((card, index) => (
					<article className="gallery-card" key={card.label} data-reveal style={revealStyle(index * 50)}>
						<div className="gallery-card-label">{card.label}</div>
						<div className="gallery-card-body">
							<HxScope>{card.body}</HxScope>
						</div>
					</article>
				))}
			</div>
		</section>
	);
};
