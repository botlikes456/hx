import type {DocsLocale} from './types';

export const locale: DocsLocale = {
	docsStrings: {
		searchTrigger: 'Zoeken…',
		searchPlaceholder: 'Zoek in de documentatie…',
		searchEmpty: 'Typ om de documentatie te doorzoeken.',
		searchNoResults: 'Geen resultaten.',
		loading: 'Laden…',
		previous: 'Vorige',
		next: 'Volgende',
		onThisPage: 'Op deze pagina',
		themeLabels: {
			light: 'Licht', dark: 'Donker', fresh: 'Mint',
			terminal: 'Terminal', ink: 'Inkt', vaporwave: 'Vaporwave',
			hawaii: 'Hawaï', bering: 'Beringzee', sahara: 'Sahara', mars: 'Mars', m78: 'M78-nevel',
			'chu-lacquer': 'Chu-lakwerk'
		},
		themeLabel: 'Kleurthema',
		versionLabel: 'Documentatieversie',
		languageLabel: 'Documentatietaal',
		menuLabel: 'Menu',
		closeLabel: 'Sluiten',
		untranslated: 'Deze pagina is nog niet vertaald; Engels wordt getoond.',
		demoSource: 'Bron',
		demoHideSource: 'Bron verbergen',
		demoCopy: 'Kopiëren',
		demoCopied: 'Gekopieerd!',
		demoLoading: 'Demo laden…',
		demoMissing: id => `Demo "${id}" niet gevonden.`
	},
	nav: {
		areas: {
			concepts: 'Concepten',
			data: '@hxbl/data',
			page: '@hxbl/page',
			components: '@hxbl/components',
			blog: 'Blog',
			changelog: 'Wijzigingslog'
		},
		groups: {
			Concepts: 'Concepten',
			'@hxbl/data': '@hxbl/data',
			Overview: 'Overzicht',
			Patterns: 'Patronen',
			Styling: 'Opmaak',
			Form: 'Formulieren',
			Layout: 'Indeling',
			Display: 'Weergave',
			Overlay: 'Overlays',
			Structure: 'Structuur',
			Ecosystem: 'Ecosysteem',
			Development: 'Ontwikkeling',
			Blog: 'Blog',
			Releases: 'Releases'
		}
	},
	componentDefaults: {
		HxCommon: {
			OkButton: 'OK',
			SaveButton: 'Opslaan',
			SubmitButton: 'Verzenden',
			ApplyButton: 'Toepassen',
			CancelButton: 'Annuleren',
			DiscardButton: 'Verwerpen',
			CloseButton: 'Sluiten',
			DismissButton: 'Negeren',
			YesButton: 'Ja',
			NoButton: 'Nee',
			ClearButton: 'Wissen',

			SortAsc: 'Oplopend',
			SortDesc: 'Aflopend',

			InputPlaceholder: 'Typ hier…',

			SelectPlaceholder: 'Selecteer…',
			SelectFilterPlaceholder: 'Filteren…',
			SelectOptionsOnLoad: 'Opties laden…',
			SelectNoOptions: 'Geen opties',
			SelectOptionNotFound: 'Optie niet gevonden',

			DtpPlaceholder: 'Kiezen…',
			DtpTodayButton: 'Vandaag',
			DtpNowButton: 'Nu',
			DtpStartOfDayButton: 'Begin',
			DtpNoonOfDayButton: 'Middag',
			DtpEndOfDayButton: 'Einde',

			TableNoData: 'Geen gegevens.',
			TableFuzzyPlaceholder: '"a b,c" betekent "a of (b en c)", Enter om te zoeken.',
			TableNoSortColumn: 'Geen gesorteerde kolom',
			TableAddToSort: 'Kies om te sorteren',
			TableNoMoreSortColumn: 'Geen kolommen meer',
			TableFilterMatch: 'komt overeen',
			TableFilterNotMatch: 'komt niet overeen',
			TableFilterBetween: 'tussen',
			TableFilterNotBetween: 'niet tussen',
			TableNoFilterColumn: 'Geen gefilterde kolom',
			TableFilterMatchPlaceholder: '"a b,c" betekent "a of (b en c)"',
			TableAddToFilter: 'Kies om te filteren',
			TableNoMoreFilterColumn: 'Geen kolommen meer',
			TableClearCriteria: 'Alles wissen',
			TableAddInlineRow: 'Toevoegen',
			TableRemoveSelectedRows: 'Selectie verwijderen',
			TableRemoveRenderedRows: 'Getoonde rijen verwijderen',
			TableRemoveAllRows: 'Alles verwijderen',

			OfTotalPages: '/',
			PerPage: '/ pagina',
			TotalItems1: 'Totaal',
			TotalItems2: 'items',
			TotalComma: ',',

			ButtonUpload: 'Uploaden',
			GalleryUpload: 'Uploaden',
			DndUpload: 'Klik of sleep een bestand hierheen om te uploaden',
			UploadOverMaxSize: 'Maximale bestandsgrootte overschreden.',
			UploadOverMaxCount: 'Maximaal aantal bestanden overschreden, genegeerd.',
			UploadNotAcceptable: 'Bestandstype niet geaccepteerd.',
			UploadReadFileError: 'Bestand lezen mislukt, genegeerd.',
			UploadError: 'Uploaden mislukt.'
		}
	}
};
