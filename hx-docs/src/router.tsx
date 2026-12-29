import {createHashRouter, redirect} from 'react-router';
import {App} from './app';
import {PageView} from './components/page-view';
import {DemoFrame} from './components/demo';
import {resolvePage} from './lib/content';
import {detectLanguage, isDocsLanguage} from './lib/languages';

// Hash routing: every page lives after #, so a copied URL or a saved page works
// on GitHub Pages without server-side rewrite rules. The document path is only
// the versioned static root (/r/<version>/).
// Unprefixed entry points use the visitor's stored choice or browser language.
const defaultPage = () => `/${detectLanguage()}/components/overview`;

// guide/ was folded into concepts, data and components; keep old bookmarks working.
const legacyGuideTargets: Record<string, string> = {
	overview: '/components/overview',
	common: '/components/common',
	design: '/components/design',
	'data-attributes': '/components/data-attributes',
	hooks: '/components/hooks',
	icons: '/components/icons',
	theming: '/components/theming',
	utilities: '/components/utilities',
	i18n: '/components/i18n',
	'options-label': '/components/options-label'
};

export const router = createHashRouter([
	{
		path: ':lang/frame/:area/:page/:demoId',
		element: <DemoFrame/>
	},
	{
		path: '/',
		element: <App/>,
		children: [
			{index: true, loader: () => redirect(defaultPage())},
			{
				path: ':lang',
				loader: ({params}) => redirect(isDocsLanguage(params.lang)
					? `/${params.lang}/components/overview`
					: defaultPage())
			},
			{
				path: 'guide/:page',
				loader: ({params}) => redirect(`/${detectLanguage()}${legacyGuideTargets[params.page ?? ''] ?? '/components/overview'}`)
			},
			{
				// Legacy unprefixed URLs: /components/table -> /<browser-language>/components/table
				path: ':area/:page',
				loader: ({params}) => redirect(`/${detectLanguage()}/${params.area}/${params.page}`)
			},
			{
				path: ':lang/:area/:page',
				loader: ({params}) => {
					if (!isDocsLanguage(params.lang)) {
						return redirect(defaultPage());
					}
					const entry = resolvePage(`${params.lang}/${params.area}/${params.page}`);
					if (entry == null) {
						throw new Response('Not Found', {status: 404});
					}
					return {entry};
				},
				element: <PageView/>,
				shouldRevalidate: ({currentUrl, nextUrl}) => currentUrl.pathname !== nextUrl.pathname
			},
			{path: '*', loader: () => redirect(defaultPage())}
		]
	}
]);
