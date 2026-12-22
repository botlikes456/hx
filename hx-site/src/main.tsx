import {createRoot} from 'react-dom/client';
import {HxI18NDefaults, StdHxLanguages} from '@hxbl/components';
import '@hxbl/components/hx-components.css';
import '@fontsource-variable/inter-tight/index.css';
import '@fontsource/jetbrains-mono/latin-400.css';
import '@fontsource/jetbrains-mono/latin-500.css';
import './styles/site.css';
import {App} from './App';
import {HxZhCnDefaults} from './lib/hx-zh-cn';

StdHxLanguages.install('en', HxI18NDefaults);
StdHxLanguages.install('zh-CN', HxZhCnDefaults);

createRoot(document.getElementById('root')!).render(<App />);
