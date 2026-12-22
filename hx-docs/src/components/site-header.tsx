import {NavLink, Link, useLocation, useNavigate} from 'react-router';
import {HxButton, HxSelect, useHxOverlay} from '@hxbl/components';
import {ERO, reactive} from '@hxbl/data';
import {useEffect, useRef, useState} from 'react';
import {getNavAreas} from '../nav';
import {resolvePage} from '../lib/content';
import {DOCS_LANGUAGES, contentPathOfPath, languageOfPath, storeLanguage} from '../lib/languages';
import {getDocsStrings, type DocsStrings} from '../lib/i18n';
import {CHU_LANGUAGE, CHU_THEME, applyTheme, getStoredTheme, isThemeAllowed, themeForLanguage, themesForLanguage, type DocsTheme} from '../lib/theme';
import {SearchDialog} from './search-dialog';
import {SiteSidebar} from './site-sidebar';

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

const VersionSelectInner = ({versions, current, strings}: {versions: DocVersion[]; current: DocVersion; strings: DocsStrings}) => {
	const [settings] = useState(() => reactive({version: current.path}));

	useEffect(() => {
		ERO.setValueSilent(settings, 'version', current.path);
	}, [settings, current.path]);

	return (
		<HxSelect
			$model={settings}
			$field="version"
			options={versions.map(version => ({value: version.path, label: `v${version.version}`}))}
			aria-label={strings.versionLabel}
			style={{width: 108}}
			filter={false}
			$change={{
				on: 'version',
				handle: () => {
					const target = versions.find(version => version.path === settings.version);
					if (target != null) {
						window.location.href = `${siteRoot}${target.path}`;
					}
				}
			}}
		/>
	);
};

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
	return <VersionSelectInner key={current.path} versions={versions} current={current} strings={strings}/>;
};

const LanguageSelect = ({lang}: {lang: string}) => {
	const location = useLocation();
	const navigate = useNavigate();
	const strings = getDocsStrings(lang);
	const contentPath = contentPathOfPath(location.pathname);
	const [settings] = useState(() => reactive({language: lang}));

	useEffect(() => {
		// external navigation changes the URL language; keep the select in sync without
		// firing $change again
		ERO.setValueSilent(settings, 'language', lang);
	}, [settings, lang]);

	return (
		<HxSelect
			key={`language-${lang}`}
			$model={settings}
			$field="language"
			options={DOCS_LANGUAGES.map(language => ({value: language.code, label: language.nativeLabel}))}
			aria-label={strings.languageLabel}
			style={{width: 148}}
			$change={{
				on: 'language',
				handle: () => {
					const target = settings.language;
					if (target === lang) {
						return;
					}
					storeLanguage(target);
					const next = `/${target}/${contentPath}`;
					void navigate(resolvePage(`${target}/${contentPath}`) == null ? `/${target}/components/overview` : next);
				}
			}}
		/>
	);
};

const ThemeSelect = ({strings, lang}: {strings: DocsStrings; lang: string}) => {
	const initialTheme = lang === CHU_LANGUAGE ? CHU_THEME : themeForLanguage(getStoredTheme(), lang);
	const [theme, setTheme] = useState<DocsTheme>(() => initialTheme);
	const [settings] = useState(() => reactive({theme: initialTheme}));
	const previousLangRef = useRef(lang);

	useEffect(() => {
		const previousLang = previousLangRef.current;
		previousLangRef.current = lang;
		if (previousLang !== lang) {
			if (lang === CHU_LANGUAGE) {
				// Entering Literary Chinese always selects Chu Lacquer.
				setTheme(CHU_THEME);
				applyTheme(CHU_THEME);
				ERO.setValueSilent(settings, 'theme', CHU_THEME);
				return;
			}
			if (!isThemeAllowed(theme, lang)) {
				// Chu lacquer only belongs to the lzh tree; leave other languages in Light.
				setTheme('light');
				applyTheme('light');
				ERO.setValueSilent(settings, 'theme', 'light');
				return;
			}
		}
		ERO.setValueSilent(settings, 'theme', theme);
	}, [settings, theme, lang]);

	return (
		<HxSelect
			key={`theme-${lang}-${theme}`}
			$model={settings}
			$field="theme"
			options={themesForLanguage(lang).map(code => ({value: code, label: strings.themeLabels[code]}))}
			aria-label={strings.themeLabel}
			style={{width: 150}}
			filter={false}
			$change={{
				on: 'theme',
				handle: () => {
					const next = settings.theme as DocsTheme;
					if (!isThemeAllowed(next, lang)) {
						return;
					}
					setTheme(next);
					applyTheme(next);
				}
			}}
		/>
	);
};

