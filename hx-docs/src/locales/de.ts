import type {DocsLocale} from './types';

export const locale: DocsLocale = {
	docsStrings: {
		searchTrigger: 'Suchen…',
		searchPlaceholder: 'Dokumentation durchsuchen…',
		searchEmpty: 'Tippen, um die Dokumentation zu durchsuchen.',
		searchNoResults: 'Keine Ergebnisse.',
		loading: 'Wird geladen…',
		previous: 'Zurück',
		next: 'Weiter',
		onThisPage: 'Auf dieser Seite',
		themeLabels: {
			light: 'Hell', dark: 'Dunkel', fresh: 'Minze',
			terminal: 'Terminal', ink: 'Tinte', vaporwave: 'Vaporwave',
			hawaii: 'Hawaii', bering: 'Beringmeer', sahara: 'Sahara', mars: 'Mars', m78: 'M78-Nebel',
			'chu-lacquer': 'Chu-Lack'
		},
		themeLabel: 'Farbschema',
		versionLabel: 'Dokumentationsversion',
		languageLabel: 'Dokumentationssprache',
		menuLabel: 'Menü',
		closeLabel: 'Schließen',
		untranslated: 'Diese Seite ist noch nicht übersetzt; englische Version wird angezeigt.',
		demoSource: 'Quellcode',
		demoHideSource: 'Quellcode ausblenden',
		demoCopy: 'Kopieren',
		demoCopied: 'Kopiert!',
		demoLoading: 'Demo wird geladen…',
		demoMissing: id => `Demo „${id}“ nicht gefunden.`
	},
	nav: {
		areas: {
			concepts: 'Konzepte',
			data: '@hxbl/data',
			page: '@hxbl/page',
			components: '@hxbl/components',
			blog: 'Blog',
			changelog: 'Änderungsprotokoll'
		},
		groups: {
			Concepts: 'Konzepte',
			'@hxbl/data': '@hxbl/data',
			Overview: 'Übersicht',
			Patterns: 'Muster',
			Styling: 'Gestaltung',
			Form: 'Formulare',
			Layout: 'Layout',
			Display: 'Anzeige',
			Overlay: 'Overlays',
			Structure: 'Struktur',
			Ecosystem: 'Ökosystem',
			Development: 'Entwicklung',
			Blog: 'Blog',
			Releases: 'Veröffentlichungen'
		}
	},
	componentDefaults: {
		HxCommon: {
			OkButton: 'OK',
			SaveButton: 'Speichern',
			SubmitButton: 'Absenden',
			ApplyButton: 'Anwenden',
			CancelButton: 'Abbrechen',
			DiscardButton: 'Verwerfen',
			CloseButton: 'Schließen',
			DismissButton: 'Ignorieren',
			YesButton: 'Ja',
			NoButton: 'Nein',
			ClearButton: 'Leeren',

			SortAsc: 'Aufsteigend',
			SortDesc: 'Absteigend',

			InputPlaceholder: 'Hier eingeben…',

			SelectPlaceholder: 'Bitte auswählen…',
			SelectFilterPlaceholder: 'Filtern…',
			SelectOptionsOnLoad: 'Optionen werden geladen…',
			SelectNoOptions: 'Keine Optionen',
			SelectOptionNotFound: 'Option nicht gefunden',

			DtpPlaceholder: 'Auswählen…',
			DtpTodayButton: 'Heute',
			DtpNowButton: 'Jetzt',
			DtpStartOfDayButton: 'Tagesbeginn',
			DtpNoonOfDayButton: 'Mittag',
			DtpEndOfDayButton: 'Tagesende',

			TableNoData: 'Keine Daten.',
			TableFuzzyPlaceholder: '„a b,c“ bedeutet „a oder (b und c)“, Eingabetaste zum Suchen.',
			TableNoSortColumn: 'Keine sortierte Spalte',
			TableAddToSort: 'Zum Sortieren auswählen',
			TableNoMoreSortColumn: 'Keine weitere Spalte',
			TableFilterMatch: 'entspricht',
			TableFilterNotMatch: 'entspricht nicht',
			TableFilterBetween: 'zwischen',
			TableFilterNotBetween: 'nicht zwischen',
			TableNoFilterColumn: 'Keine gefilterte Spalte',
			TableFilterMatchPlaceholder: '„a b,c“ bedeutet „a oder (b und c)“',
			TableAddToFilter: 'Zum Filtern auswählen',
			TableNoMoreFilterColumn: 'Keine weitere Spalte',
			TableClearCriteria: 'Alles löschen',
			TableAddInlineRow: 'Hinzufügen',
			TableRemoveSelectedRows: 'Auswahl entfernen',
			TableRemoveRenderedRows: 'Angezeigte Zeilen entfernen',
			TableRemoveAllRows: 'Alle entfernen',

			OfTotalPages: '/',
			PerPage: '/ Seite',
			TotalItems1: 'Insgesamt',
			TotalItems2: 'Einträge',
			TotalComma: ',',

			ButtonUpload: 'Hochladen',
			GalleryUpload: 'Hochladen',
			DndUpload: 'Klicken Sie oder ziehen Sie eine Datei hierher, um sie hochzuladen',
			UploadOverMaxSize: 'Maximale Dateigröße überschritten.',
			UploadOverMaxCount: 'Maximale Anzahl an Dateien überschritten; ignoriert.',
			UploadNotAcceptable: 'Dateityp nicht akzeptiert.',
			UploadReadFileError: 'Datei konnte nicht gelesen werden; ignoriert.',
			UploadError: 'Hochladen fehlgeschlagen.'
		}
	}
};
