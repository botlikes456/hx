import {useEffect, useRef, useState, type FocusEvent, type KeyboardEvent} from 'react';
import {EXTERNAL_LINKS, SITE_LANGUAGES, type Language, type SiteStrings} from '../i18n';

const ChevronIcon = () => (
	<svg className="nav-lang-chevron" viewBox="0 0 10 10" aria-hidden="true">
		<path
			d="M2 3.7 5 6.7 8 3.7"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.4"
			strokeLinecap="round"
			strokeLinejoin="round"
		/>
	</svg>
);

const CheckIcon = () => (
	<svg className="nav-lang-check" viewBox="0 0 12 12" aria-hidden="true">
		<path
			d="m2.2 6.4 2.6 2.5 5-5.5"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.7"
			strokeLinecap="round"
			strokeLinejoin="round"
		/>
	</svg>
);

export const Nav = ({strings, lang, onChangeLanguage}: {strings: SiteStrings; lang: Language; onChangeLanguage: (language: Language) => void}) => {
	const n = strings.nav;
	const [open, setOpen] = useState(false);
	const [activeIndex, setActiveIndex] = useState(0);
	const wrapRef = useRef<HTMLDivElement | null>(null);
	const buttonRef = useRef<HTMLButtonElement | null>(null);
	const menuRef = useRef<HTMLDivElement | null>(null);

	const currentLanguage = SITE_LANGUAGES.find(language => language.code === lang) ?? SITE_LANGUAGES[0];
	const currentLabel = currentLanguage == null ? lang : currentLanguage.nativeLabel;

	const openMenu = () => {
		const currentIndex = SITE_LANGUAGES.findIndex(language => language.code === lang);
		setActiveIndex(currentIndex < 0 ? 0 : currentIndex);
		setOpen(true);
	};

	const moveActive = (offset: number) => {
		setActiveIndex(index => (index + offset + SITE_LANGUAGES.length) % SITE_LANGUAGES.length);
	};

	const selectLanguage = (language: Language) => {
		setOpen(false);
		onChangeLanguage(language);
		buttonRef.current?.focus();
	};

	useEffect(() => {
		if (!open) {
			return;
		}
		const items = menuRef.current?.querySelectorAll<HTMLButtonElement>('[role="menuitemradio"]');
		items?.[activeIndex]?.focus();
	}, [open, activeIndex]);

	useEffect(() => {
		if (!open) {
			return;
		}
		const handlePointerDown = (event: PointerEvent) => {
			if (wrapRef.current != null && !wrapRef.current.contains(event.target as Node)) {
				setOpen(false);
			}
		};
		const handleResize = () => {
			setOpen(false);
		};
		document.addEventListener('pointerdown', handlePointerDown);
		window.addEventListener('resize', handleResize);
		return () => {
			document.removeEventListener('pointerdown', handlePointerDown);
			window.removeEventListener('resize', handleResize);
		};
	}, [open]);

	const handleButtonKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
		if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') {
			return;
		}
		event.preventDefault();
		if (open) {
			moveActive(event.key === 'ArrowDown' ? 1 : -1);
			return;
		}
		openMenu();
	};

	const handleMenuKeyDown = (event: KeyboardEvent<HTMLElement>) => {
		if (event.key === 'Escape') {
			event.preventDefault();
			setOpen(false);
			buttonRef.current?.focus();
			return;
		}
		if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
			event.preventDefault();
			moveActive(event.key === 'ArrowDown' ? 1 : -1);
			return;
		}
		if (event.key === 'Home') {
			event.preventDefault();
			setActiveIndex(0);
			return;
		}
		if (event.key === 'End') {
			event.preventDefault();
			setActiveIndex(SITE_LANGUAGES.length - 1);
		}
	};

	const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
		const next = event.relatedTarget as Node | null;
		if (next == null || wrapRef.current == null || !wrapRef.current.contains(next)) {
			setOpen(false);
		}
	};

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
			<div
				className="nav-lang-wrap"
				ref={wrapRef}
				onBlur={handleBlur}
				onKeyDown={event => {
					if (open) {
						handleMenuKeyDown(event);
					}
				}}
			>
				<button
					ref={buttonRef}
					className="nav-lang"
					type="button"
					aria-haspopup="menu"
					aria-expanded={open}
					aria-controls="site-language-menu"
					aria-label={n.languageLabel}
					data-lang={lang}
					onClick={() => {
						if (open) {
							setOpen(false);
							return;
						}
						openMenu();
					}}
					onKeyDown={handleButtonKeyDown}
				>
					<span className="nav-lang-current">{currentLabel}</span>
					<ChevronIcon/>
				</button>
				<div
					ref={menuRef}
					id="site-language-menu"
					className={`nav-lang-menu${open ? ' is-open' : ''}`}
					role="menu"
					aria-label={n.languageLabel}
				>
					<div className="nav-lang-title">{n.languageLabel}</div>
					{SITE_LANGUAGES.map((language, index) => {
						const selected = language.code === lang;
						return (
							<button
								key={language.code}
								className="nav-lang-option"
								type="button"
								role="menuitemradio"
								aria-checked={selected}
								tabIndex={-1}
								onMouseEnter={() => {
									setActiveIndex(index);
								}}
								onClick={() => {
									selectLanguage(language.code);
								}}
							>
								<span className="nav-lang-native">{language.nativeLabel}</span>
								<CheckIcon/>
							</button>
						);
					})}
				</div>
			</div>
		</header>
	);
};
