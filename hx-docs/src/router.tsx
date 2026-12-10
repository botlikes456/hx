import {createBrowserRouter, Navigate, redirect} from 'react-router';
import {App} from './App';
import {PageView} from './components/PageView';
import {resolvePage} from './lib/content';
import {DEFAULT_LANGUAGE, isDocsLanguage} from './lib/languages';

// Versioned builds deploy under /r/<version>/: every route, link and navigate() is
// resolved against the Vite base so the same bundle works at the site root and under a tag.
const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || undefined;

const defaultPage = `/${DEFAULT_LANGUAGE}/components/overview`;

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

export const router = createBrowserRouter([
	{
		path: '/',
		element: <App/>,
		children: [
			{index: true, element: <Navigate to={defaultPage} replace/>},
			{
				path: ':lang',
				loader: ({params}) => redirect(isDocsLanguage(params.lang)
					? `/${params.lang}/components/overview`
					: defaultPage)
			},
			{
				path: 'guide/:page',
				loader: ({params}) => redirect(`/${DEFAULT_LANGUAGE}${legacyGuideTargets[params.page ?? ''] ?? '/components/overview'}`)
			},
			{
				// Legacy unprefixed URLs: /components/table -> /en/components/table
				path: ':area/:page',
				loader: ({params}) => redirect(`/${DEFAULT_LANGUAGE}/${params.area}/${params.page}`)
			},
			{
				path: ':lang/:area/:page',
				loader: ({params}) => {
					if (!isDocsLanguage(params.lang)) {
						return redirect(defaultPage);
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
			{path: '*', element: <Navigate to={defaultPage} replace/>}
		]
	}
], {basename});
