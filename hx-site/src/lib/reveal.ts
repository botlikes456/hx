import type {CSSProperties} from 'react';

export const revealStyle = (delay = 0): CSSProperties => {
	return {'--reveal-delay': `${delay}ms`} as CSSProperties;
};
