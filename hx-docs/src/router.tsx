import {createBrowserRouter, Navigate, redirect} from 'react-router';
import {App} from './App';
import {PageView} from './components/PageView';
import {resolvePage} from './lib/content';

// Versioned builds deploy under /r/<version>/: every route, link and navigate() is
// resolved against the Vite base so the same bundle works at the site root and under a tag.
const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || undefined;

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
			{index: true, element: <Navigate to="/components/overview" replace/>},
			{
				path: 'guide/:page',
				loader: ({params}) => redirect(legacyGuideTargets[params.page ?? ''] ?? '/components/overview')
			},
			{
				path: ':area/:page',
				loader: ({params}) => {
					const entry = resolvePage(`${params.area}/${params.page}`);
					if (entry == null) {
						throw new Response('Not Found', {status: 404});
					}
					return {entry};
				},
				element: <PageView/>,
				shouldRevalidate: ({currentUrl, nextUrl}) => currentUrl.pathname !== nextUrl.pathname
			},
			{path: '*', element: <Navigate to="/components/overview" replace/>}
		]
	}
], {basename});
