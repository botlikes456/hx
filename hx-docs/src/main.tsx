import {createRoot} from 'react-dom/client';
import {RouterProvider} from 'react-router';
import {HxI18NDefaults, HxLanguageContext, StdHxLanguages} from '@hxbl/components';
import '@hxbl/components/hx-components.css';
import '@fontsource/jetbrains-mono/latin-400.css';
import '@fontsource/jetbrains-mono/latin-500.css';
import '@fontsource/jetbrains-mono/latin-700.css';
import '@fontsource/share-tech-mono/latin-400.css';
import '@fontsource/vt323/latin-400.css';
import '@fontsource/jost/latin-400.css';
import '@fontsource/jost/latin-600.css';
import '@fontsource/chakra-petch/latin-400.css';
import '@fontsource/chakra-petch/latin-600.css';
import '@fontsource/orbitron/latin-500.css';
import '@fontsource/orbitron/latin-700.css';
import '@fontsource/zcool-xiaowei/chinese-simplified-400.css';
import '@fontsource/zcool-qingke-huangyou/chinese-simplified-400.css';
import './styles/site.css';
import {HxFrDefaults} from './lib/hx-fr';
import {HxLzhDefaults} from './lib/hx-lzh';
import {HxZhCnDefaults} from './lib/hx-zh-cn';
import {DOCS_LOCALES} from './locales';
import {detectLanguage, languageFromPath} from './lib/languages';
import {CHU_LANGUAGE, CHU_THEME, applyTheme, getStoredTheme, themeForLanguage} from './lib/theme';
import {router} from './router';

// install the built-in labels so component text (upload, pagination, ...) is not a raw key
StdHxLanguages.install('en', HxI18NDefaults);
StdHxLanguages.install('fr', HxFrDefaults);
StdHxLanguages.install('zh-CN', HxZhCnDefaults);
StdHxLanguages.install('lzh', HxLzhDefaults);
for (const [code, locale] of Object.entries(DOCS_LOCALES)) {
	StdHxLanguages.install(code, locale.componentDefaults);
}

// pick the language from the hash before the first render, so demos do not flash English
const hashPath = window.location.hash.replace(/^#/, '') || '/';
const initialLang = languageFromPath(hashPath) ?? detectLanguage();
HxLanguageContext.switchTo(initialLang);

// apply the saved theme before the first render so the chrome never flashes light
// lzh always opens in Chu Lacquer
const initialTheme = initialLang === CHU_LANGUAGE ? CHU_THEME : themeForLanguage(getStoredTheme(), initialLang);
applyTheme(initialTheme);

createRoot(document.getElementById('root')!).render(
	<RouterProvider router={router}/>
);
