import {HxButton} from '@hxbl/components';
import {useEffect, useState} from 'react';
import {getDemo} from '../lib/content';
import {getDocsStrings} from '../lib/i18n';

export const Demo = ({pageId, id}: {pageId: string; id: string}) => {
	const strings = getDocsStrings(pageId.split('/')[0]);
	const demo = getDemo(pageId, id);
	const [Comp, setComp] = useState<(() => JSX.Element) | null>(null);
	const [showSource, setShowSource] = useState(false);
	const [copied, setCopied] = useState(false);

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
			<div className="demo-preview">
				{Comp != null ? <Comp/> : <div className="demo-loading">{strings.demoLoading}</div>}
			</div>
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
