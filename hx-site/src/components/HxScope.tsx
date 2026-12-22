import {HxRoot} from '@hxbl/components';
import type {ReactNode} from 'react';

export const HxScope = ({children}: {children: ReactNode}) => {
	return (
		<HxRoot resetHtmlStyles={false} resetBodyStyles={false}>
			{children}
		</HxRoot>
	);
};
