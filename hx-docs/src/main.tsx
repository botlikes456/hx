import {createRoot} from 'react-dom/client';
import {createBrowserRouter, RouterProvider} from 'react-router';
import '@hxbl/components/hx-components.css';
import './styles/site.css';
import {App} from './App';
import {router} from './router';

createRoot(document.getElementById('root')!).render(
	<RouterProvider router={router}/>
);
