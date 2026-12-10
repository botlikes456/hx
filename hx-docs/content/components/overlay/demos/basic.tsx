import {useRef} from 'react';
import {ERO} from '@hxbl/data';
import {HxButton, HxDialog, HxLabel, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	const handle = useRef<Parameters<ReturnType<typeof useHxOverlay>['hide']>[0] | null>(null);
	return <>
		<HxButton text="Open dialog" onClick={() => {
			overlay.show('demo-dialog', model, instance => {
				handle.current = instance;
			});
		}}/>
		<HxDialog id="demo-dialog" width="sm" hideOnClickBackdrop hideOnEscape>
			<div style={{display: 'flex', flexDirection: 'column', gap: 12, padding: 20}}>
				<HxLabel text="Dialog content"/>
				<HxButton text="Close" onClick={() => {
					handle.current && overlay.hide(handle.current, () => void 0);
				}}/>
			</div>
		</HxDialog>
	</>;
};
