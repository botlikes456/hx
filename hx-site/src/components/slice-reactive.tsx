import {revealStyle} from '../lib/reveal';
import {BoundFields} from '../demos/bound-fields';
import {ModelPanel} from '../demos/model-panel';
import type {SiteStrings} from '../demos/order-page';

export const SliceReactive = ({strings}: {strings: SiteStrings}) => {
	const r = strings.reactive;
	return (
		<section className="slice slice-light" id="data" aria-labelledby="data-title">
			<div className="section-head" data-reveal>
				<div className="section-label">{r.label}</div>
				<h2 className="section-title" id="data-title">
					<span className="section-title-line">{r.titleLine1}</span>
					<br />
					<span className="section-gradient">{r.titleLine2}</span>
				</h2>
				<p className="section-desc">{r.desc}</p>
			</div>
			<div className="slice-stage" data-reveal style={revealStyle(80)}>
				<div className="stage-grid">
					<div className="pane">
						<h3 className="pane-title">{r.modelTitle}</h3>
						<div className="pane-hint">{r.modelHint}</div>
						<ModelPanel strings={strings} />
					</div>
					<div className="pane">
						<h3 className="pane-title">{r.bindingTitle}</h3>
						<div className="pane-hint">{r.bindingHint}</div>
						<BoundFields strings={strings} />
					</div>
				</div>
			</div>
		</section>
	);
};
