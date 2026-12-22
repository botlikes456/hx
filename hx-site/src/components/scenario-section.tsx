import {revealStyle} from '../lib/reveal';
import type {Language} from '../i18n';
import {OrderScenario, type SiteStrings} from '../demos/order-page';
import {HxScope} from './hx-scope';

export const ScenarioSection = ({lang, strings}: {lang: Language; strings: SiteStrings}) => {
	const s = strings.scenario;
	return (
		<section className="scenario" id="scenario" aria-labelledby="scenario-title">
			<div className="section-head" data-reveal>
				<div className="section-eyebrow">{s.eyebrow}</div>
				<h2 className="section-title" id="scenario-title">
					<span className="section-title-line">{s.titleLine1}</span>
					<br />
					<span className="section-gradient">{s.titleLine2}</span>
				</h2>
				<p className="section-desc">{s.lead}</p>
			</div>
			<div className="browser" data-reveal style={revealStyle(80)}>
				<div className="browser-bar" aria-hidden="true">
					<i />
					<i />
					<i />
					<span className="browser-url">hxbl.dev/orders/SO-1001</span>
				</div>
				<div className="browser-screen">
					<HxScope>
						<OrderScenario lang={lang} strings={strings} />
					</HxScope>
				</div>
			</div>
		</section>
	);
};
