import {Link, useLoaderData, useLocation} from 'react-router';
import {useEffect, useState} from 'react';
import {resolvePage, type PageEntry} from '../lib/content';
import {getNavAreas} from '../nav';
import {getDocsStrings} from '../lib/i18n';
import {DOCS_LANGUAGES} from '../lib/languages';
import {Demo} from './demo';

interface Heading {
	id: string;
	text: string;
	level: number;
}

const languagePrefixes = DOCS_LANGUAGES.map(language => `/${language.code}/`);

const flattenNavOrder = (lang: string): string[] => getNavAreas(lang)
	.flatMap(area => area.groups.flatMap(group => group.slugs.map(slug => `${lang}/${area.area}/${slug}`)))
	.filter(id => resolvePage(id) != null);

export const PageView = () => {
	const {entry} = useLoaderData() as {entry: PageEntry};
	const location = useLocation();
	const [modules, setModules] = useState<Array<(props: any) => any> | null>(null);
	const [headings, setHeadings] = useState<Heading[]>([]);
	const lang = entry.lang;
	const strings = getDocsStrings(lang);

	useEffect(() => {
		let alive = true;
		setModules(null);
		document.title = `${entry.meta.title} - hx`;
		void Promise.all(entry.sections.map(section => section.load())).then(loaded => {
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

	// Hash routing keeps the route in the hash, so inner anchors are scrolled
	// imperatively instead of letting the browser replace the route hash.
	useEffect(() => {
		if (location.hash === '') {
			return;
		}
		const timer = window.setTimeout(() => {
			document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
		}, 80);
		return () => window.clearTimeout(timer);
	}, [location.hash, modules]);

	const order = flattenNavOrder(lang);
	const index = order.indexOf(entry.id);
	const prev = index > 0 ? resolvePage(order[index - 1]) : undefined;
	const next = index >= 0 && index < order.length - 1 ? resolvePage(order[index + 1]) : undefined;

	const mdxComponents = {
		// internal doc links stay language-neutral in the content; prefix the current
		// language here. External links and anchors are untouched.
		a: ({href, children, ...rest}: any) => {
			if (href?.startsWith('#')) {
				return <a
					href={href}
					onClick={event => {
						event.preventDefault();
						document.getElementById(decodeURIComponent(href.slice(1)))?.scrollIntoView();
					}}
					{...rest}
				>{children}</a>;
			}
			const localized = href?.startsWith('/') && !href.startsWith('/#')
				&& !languagePrefixes.some(prefix => href.startsWith(prefix))
				? `/${lang}${href}`
				: href;
			return localized?.startsWith('/')
				? <Link to={localized} {...rest}>{children}</Link>
				: <a href={localized} {...rest}>{children}</a>;
		},
		table: (props: any) => (
			<div className="table-scroll">
				<table {...props}/>
			</div>
		),
		Demo: (props: {id: string; frame?: boolean}) => <Demo pageId={entry.id} id={props.id} frame={props.frame}/>
	};

	return (
		<div className="doc-layout">
			<article className="doc-page">
				{entry.translated === false && <div className="doc-notice">{strings.untranslated}</div>}
				{modules == null ? (
					<div className="doc-loading">{strings.loading}</div>
				) : modules.map((Content, position) => (
					<Content key={`${entry.id}-${position}`} components={mdxComponents}/>
				))}
				{modules != null && (
					<footer className="doc-footer">
						{prev != null ? (
							<Link className="pager prev" to={`/${prev.id}`}>
								<span className="pager-label">{strings.previous}</span>
								<span className="pager-title">{prev.meta.title}</span>
							</Link>
						) : <span/>}
						{next != null ? (
							<Link className="pager next" to={`/${next.id}`}>
								<span className="pager-label">{strings.next}</span>
								<span className="pager-title">{next.meta.title}</span>
							</Link>
						) : null}
					</footer>
				)}
			</article>
			{headings.length > 0 && (
				<aside className="doc-toc">
					<div className="toc-heading">{strings.onThisPage}</div>
					{headings.map(heading => (
						<button
							type="button"
							key={heading.id}
							className={`toc-link l${heading.level}`}
							onClick={() => document.getElementById(heading.id)?.scrollIntoView()}
						>{heading.text}</button>
					))}
				</aside>
			)}
		</div>
	);
};