const MobileNav = ({lang, strings, navAreas, onClose}: {
	lang: string;
	strings: DocsStrings;
	navAreas: ReturnType<typeof getNavAreas>;
	onClose: () => void;
}) => {
	const location = useLocation();

	return (
		<nav className="mobile-nav" id="docs-mobile-nav" aria-label={strings.menuLabel}>
			<div className="mobile-nav-head">
				<span>{strings.menuLabel}</span>
				<button
					type="button"
					className="mobile-nav-close"
					onClick={onClose}
					aria-label={strings.closeLabel}
				>×</button>
			</div>
			<div className="mobile-area-nav">
				{navAreas.map(area => (
					<NavLink
						key={area.area}
						to={`/${lang}/${area.area}/overview`}
						onClick={onClose}
						className={({isActive}) => `mobile-area-link${isActive || location.pathname.startsWith(`/${lang}/${area.area}/`) ? ' active' : ''}`}
					>
						{area.label}
					</NavLink>
				))}
			</div>
			<SiteSidebar/>
			<div className="mobile-nav-settings">
				<LanguageSelect lang={lang}/>
				<ThemeSelect strings={strings} lang={lang}/>
				<VersionSelect strings={strings}/>
				<div className="mobile-nav-github">
					<HxButton text="GitHub" variant="outline" onClick={() => {
						window.open('https://github.com/botlikes456/hx', '_blank');
					}}/>
				</div>
			</div>
		</nav>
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
	const [isMobile, setIsMobile] = useState(() => window.matchMedia('(max-width: 1240px)').matches);
	const [mobileOpen, setMobileOpen] = useState(false);

	useEffect(() => {
		const media = window.matchMedia('(max-width: 1240px)');
		const onChange = () => {
			setIsMobile(media.matches);
			if (!media.matches) {
				setMobileOpen(false);
			}
		};
		onChange();
		media.addEventListener('change', onChange);
		return () => media.removeEventListener('change', onChange);
	}, []);

	useEffect(() => {
		// Keep the global theme correct even when the drawer (and its ThemeSelect)
		// unmounts during a mobile language change.
		applyTheme(lang === CHU_LANGUAGE ? CHU_THEME : themeForLanguage(getStoredTheme(), lang));
	}, [lang]);

	useEffect(() => {
		setMobileOpen(false);
	}, [location.pathname]);

	useEffect(() => {
		if (!mobileOpen) {
			return;
		}
		const previous = document.body.style.overflow;
		document.body.style.overflow = 'hidden';
		return () => {
			document.body.style.overflow = previous;
		};
	}, [mobileOpen]);

	useEffect(() => {
		const onKeyDown = (event: KeyboardEvent) => {
			if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
				event.preventDefault();
				setMobileOpen(false);
				setSearchSeq(sequence => sequence + 1);
				setSearchOpen(true);
			}
		};
		window.addEventListener('keydown', onKeyDown);
		return () => window.removeEventListener('keydown', onKeyDown);
	}, []);

	useEffect(() => {
		if (!mobileOpen) {
			return;
		}
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') {
				setMobileOpen(false);
			}
		};
		window.addEventListener('keydown', onKeyDown);
		return () => window.removeEventListener('keydown', onKeyDown);
	}, [mobileOpen]);

	useEffect(() => overlay.onHide(() => setSearchOpen(false)), [overlay]);

	const openSearch = () => {
		setMobileOpen(false);
		setSearchSeq(sequence => sequence + 1);
		setSearchOpen(true);
	};

	return (
		<>
			<header className="site-header">
				<div className="header-inner">
				{isMobile && (
					<button
						type="button"
						className={`menu-trigger${mobileOpen ? ' active' : ''}`}
						onClick={() => setMobileOpen(open => !open)}
						aria-label={strings.menuLabel}
						aria-expanded={mobileOpen}
						aria-controls="docs-mobile-nav"
					>
						<span/><span/><span/>
					</button>
				)}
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
					{!isMobile && (
						<>
							<LanguageSelect lang={lang}/>
							<ThemeSelect strings={strings} lang={lang}/>
							<VersionSelect strings={strings}/>
							<HxButton text="GitHub" variant="outline" onClick={() => {
								window.open('https://github.com/botlikes456/hx', '_blank');
							}}/>
						</>
					)}
				</div>
			</div>
			{searchOpen && <SearchDialog key={searchSeq} lang={lang} onClose={() => setSearchOpen(false)}/>}
			</header>
			{mobileOpen && (
				<>
					<button
						type="button"
						className="mobile-nav-backdrop"
						aria-label={strings.closeLabel}
						onClick={() => setMobileOpen(false)}
					/>
					<MobileNav
						lang={lang}
						strings={strings}
						navAreas={navAreas}
						onClose={() => setMobileOpen(false)}
					/>
				</>
			)}
		</>
	);
};
