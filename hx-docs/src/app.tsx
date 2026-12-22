import {HxLanguageContext, HxRoot} from '@hxbl/components';
import {Outlet, useLocation} from 'react-router';
import {useEffect} from 'react';
import {SiteHeader} from './components/site-header';
import {SiteSidebar} from './components/site-sidebar';
import {getLanguageInfo, languageOfPath} from './lib/languages';

export const App = () => {
	const location = useLocation();
	const lang = languageOfPath(location.pathname);

	useEffect(() => {
		window.scrollTo({top: 0});
	}, [location.pathname]);

	useEffect(() => {
		const info = getLanguageInfo(lang);
		document.documentElement.lang = lang;
		document.documentElement.dir = info?.dir ?? 'ltr';
		HxLanguageContext.switchTo(lang);
	}, [lang]);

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
					{lang === 'lzh' && (
						<div className="footer-attribution">
						楚漆篆文：{' '}
							<a href={`${import.meta.env.BASE_URL}fonts/SOURCE-Chongxi-Seal.md`}>
								崇羲篆體
							</a>
							（中研院小學堂，CC BY-ND 3.0 TW）
						</div>
					)}
				</footer>
			</div>
		</HxRoot>
	);
};
