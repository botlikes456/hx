import type {DocsLocale} from './types';
import {locale as ja} from './ja';
import {locale as ko} from './ko';
import {locale as es} from './es';
import {locale as pt} from './pt';
import {locale as de} from './de';
import {locale as ru} from './ru';
import {locale as it} from './it';
import {locale as nl} from './nl';
import {locale as vi} from './vi';
import {locale as id} from './id';
import {locale as th} from './th';
import {locale as ar} from './ar';
import {locale as ms} from './ms';

export const DOCS_LOCALES: Record<string, DocsLocale> = {
	ja,
	ko,
	es,
	pt,
	de,
	ru,
	it,
	nl,
	vi,
	id,
	th,
	ar,
	ms
};
