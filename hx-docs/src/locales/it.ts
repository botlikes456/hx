import type {DocsLocale} from './types';

export const locale: DocsLocale = {
	docsStrings: {
		searchTrigger: 'Cerca…',
		searchPlaceholder: 'Cerca nella documentazione…',
		searchEmpty: 'Digita per cercare nella documentazione.',
		searchNoResults: 'Nessun risultato.',
		loading: 'Caricamento…',
		previous: 'Precedente',
		next: 'Successivo',
		onThisPage: 'In questa pagina',
		themeLabels: {
			light: 'Chiaro', dark: 'Scuro', fresh: 'Menta',
			terminal: 'Terminal', ink: 'Inchiostro', vaporwave: 'Vaporwave',
			hawaii: 'Hawaii', bering: 'Mare di Bering', sahara: 'Sahara', mars: 'Marte', m78: 'Nebulosa M78',
			'chu-lacquer': 'Lacca Chu'
		},
		themeLabel: 'Tema di colore',
		versionLabel: 'Versione della documentazione',
		languageLabel: 'Lingua della documentazione',
		menuLabel: 'Menu',
		closeLabel: 'Chiudi',
		untranslated: "Questa pagina non è ancora tradotta; viene mostrato l'inglese.",
		demoSource: 'Sorgente',
		demoHideSource: 'Nascondi sorgente',
		demoCopy: 'Copia',
		demoCopied: 'Copiato!',
		demoLoading: 'Caricamento della demo…',
		demoMissing: id => `Demo "${id}" non trovata.`
	},
	nav: {
		areas: {
			concepts: 'Concetti',
			data: '@hxbl/data',
			page: '@hxbl/page',
			components: '@hxbl/components',
			blog: 'Blog',
			changelog: 'Cronologia'
		},
		groups: {
			Concepts: 'Concetti',
			'@hxbl/data': '@hxbl/data',
			Overview: 'Panoramica',
			Patterns: 'Pattern',
			Styling: 'Stile',
			Form: 'Moduli',
			Layout: 'Layout',
			Display: 'Visualizzazione',
			Overlay: 'Overlay',
			Structure: 'Struttura',
			Ecosystem: 'Ecosistema',
			Development: 'Sviluppo',
			Blog: 'Blog',
			Releases: 'Rilasci'
		}
	},
	componentDefaults: {
		HxCommon: {
			OkButton: 'OK',
			SaveButton: 'Salva',
			SubmitButton: 'Invia',
			ApplyButton: 'Applica',
			CancelButton: 'Annulla',
			DiscardButton: 'Scarta',
			CloseButton: 'Chiudi',
			DismissButton: 'Ignora',
			YesButton: 'Sì',
			NoButton: 'No',
			ClearButton: 'Cancella',

			SortAsc: 'Crescente',
			SortDesc: 'Decrescente',

			InputPlaceholder: 'Digita qui…',

			SelectPlaceholder: 'Seleziona…',
			SelectFilterPlaceholder: 'Filtra…',
			SelectOptionsOnLoad: 'Caricamento delle opzioni…',
			SelectNoOptions: 'Nessuna opzione',
			SelectOptionNotFound: 'Opzione non trovata',

			DtpPlaceholder: 'Seleziona…',
			DtpTodayButton: 'Oggi',
			DtpNowButton: 'Adesso',
			DtpStartOfDayButton: 'Inizio',
			DtpNoonOfDayButton: 'Mezzogiorno',
			DtpEndOfDayButton: 'Fine',

			TableNoData: 'Nessun dato.',
			TableFuzzyPlaceholder: '«a b,c» significa «a oppure (b e c)», Invio per cercare.',
			TableNoSortColumn: 'Nessuna colonna ordinata',
			TableAddToSort: 'Scegli per ordinare',
			TableNoMoreSortColumn: "Nessun'altra colonna",
			TableFilterMatch: 'corrisponde',
			TableFilterNotMatch: 'non corrisponde',
			TableFilterBetween: 'tra',
			TableFilterNotBetween: 'non tra',
			TableNoFilterColumn: 'Nessuna colonna filtrata',
			TableFilterMatchPlaceholder: '«a b,c» significa «a oppure (b e c)»',
			TableAddToFilter: 'Scegli per filtrare',
			TableNoMoreFilterColumn: "Nessun'altra colonna",
			TableClearCriteria: 'Cancella tutto',
			TableAddInlineRow: 'Aggiungi',
			TableRemoveSelectedRows: 'Rimuovi selezionati',
			TableRemoveRenderedRows: 'Rimuovi righe visualizzate',
			TableRemoveAllRows: 'Rimuovi tutto',

			OfTotalPages: '/',
			PerPage: '/ pagina',
			TotalItems1: 'Totale',
			TotalItems2: 'elementi',
			TotalComma: ',',

			ButtonUpload: 'Carica',
			GalleryUpload: 'Carica',
			DndUpload: 'Fai clic o trascina un file qui per caricarlo',
			UploadOverMaxSize: 'Dimensione massima del file superata.',
			UploadOverMaxCount: 'Numero massimo di file superato, ignorato.',
			UploadNotAcceptable: 'Tipo di file non accettato.',
			UploadReadFileError: 'Lettura del file non riuscita, ignorato.',
			UploadError: 'Caricamento non riuscito.'
		}
	}
};
