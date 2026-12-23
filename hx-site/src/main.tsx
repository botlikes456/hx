import {createRoot} from 'react-dom/client';
import {HxI18NDefaults, StdHxLanguages} from '@hxbl/components';
import '@hxbl/components/hx-components.css';
import '@fontsource-variable/inter-tight/index.css';
import '@fontsource/jetbrains-mono/latin-400.css';
import '@fontsource/jetbrains-mono/latin-500.css';
import './styles/site.css';
import {App} from './app';
import {HxZhCnDefaults} from './lib/hx-zh-cn';
import {SITE_LOCALES} from './locales';

StdHxLanguages.install('en', HxI18NDefaults);
StdHxLanguages.install('zh-CN', HxZhCnDefaults);
for (const [code, locale] of Object.entries(SITE_LOCALES)) {
	StdHxLanguages.install(code, locale.componentDefaults);
}

createRoot(document.getElementById('root')!).render(<App />);
