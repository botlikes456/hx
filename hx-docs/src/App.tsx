import {HxRoot} from '@hxbl/components';
import {Outlet, useLocation} from 'react-router';
import {useEffect} from 'react';
import {SiteHeader} from './components/SiteHeader';
import {SiteSidebar} from './components/SiteSidebar';

export const App = () => {
	const location = useLocation();

	useEffect(() => {
		window.scrollTo({top: 0});
	}, [location.pathname]);

	return (
		<HxRoot>
			<div className="site">
				<SiteHeader/>
				<div className="shell">
					<SiteSidebar/>
					<main className="doc-main">
						<Outlet/>
					</main>
				</div>
			</div>
		</HxRoot>
	);
};
