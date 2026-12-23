import {HxLanguageContext} from '@hxbl/components';
import {useEffect, useState} from 'react';
import {getDocumentTitle, getLanguageDir, readStoredLanguage, SITE_TEXTS, storeLanguage, type Language} from './i18n';
import {Nav} from './components/nav';
import {Hero} from './components/hero';
import {SliceReactive} from './components/slice-reactive';
import {SliceDsl} from './components/slice-dsl';
import {ComponentGallery} from './components/component-gallery';
import {ScenarioSection} from './components/scenario-section';
import {CtaFooter} from './components/cta-footer';

export const App = () => {
	const [lang, setLang] = useState<Language>(() => readStoredLanguage());
	const strings = SITE_TEXTS[lang];

	const changeLanguage = (next: Language) => {
		storeLanguage(next);
		setLang(next);
	};

	useEffect(() => {
		document.documentElement.lang = lang;
		document.documentElement.dir = getLanguageDir(lang);
		document.title = getDocumentTitle(lang);
		HxLanguageContext.switchTo(lang);
	}, [lang]);

	useEffect(() => {
		const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			nodes.forEach(node => {
				node.classList.add('is-visible');
			});
			return;
		}
		const observer = new IntersectionObserver(entries => {
			entries.forEach(entry => {
				if (entry.isIntersecting) {
					entry.target.classList.add('is-visible');
					observer.unobserve(entry.target);
				}
			});
		}, {threshold: 0.12, rootMargin: '0px 0px -6% 0px'});
		nodes.forEach(node => {
			observer.observe(node);
		});
		return () => {
			observer.disconnect();
		};
	}, [lang]);

	return (
		<div className="site">
			<Nav strings={strings} lang={lang} onChangeLanguage={changeLanguage} />
			<main>
				<Hero strings={strings} />
				<SliceReactive strings={strings} />
				<SliceDsl strings={strings} />
				<ComponentGallery strings={strings} />
				<ScenarioSection lang={lang} strings={strings} />
				<CtaFooter strings={strings} />
			</main>
		</div>
	);
};
