import {EXTERNAL_LINKS} from '../i18n';
import type {SiteStrings} from '../demos/order-page';
import {revealStyle} from '../lib/reveal';

export const CtaFooter = ({strings}: {strings: SiteStrings}) => {
	const cta = strings.cta;
	const footer = strings.footer;
	return (
		<>
			<section className="cta" aria-labelledby="cta-title">
				<div data-reveal>
					<h2 className="cta-title" id="cta-title">
						<span className="section-title-line">{cta.titleLine1}</span>
						<br />
						<span className="section-gradient">{cta.titleLine2}</span>
					</h2>
					<p className="cta-body">{cta.body}</p>
					<div className="hero-links cta-links">
						<a href={EXTERNAL_LINKS.docs} target="_blank" rel="noreferrer">{cta.docsCta}</a>
						<a href={EXTERNAL_LINKS.storybook} target="_blank" rel="noreferrer">{cta.storybookCta}</a>
					</div>
				</div>
			</section>
			<footer className="footer" data-reveal style={revealStyle(80)}>
				<span>{footer.license}</span>
				<div className="footer-links" aria-label={footer.linksLabel}>
					<a href={EXTERNAL_LINKS.github} target="_blank" rel="noreferrer">GitHub</a>
					<a href={EXTERNAL_LINKS.docs} target="_blank" rel="noreferrer">{strings.nav.docs}</a>
					<a href={EXTERNAL_LINKS.storybook} target="_blank" rel="noreferrer">Storybook</a>
					<a href={EXTERNAL_LINKS.npmComponents} target="_blank" rel="noreferrer">npm</a>
				</div>
			</footer>
		</>
	);
};
