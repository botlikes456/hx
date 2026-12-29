import {HxButton, HxLanguageContext, HxRoot} from '@hxbl/components';
import {useEffect, useState} from 'react';
import {useParams} from 'react-router';
import {getDemo} from '../lib/content';
import {getDocsStrings} from '../lib/i18n';
import {getLanguageInfo} from '../lib/languages';

const useDemoComponent = (pageId: string, id: string) => {
	const [Comp, setComp] = useState<(() => JSX.Element) | null>(null);
	const demo = getDemo(pageId, id);
	useEffect(() => {
		let alive = true;
		setComp(null);
		void demo?.load().then(module => {
			if (alive) {
				setComp(() => module.default);
			}
		});
		return () => {
			alive = false;
		};
	}, [demo]);
	return {demo, Comp};
};

const frameSource = (pageId: string, id: string): string => {
	const [lang, area, ...rest] = pageId.split('/');
	return `${import.meta.env.BASE_URL}#/${lang}/frame/${area}/${rest.join('/')}/${id}`;
};

export const Demo = ({pageId, id, frame = false}: {pageId: string; id: string; frame?: boolean}) => {
	const strings = getDocsStrings(pageId.split('/')[0]);
	const {demo} = useDemoComponent(pageId, id);
	const [showSource, setShowSource] = useState(false);
	const [copied, setCopied] = useState(false);

	if (demo == null) {
		return <div className="demo-missing">{strings.demoMissing(id)}</div>;
	}

	const copy = () => {
		void navigator.clipboard.writeText(demo.raw).then(() => {
			setCopied(true);
			window.setTimeout(() => setCopied(false), 1200);
		});
	};

	return (
		<div className="demo-card">
			{frame ? (
				<div className="demo-preview demo-preview-frame">
					<iframe className="demo-frame" title={id} src={frameSource(pageId, id)}/>
				</div>
			) : (
				<DemoPreview pageId={pageId} id={id}/>
			)}
			<div className="demo-bar">
				<HxButton variant="ghost" text={showSource ? strings.demoHideSource : strings.demoSource} onClick={() => setShowSource(value => !value)}/>
				<HxButton variant="ghost" text={copied ? strings.demoCopied : strings.demoCopy} onClick={copy}/>
			</div>
			{showSource && (
				// Trusted build-time HTML: the ?source plugin feeds repo-owned demo files
				// through shiki, which escapes the code before emitting its span markup.
				<div className="demo-source" dangerouslySetInnerHTML={{__html: demo.html}}/>
			)}
		</div>
	);
};

const DemoPreview = ({pageId, id}: {pageId: string; id: string}) => {
	const {Comp} = useDemoComponent(pageId, id);
	const strings = getDocsStrings(pageId.split('/')[0]);
	return (
		<div className="demo-preview">
			{Comp != null ? <Comp/> : <div className="demo-loading">{strings.demoLoading}</div>}
		</div>
	);
};

export const DemoFrame = () => {
	const params = useParams();
	const lang = params.lang ?? 'en';
	const pageId = `${lang}/${params.area ?? ''}/${params.page ?? ''}`;
	const id = params.demoId ?? '';
	const {Comp} = useDemoComponent(pageId, id);
	const strings = getDocsStrings(lang);

	useEffect(() => {
		const info = getLanguageInfo(lang);
		document.documentElement.lang = lang;
		document.documentElement.dir = info?.dir ?? 'ltr';
		HxLanguageContext.switchTo(lang);
	}, [lang]);

	return (
		<HxRoot>
			<div className="demo-frame-body">
				{Comp != null ? <Comp/> : <div className="demo-loading">{strings.demoLoading}</div>}
			</div>
		</HxRoot>
	);
};
