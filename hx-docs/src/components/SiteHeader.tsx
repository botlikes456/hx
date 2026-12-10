import {NavLink, Link, useLocation, useNavigate} from 'react-router';
import {HxButton, useHxOverlay} from '@hxbl/components';
import {useEffect, useState} from 'react';
import {getNavAreas} from '../nav';
import {resolvePage} from '../lib/content';
import {DOCS_LANGUAGES, contentPathOfPath, languageOfPath, storeLanguage} from '../lib/languages';
import {getDocsStrings, type DocsStrings} from '../lib/i18n';
import {applyTheme, getStoredTheme, type DocsTheme} from '../lib/theme';
import {SearchDialog} from './SearchDialog';

interface DocVersion {
	version: string;
	path: string;
}

/**
 * Versioned builds deploy under /r/<version>/, and the manifest sits at the site root
 * (shared by every version). Strip the per-version segment to find it.
 * Every version is frozen: the manifest only lists released builds, and the site root
 * redirects to the newest one.
 */
const siteRoot = import.meta.env.BASE_URL.replace(/r\/[^/]+\/$/, '');
// The manifest is shared by every version; tag the request with this build's base
// so a browser or CDN cache from an older release cannot hide a newer version.
const versionsQuery = encodeURIComponent(import.meta.env.BASE_URL);

const VersionSelect = ({strings}: {strings: DocsStrings}) => {
	const [versions, setVersions] = useState<DocVersion[]>([]);

	useEffect(() => {
		fetch(`${siteRoot}versions.json?v=${versionsQuery}`).then(r => r.json()).then((list: DocVersion[]) => setVersions(list)).catch(() => {
			/* local dev has no manifest; the switcher renders only when versions exist */
		});
	}, []);

	if (versions.length === 0) {
		return (void 0);
	}
	const current = versions.find(v => window.location.pathname.startsWith(`${siteRoot}${v.path}`)) ?? versions[0];
	return (
		<select
			className="select-control"
			value={current.path}
			onChange={event => {
				const target = versions.find(v => v.path === event.target.value);
				if (target != null) {
					window.location.href = `${siteRoot}${target.path}`;
				}
			}}
			aria-label={strings.versionLabel}
		>
			{versions.map(v => <option key={v.version} value={v.path}>v{v.version}</option>)}
		</select>
	);
};

const LanguageSelect = ({lang}: {lang: string}) => {
	const location = useLocation();
	const navigate = useNavigate();
	const strings = getDocsStrings(lang);
	const contentPath = contentPathOfPath(location.pathname);

	return (
		<select
			className="select-control"
			value={lang}
			onChange={event => {
				const target = event.target.value;
				storeLanguage(target);
				const next = `/${target}/${contentPath}`;
				void navigate(resolvePage(`${target}/${contentPath}`) == null ? `/${target}/components/overview` : next);
			}}
			aria-label={strings.languageLabel}
		>
			{DOCS_LANGUAGES.map(language => (
				<option key={language.code} value={language.code}>{language.nativeLabel}</option>
			))}
		</select>
	);
};

const ThemeSelect = ({strings}: {strings: DocsStrings}) => {
	const [theme, setTheme] = useState<DocsTheme>(() => getStoredTheme());
	return (
		<select
			className="select-control"
			value={theme}
			onChange={event => {
				const next = event.target.value as DocsTheme;
				setTheme(next);
				applyTheme(next);
			}}
			aria-label={strings.themeLabel}
		>
			{(Object.keys(strings.themeLabels) as DocsTheme[]).map(code => (
				<option key={code} value={code}>{strings.themeLabels[code]}</option>
			))}
		</select>
	);
};

export const SiteHeader = () => {
	// searchSeq forces a fresh SearchDialog mount per open: overlay hides that happen
	// inside the library (backdrop / escape) do not reach our onClose, so a plain
	// boolean would stick to true and swallow later open attempts.
	const [searchSeq, setSearchSeq] = useState(0);
	const [searchOpen, setSearchOpen] = useState(false);
	const overlay = useHxOverlay();
	const location = useLocation();
	const lang = languageOfPath(location.pathname);
	const strings = getDocsStrings(lang);
	const navAreas = getNavAreas(lang);

	useEffect(() => {
		const onKeyDown = (event: KeyboardEvent) => {
			if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
				event.preventDefault();
				setSearchSeq(sequence => sequence + 1);
				setSearchOpen(true);
			}
		};
		window.addEventListener('keydown', onKeyDown);
		return () => window.removeEventListener('keydown', onKeyDown);
	}, []);

	useEffect(() => overlay.onHide(() => setSearchOpen(false)), [overlay]);

	const openSearch = () => {
		setSearchSeq(sequence => sequence + 1);
		setSearchOpen(true);
	};

	return (
		<header className="site-header">
			<div className="header-inner">
				<Link to={`/${lang}/components/overview`} className="brand">hx<span className="brand-dot">.</span></Link>
				<nav className="area-nav">
					{navAreas.map(area => (
						<NavLink
							key={area.area}
							to={`/${lang}/${area.area}/overview`}
							className={({isActive}) => `area-link${isActive || location.pathname.startsWith(`/${lang}/${area.area}/`) ? ' active' : ''}`}
						>
							{area.label}
						</NavLink>
					))}
				</nav>
				<div className="header-actions">
					<button
						type="button"
						className="search-trigger"
						onClick={openSearch}
					>
						{strings.searchTrigger}<kbd>⌘K</kbd>
					</button>
					<LanguageSelect lang={lang}/>
					<ThemeSelect strings={strings}/>
					<VersionSelect strings={strings}/>
					<HxButton text="GitHub" variant="outline" onClick={() => {
						window.open('https://github.com/botlikes456/hx', '_blank');
					}}/>
				</div>
			</div>
			{searchOpen && <SearchDialog key={searchSeq} lang={lang} onClose={() => setSearchOpen(false)}/>}
		</header>
	);
};
