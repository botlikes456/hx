import {useEffect, useRef, useState} from 'react';
import {EXTERNAL_LINKS} from '../i18n';
import {CompactOrderPage, type SiteStrings} from '../demos/order-page';
import {HxScope} from './hx-scope';

const InstallPill = ({strings}: {strings: SiteStrings}) => {
	const h = strings.hero;
	const [copied, setCopied] = useState(false);
	const timerRef = useRef<number | null>(null);

	useEffect(() => {
		return () => {
			if (timerRef.current != null) {
				window.clearTimeout(timerRef.current);
			}
		};
	}, []);

	const copy = () => {
		const clipboard = navigator.clipboard;
		if (clipboard == null) {
			return;
		}
		void clipboard.writeText(h.installCommand).then(() => {
			setCopied(true);
			if (timerRef.current != null) {
				window.clearTimeout(timerRef.current);
			}
			timerRef.current = window.setTimeout(() => {
				setCopied(false);
			}, 1600);
		});
	};

	return (
		<div className="install-pill">
			<span className="install-prompt" aria-hidden="true">$</span>
			<code className="install-command">{h.installCommand}</code>
			<button className="install-copy" type="button" onClick={copy}>
				{copied ? h.copied : h.copy}
			</button>
		</div>
	);
};

export const Hero = ({strings}: {strings: SiteStrings}) => {
	const h = strings.hero;
	return (
		<section className="hero" id="top" aria-labelledby="hero-title">
			<div className="hero-inner">
				<div className="hero-kicker">
					<span className="hero-build"><i aria-hidden="true" />{h.buildLabel}</span>
					<span aria-hidden="true">·</span>
					<span>{h.kicker}</span>
				</div>
				<h1 className="hero-title" id="hero-title">
					<span className="hero-line">{h.titleLine1}</span>
					<br />
					<span className="hero-gradient">{h.titleLine2}</span>
				</h1>
				<p className="hero-sub">{h.sub}</p>
				<div className="hero-links">
					<a href={EXTERNAL_LINKS.docs} target="_blank" rel="noreferrer">{h.docsCta}</a>
					<a href={EXTERNAL_LINKS.storybook} target="_blank" rel="noreferrer">{h.storybookCta}</a>
					<a href={EXTERNAL_LINKS.github} target="_blank" rel="noreferrer">{h.githubCta}</a>
				</div>
				<InstallPill strings={strings} />
			</div>
			<div className="hero-shot" aria-label={h.previewAria}>
				<div className="hero-shot-frame">
					<aside className="hero-side" aria-hidden="true">
						<b>{h.sidebarTitle}</b>
						<span className="hero-side-active">{h.sidebarOrders}</span>
						<span>{h.sidebarCustomers}</span>
						<span>{h.sidebarProducts}</span>
						<span>{h.sidebarReports}</span>
					</aside>
					<div className="hero-shot-main">
						<HxScope>
							<CompactOrderPage strings={strings} />
						</HxScope>
					</div>
				</div>
			</div>
		</section>
	);
};
