import {useRef} from 'react';
import {HxButton, HxFlex, HxPopupProvider, usePopupVisibleRef} from '@hxbl/components';

const MenuTrigger = () => {
	const triggerRef = useRef<HTMLDivElement>(null);
	const {visibleRef} = usePopupVisibleRef({elementRef: triggerRef});
	return (
		<div ref={triggerRef} style={{display: 'inline-flex'}}>
			<HxButton text="Open menu" onClick={() => visibleRef.current.show(false, {position: 'bottom'})}/>
		</div>
	);
};

export default () => (
	<HxPopupProvider sameWidthAtMinimum trigger={<MenuTrigger/>}>
		<HxFlex direction="dir-y" gapY="xs">
			<HxButton text="Edit" variant="ghost"/>
			<HxButton text="Delete" variant="ghost" color="danger"/>
		</HxFlex>
	</HxPopupProvider>
);
