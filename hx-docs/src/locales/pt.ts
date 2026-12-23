import type {DocsLocale} from './types';

export const locale: DocsLocale = {
	docsStrings: {
		searchTrigger: 'Pesquisar…',
		searchPlaceholder: 'Pesquisar na documentação…',
		searchEmpty: 'Digite para pesquisar na documentação.',
		searchNoResults: 'Nenhum resultado.',
		loading: 'Carregando…',
		previous: 'Anterior',
		next: 'Próximo',
		onThisPage: 'Nesta página',
		themeLabels: {
			light: 'Claro', dark: 'Escuro', fresh: 'Menta',
			terminal: 'Terminal', ink: 'Tinta', vaporwave: 'Vaporwave',
			hawaii: 'Havaí', bering: 'Mar de Bering', sahara: 'Saara', mars: 'Marte', m78: 'Nebulosa M78',
			'chu-lacquer': 'Laca Chu'
		},
		themeLabel: 'Tema de cores',
		versionLabel: 'Versão da documentação',
		languageLabel: 'Idioma da documentação',
		menuLabel: 'Menu',
		closeLabel: 'Fechar',
		untranslated: 'Esta página ainda não foi traduzida; exibindo em inglês.',
		demoSource: 'Código-fonte',
		demoHideSource: 'Ocultar código-fonte',
		demoCopy: 'Copiar',
		demoCopied: 'Copiado!',
		demoLoading: 'Carregando demonstração…',
		demoMissing: id => `Demonstração "${id}" não encontrada.`
	},
	nav: {
		areas: {
			concepts: 'Conceitos',
			data: '@hxbl/data',
			page: '@hxbl/page',
			components: '@hxbl/components',
			blog: 'Blog',
			changelog: 'Registro de alterações'
		},
		groups: {
			Concepts: 'Conceitos',
			'@hxbl/data': '@hxbl/data',
			Overview: 'Visão geral',
			Patterns: 'Padrões',
			Styling: 'Estilos',
			Form: 'Formulários',
			Layout: 'Disposição',
			Display: 'Exibição',
			Overlay: 'Sobreposições',
			Structure: 'Estrutura',
			Ecosystem: 'Ecossistema',
			Development: 'Desenvolvimento',
			Blog: 'Blog',
			Releases: 'Versões'
		}
	},
	componentDefaults: {
		HxCommon: {
			OkButton: 'OK',
			SaveButton: 'Salvar',
			SubmitButton: 'Enviar',
			ApplyButton: 'Aplicar',
			CancelButton: 'Cancelar',
			DiscardButton: 'Descartar',
			CloseButton: 'Fechar',
			DismissButton: 'Ignorar',
			YesButton: 'Sim',
			NoButton: 'Não',
			ClearButton: 'Limpar',

			SortAsc: 'Crescente',
			SortDesc: 'Decrescente',

			InputPlaceholder: 'Digite aqui…',

			SelectPlaceholder: 'Selecione…',
			SelectFilterPlaceholder: 'Filtrar…',
			SelectOptionsOnLoad: 'Carregando opções…',
			SelectNoOptions: 'Nenhuma opção',
			SelectOptionNotFound: 'Opção não encontrada',

			DtpPlaceholder: 'Escolher…',
			DtpTodayButton: 'Hoje',
			DtpNowButton: 'Agora',
			DtpStartOfDayButton: 'Início',
			DtpNoonOfDayButton: 'Meio-dia',
			DtpEndOfDayButton: 'Fim',

			TableNoData: 'Nenhum dado.',
			TableFuzzyPlaceholder: '"a b,c" significa "a ou (b e c)", Enter para pesquisar.',
			TableNoSortColumn: 'Nenhuma coluna ordenada',
			TableAddToSort: 'Escolha para ordenar',
			TableNoMoreSortColumn: 'Nenhuma outra coluna',
			TableFilterMatch: 'corresponde',
			TableFilterNotMatch: 'não corresponde',
			TableFilterBetween: 'entre',
			TableFilterNotBetween: 'não está entre',
			TableNoFilterColumn: 'Nenhuma coluna filtrada',
			TableFilterMatchPlaceholder: '"a b,c" significa "a ou (b e c)"',
			TableAddToFilter: 'Escolha para filtrar',
			TableNoMoreFilterColumn: 'Nenhuma outra coluna',
			TableClearCriteria: 'Limpar tudo',
			TableAddInlineRow: 'Adicionar',
			TableRemoveSelectedRows: 'Remover selecionados',
			TableRemoveRenderedRows: 'Remover linhas exibidas',
			TableRemoveAllRows: 'Remover tudo',

			OfTotalPages: '/',
			PerPage: '/ página',
			TotalItems1: 'Total',
			TotalItems2: 'itens',
			TotalComma: ',',

			ButtonUpload: 'Enviar',
			GalleryUpload: 'Enviar',
			DndUpload: 'Clique ou solte um arquivo aqui para enviá-lo',
			UploadOverMaxSize: 'Tamanho máximo de arquivo excedido.',
			UploadOverMaxCount: 'Número máximo de arquivos excedido; ignorado.',
			UploadNotAcceptable: 'Tipo de arquivo não aceito.',
			UploadReadFileError: 'Falha ao ler o arquivo; ignorado.',
			UploadError: 'Falha no envio.'
		}
	}
};
