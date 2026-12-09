import {Link, useLoaderData} from 'react-router';
import {useEffect, useState} from 'react';
import {resolvePage, type PageEntry} from '../lib/content';
import {navAreas} from '../nav';
import {Demo} from './Demo';

interface Heading {
	id: string;
	text: string;
	level: number;
}

const flattenNavOrder = (): string[] => navAreas
	.flatMap(area => area.groups.flatMap(group => group.slugs.map(slug => `${area.area}/${slug}`)))
	.filter(id => resolvePage(id) != null);

export const PageView = () => {
	const {entry} = useLoaderData() as {entry: PageEntry};
	const [modules, setModules] = useState<Array<(props: any) => any> | null>(null);
	const [headings, setHeadings] = useState<Heading[]>([]);

	useEffect(() => {
		let alive = true;
		setModules(null);
		document.title = `${entry.meta.title} - hx`;
		Promise.all(entry.sections.map(section => section.load())).then(loaded => {
			if (alive) {
				// section modules are namespaces {default: MDXContent, source, frontmatter}
				setModules(loaded.map(module => module.default));
			}
		});
		return () => {
			alive = false;
		};
	}, [entry]);

	useEffect(() => {
		if (modules == null) {
			return;
		}
		// collect the outline after MDX content has mounted
		const timer = window.setTimeout(() => {
			const nodes = document.querySelectorAll('.doc-page h2[id], .doc-page h3[id]');
			setHeadings([...nodes].map(node => ({
				id: node.id,
				text: node.textContent ?? '',
				level: node.tagName === 'H2' ? 2 : 3
			})));
		}, 60);
		return () => window.clearTimeout(timer);
	}, [modules, entry]);

	const order = flattenNavOrder();
	const index = order.indexOf(entry.id);
	const prev = index > 0 ? resolvePage(order[index - 1]) : undefined;
	const next = index >= 0 && index < order.length - 1 ? resolvePage(order[index + 1]) : undefined;

	const mdxComponents = {
		// internal doc links (/area/page) go through the router; anchors and external links stay native
		a: ({href, children, ...rest}: any) => (
			href?.startsWith('/') && !href.startsWith('/#')
				? <Link to={href} {...rest}>{children}</Link>
				: <a href={href} {...rest}>{children}</a>
		),
		Demo: (props: {id: string}) => <Demo pageId={entry.id} id={props.id}/>
	};

	return (
		<div className="doc-layout">
			<article className="doc-page">
				{modules == null ? (
					<div className="doc-loading">Loading…</div>
				) : modules.map((Content, position) => (
					<Content key={`${entry.id}-${position}`} components={mdxComponents}/>
				))}
				{modules != null && (
					<footer className="doc-footer">
						{prev != null ? (
							<Link className="pager prev" to={`/${prev.id}`}>
								<span className="pager-label">Previous</span>
								<span className="pager-title">{prev.meta.title}</span>
							</Link>
						) : <span/>}
						{next != null ? (
							<Link className="pager next" to={`/${next.id}`}>
								<span className="pager-label">Next</span>
								<span className="pager-title">{next.meta.title}</span>
							</Link>
						) : null}
					</footer>
				)}
			</article>
			{headings.length > 0 && (
				<aside className="doc-toc">
					<div className="toc-heading">On this page</div>
					{headings.map(heading => (
						<a key={heading.id} href={`#${heading.id}`} className={`toc-link l${heading.level}`}>{heading.text}</a>
					))}
				</aside>
			)}
		</div>
	);
};
