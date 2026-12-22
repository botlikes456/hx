import {revealStyle} from '../lib/reveal';
import {CompactOrderPage, type SiteStrings} from '../demos/order-page';
import {HxScope} from './hx-scope';

const DslCode = ({comment}: {comment: string}) => (
	<pre className="dsl-code"><code>
		<span className="dsl-c">{comment}{'\n'}</span>
		<span className="dsl-m">page</span>.flex.vertical({'{'} <span className="dsl-p">$model</span> {'}, ['}{'\n'}
		{'  '}<span className="dsl-f">input</span>({'{'} <span className="dsl-p">$field</span>: <span className="dsl-s">'order.customer'</span> {'}),'}{'\n'}
		{'  '}<span className="dsl-f">select</span>({'{'} <span className="dsl-p">$field</span>: <span className="dsl-s">'order.priority'</span> {'}),'}{'\n'}
		{'  '}<span className="dsl-f">table</span>({'{'} <span className="dsl-p">$field</span>: <span className="dsl-s">'items'</span> {'}),'}{'\n'}
		{'  '}<span className="dsl-f">button</span>(<span className="dsl-s">'Submit'</span>, {'{'} <span className="dsl-p">$events</span>: submit {'}'}){'\n'}
		{'])'}
	</code></pre>
);

export const SliceDsl = ({strings}: {strings: SiteStrings}) => {
	const d = strings.dsl;
	return (
		<section className="slice slice-dark" id="page-dsl" aria-labelledby="dsl-title">
			<div className="section-head" data-reveal>
				<div className="section-label">{d.label}</div>
				<h2 className="section-title" id="dsl-title">
					<span className="section-title-line">{d.titleLine1}</span>
					<br />
					<span className="section-gradient section-gradient-alt">{d.titleLine2}</span>
				</h2>
				<p className="section-desc">{d.desc}</p>
			</div>
			<div className="slice-stage slice-stage-dark" data-reveal style={revealStyle(80)}>
				<div className="stage-grid">
					<div className="pane pane-dark">
						<h3 className="pane-title">{d.codeTitle}</h3>
						<div className="pane-hint">{d.codeHint}</div>
						<DslCode comment={d.codeComment} />
					</div>
					<div className="pane pane-light pane-render">
						<h3 className="pane-title">{d.renderTitle}</h3>
						<div className="pane-hint">{d.renderHint}</div>
						<div className="compact-render compact-render-dark">
							<HxScope>
								<CompactOrderPage strings={strings} />
							</HxScope>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};
