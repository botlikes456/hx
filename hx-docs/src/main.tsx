import {createRoot} from 'react-dom/client';
import {RouterProvider} from 'react-router';
import {HxI18NDefaults, HxLanguageContext, StdHxLanguages} from '@hxbl/components';
import '@hxbl/components/hx-components.css';
import './styles/site.css';
import {HxFrDefaults} from './lib/hx-fr';
import {HxZhCnDefaults} from './lib/hx-zh-cn';
import {detectLanguage, languageFromPath} from './lib/languages';
import {applyTheme, getStoredTheme} from './lib/theme';
import {router} from './router';

// install the built-in labels so component text (upload, pagination, ...) is not a raw key
StdHxLanguages.install('en', HxI18NDefaults);
StdHxLanguages.install('fr', HxFrDefaults);
StdHxLanguages.install('zh-CN', HxZhCnDefaults);

// pick the language from the hash before the first render, so demos do not flash English
const hashPath = window.location.hash.replace(/^#/, '') || '/';
HxLanguageContext.switchTo(languageFromPath(hashPath) ?? detectLanguage());

// apply the saved theme before the first render so the chrome never flashes light
applyTheme(getStoredTheme());

createRoot(document.getElementById('root')!).render(
	<RouterProvider router={router}/>
);
