import {EXTERNAL_LINKS, type Language, type SITE_TEXTS} from '../i18n';

type SiteStrings = (typeof SITE_TEXTS)['en'];

export const Nav = ({strings, lang, onToggleLanguage}: {strings: SiteStrings; lang: Language; onToggleLanguage: () => void}) => {
	const n = strings.nav;
	return (
		<header className="nav">
			<a className="nav-brand" href="#top" aria-label="HX home">HX</a>
			<nav className="nav-links" aria-label="Primary">
				<a href="#components">{n.components}</a>
				<a href="#page-dsl">{n.pageDsl}</a>
				<a href="#data">{n.data}</a>
				<a href={EXTERNAL_LINKS.docs} target="_blank" rel="noreferrer">{n.docs}</a>
				<a href={EXTERNAL_LINKS.storybook} target="_blank" rel="noreferrer">{n.storybook}</a>
				<a href={EXTERNAL_LINKS.github} target="_blank" rel="noreferrer">{n.github}</a>
			</nav>
			<button
				className="nav-lang"
				type="button"
				onClick={onToggleLanguage}
				aria-label={n.switchAria}
				data-lang={lang}
			>
				{n.switchLabel}
			</button>
		</header>
	);
};
