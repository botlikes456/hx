import {createBrowserRouter, Navigate} from 'react-router';
import {App} from './App';
import {PageView} from './components/PageView';
import {resolvePage} from './lib/content';

// Versioned builds deploy under /r/<version>/: every route, link and navigate() is
// resolved against the Vite base so the same bundle works at the site root and under a tag.
const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || undefined;

export const router = createBrowserRouter([
	{
		path: '/',
		element: <App/>,
		children: [
			{index: true, element: <Navigate to="/guide/overview" replace/>},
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
			{path: '*', element: <Navigate to="/guide/overview" replace/>}
		]
	}
], {basename});
