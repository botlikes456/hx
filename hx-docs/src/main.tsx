import {createRoot} from 'react-dom/client';
import {RouterProvider} from 'react-router';
import {HxI18NDefaults, HxLanguageContext, StdHxLanguages} from '@hxbl/components';
import '@hxbl/components/hx-components.css';
import './styles/site.css';
import {HxFrDefaults} from './lib/hx-fr';
import {detectLanguage, languageFromPath} from './lib/languages';
import {applyTheme, getStoredTheme} from './lib/theme';
import {router} from './router';

// install the built-in labels so component text (upload, pagination, ...) is not a raw key
StdHxLanguages.install('en', HxI18NDefaults);
StdHxLanguages.install('fr', HxFrDefaults);

// pick the language from the URL before the first render, so demos do not flash English
const basePath = import.meta.env.BASE_URL.replace(/\/$/, '');
const initialPath = window.location.pathname.startsWith(basePath)
	? window.location.pathname.slice(basePath.length)
	: window.location.pathname;
HxLanguageContext.switchTo(languageFromPath(initialPath || '/') ?? detectLanguage());

// apply the saved theme before the first render so the chrome never flashes light
applyTheme(getStoredTheme());

createRoot(document.getElementById('root')!).render(
	<RouterProvider router={router}/>
);
