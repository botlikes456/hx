import {createRoot} from 'react-dom/client';
import {createBrowserRouter, RouterProvider} from 'react-router';
import {HxI18NDefaults, StdHxLanguages} from '@hxbl/components';
import '@hxbl/components/hx-components.css';
import './styles/site.css';
import {App} from './App';
import {applyTheme, getStoredTheme} from './lib/theme';
import {router} from './router';

// install the bundled English labels so component text (upload, pagination, ...) is not a raw key
StdHxLanguages.install('en', HxI18NDefaults);

// apply the saved theme before the first render so the chrome never flashes light
applyTheme(getStoredTheme());

createRoot(document.getElementById('root')!).render(
	<RouterProvider router={router}/>
);
