import {HxLanguageContext, HxRoot} from '@hxbl/components';
import {Outlet, useLocation} from 'react-router';
import {useEffect} from 'react';
import {SiteHeader} from './components/SiteHeader';
import {SiteSidebar} from './components/SiteSidebar';
import {getLanguageInfo, languageOfPath} from './lib/languages';

export const App = () => {
	const location = useLocation();

	useEffect(() => {
		window.scrollTo({top: 0});
	}, [location.pathname]);

	useEffect(() => {
		const lang = languageOfPath(location.pathname);
		const info = getLanguageInfo(lang);
		document.documentElement.lang = lang;
		document.documentElement.dir = info?.dir ?? 'ltr';
		HxLanguageContext.switchTo(lang);
	}, [location.pathname]);

	return (
		<HxRoot>
			<div className="site">
				<SiteHeader/>
				<div className="shell">
					<SiteSidebar/>
					<main className="doc-main">
						<Outlet/>
					</main>
				</div>
				<footer className="site-footer">
					<div>
						黄歇(<span className="footer-mark">H</span>uang<span className="footer-mark">X</span>ie) 春申(Chunshne) 上海(Shanghai){' '}
						<span className="footer-mark">B</span>ot<span className="footer-mark">L</span>ikes456
					</div>
				</footer>
			</div>
		</HxRoot>
	);
};
