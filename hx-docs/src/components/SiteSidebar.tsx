import {NavLink, useParams} from 'react-router';
import {getNavAreas} from '../nav';
import {resolvePage} from '../lib/content';
import {DEFAULT_LANGUAGE} from '../lib/languages';

export const SiteSidebar = () => {
	const {lang = DEFAULT_LANGUAGE, area} = useParams();
	const activeArea = getNavAreas(lang).find(candidate => candidate.area === area);

	return (
		<aside className="site-sidebar">
			{activeArea?.groups.map(group => {
				const pages = group.slugs.map(slug => resolvePage(`${lang}/${activeArea.area}/${slug}`)).filter(entry => entry != null);
				if (pages.length === 0) {
					return null;
				}
				return (
					<div key={group.label} className="nav-group">
						<div className="nav-group-label">{group.label}</div>
						{pages.map(entry => (
							<NavLink
								key={entry!.id}
								to={`/${entry!.id}`}
								className={({isActive}) => `nav-link${isActive ? ' active' : ''}`}
							>
								{entry!.meta.title}
							</NavLink>
						))}
					</div>
				);
			})}
		</aside>
	);
};
