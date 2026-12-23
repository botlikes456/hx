import type {DocsLocale} from './types';

export const locale: DocsLocale = {
	docsStrings: {
		searchTrigger: 'Buscar…',
		searchPlaceholder: 'Buscar en la documentación…',
		searchEmpty: 'Escribe para buscar en la documentación.',
		searchNoResults: 'Sin resultados.',
		loading: 'Cargando…',
		previous: 'Anterior',
		next: 'Siguiente',
		onThisPage: 'En esta página',
		themeLabels: {
			light: 'Claro', dark: 'Oscuro', fresh: 'Menta',
			terminal: 'Terminal', ink: 'Tinta', vaporwave: 'Vaporwave',
			hawaii: 'Hawái', bering: 'Mar de Bering', sahara: 'Sáhara', mars: 'Marte', m78: 'Nebulosa M78',
			'chu-lacquer': 'Laca de Chu'
		},
		themeLabel: 'Tema de color',
		versionLabel: 'Versión de la documentación',
		languageLabel: 'Idioma de la documentación',
		menuLabel: 'Menú',
		closeLabel: 'Cerrar',
		untranslated: 'Esta página aún no está traducida; se muestra en inglés.',
		demoSource: 'Código fuente',
		demoHideSource: 'Ocultar código fuente',
		demoCopy: 'Copiar',
		demoCopied: '¡Copiado!',
		demoLoading: 'Cargando demostración…',
		demoMissing: id => `No se encontró la demostración "${id}".`
	},
	nav: {
		areas: {
			concepts: 'Conceptos',
			data: '@hxbl/data',
			page: '@hxbl/page',
			components: '@hxbl/components',
			blog: 'Blog',
			changelog: 'Registro de cambios'
		},
		groups: {
			Concepts: 'Conceptos',
			'@hxbl/data': '@hxbl/data',
			Overview: 'Descripción general',
			Patterns: 'Patrones',
			Styling: 'Estilos',
			Form: 'Formularios',
			Layout: 'Maquetación',
			Display: 'Visualización',
			Overlay: 'Superposiciones',
			Structure: 'Estructura',
			Ecosystem: 'Ecosistema',
			Development: 'Desarrollo',
			Blog: 'Blog',
			Releases: 'Versiones'
		}
	},
	componentDefaults: {
		HxCommon: {
			OkButton: 'Aceptar',
			SaveButton: 'Guardar',
			SubmitButton: 'Enviar',
			ApplyButton: 'Aplicar',
			CancelButton: 'Cancelar',
			DiscardButton: 'Descartar',
			CloseButton: 'Cerrar',
			DismissButton: 'Ignorar',
			YesButton: 'Sí',
			NoButton: 'No',
			ClearButton: 'Limpiar',

			SortAsc: 'Ascendente',
			SortDesc: 'Descendente',

			InputPlaceholder: 'Escribe aquí…',

			SelectPlaceholder: 'Selecciona una opción…',
			SelectFilterPlaceholder: 'Filtrar…',
			SelectOptionsOnLoad: 'Cargando opciones…',
			SelectNoOptions: 'Sin opciones',
			SelectOptionNotFound: 'Opción no encontrada',

			DtpPlaceholder: 'Elegir…',
			DtpTodayButton: 'Hoy',
			DtpNowButton: 'Ahora',
			DtpStartOfDayButton: 'Inicio',
			DtpNoonOfDayButton: 'Mediodía',
			DtpEndOfDayButton: 'Fin',

			TableNoData: 'Sin datos.',
			TableFuzzyPlaceholder: '«a b,c» significa «a o (b y c)», Intro para buscar.',
			TableNoSortColumn: 'Ninguna columna ordenada',
			TableAddToSort: 'Elige para ordenar',
			TableNoMoreSortColumn: 'No hay más columnas',
			TableFilterMatch: 'coincide',
			TableFilterNotMatch: 'no coincide',
			TableFilterBetween: 'entre',
			TableFilterNotBetween: 'no está entre',
			TableNoFilterColumn: 'Ninguna columna filtrada',
			TableFilterMatchPlaceholder: '«a b,c» significa «a o (b y c)»',
			TableAddToFilter: 'Elige para filtrar',
			TableNoMoreFilterColumn: 'No hay más columnas',
			TableClearCriteria: 'Borrar todo',
			TableAddInlineRow: 'Añadir',
			TableRemoveSelectedRows: 'Eliminar selección',
			TableRemoveRenderedRows: 'Eliminar filas mostradas',
			TableRemoveAllRows: 'Eliminar todo',

			OfTotalPages: '/',
			PerPage: '/ página',
			TotalItems1: 'Total',
			TotalItems2: 'elementos',
			TotalComma: ',',

			ButtonUpload: 'Subir',
			GalleryUpload: 'Subir',
			DndUpload: 'Haz clic o suelta un archivo aquí para subirlo',
			UploadOverMaxSize: 'Se superó el tamaño máximo de archivo.',
			UploadOverMaxCount: 'Se superó el número máximo de archivos; se ignoró.',
			UploadNotAcceptable: 'Tipo de archivo no aceptado.',
			UploadReadFileError: 'No se pudo leer el archivo; se ignoró.',
			UploadError: 'Error al subir.'
		}
	}
};
