import type {DocsLocale} from './types';

export const locale: DocsLocale = {
	docsStrings: {
		searchTrigger: 'Поиск…',
		searchPlaceholder: 'Поиск по документации…',
		searchEmpty: 'Начните вводить текст для поиска по документации.',
		searchNoResults: 'Ничего не найдено.',
		loading: 'Загрузка…',
		previous: 'Назад',
		next: 'Далее',
		onThisPage: 'На этой странице',
		themeLabels: {
			light: 'Светлая', dark: 'Тёмная', fresh: 'Мята',
			terminal: 'Терминал', ink: 'Тушь', vaporwave: 'Vaporwave',
			hawaii: 'Гавайи', bering: 'Берингово море', sahara: 'Сахара', mars: 'Марс', m78: 'Туманность M78',
			'chu-lacquer': 'Чуский лак'
		},
		themeLabel: 'Цветовая тема',
		versionLabel: 'Версия документации',
		languageLabel: 'Язык документации',
		menuLabel: 'Меню',
		closeLabel: 'Закрыть',
		untranslated: 'Эта страница ещё не переведена; показана английская версия.',
		demoSource: 'Исходный код',
		demoHideSource: 'Скрыть исходный код',
		demoCopy: 'Копировать',
		demoCopied: 'Скопировано!',
		demoLoading: 'Загрузка демонстрации…',
		demoMissing: id => `Демонстрация «${id}» не найдена.`
	},
	nav: {
		areas: {
			concepts: 'Концепции',
			data: '@hxbl/data',
			page: '@hxbl/page',
			components: '@hxbl/components',
			blog: 'Блог',
			changelog: 'Журнал изменений'
		},
		groups: {
			Concepts: 'Концепции',
			'@hxbl/data': '@hxbl/data',
			Overview: 'Обзор',
			Patterns: 'Паттерны',
			Styling: 'Оформление',
			Form: 'Формы',
			Layout: 'Макет',
			Display: 'Отображение',
			Overlay: 'Наложения',
			Structure: 'Структура',
			Ecosystem: 'Экосистема',
			Development: 'Разработка',
			Blog: 'Блог',
			Releases: 'Выпуски'
		}
	},
	componentDefaults: {
		HxCommon: {
			OkButton: 'OK',
			SaveButton: 'Сохранить',
			SubmitButton: 'Отправить',
			ApplyButton: 'Применить',
			CancelButton: 'Отмена',
			DiscardButton: 'Отменить изменения',
			CloseButton: 'Закрыть',
			DismissButton: 'Игнорировать',
			YesButton: 'Да',
			NoButton: 'Нет',
			ClearButton: 'Очистить',

			SortAsc: 'По возрастанию',
			SortDesc: 'По убыванию',

			InputPlaceholder: 'Введите текст…',

			SelectPlaceholder: 'Выберите…',
			SelectFilterPlaceholder: 'Фильтр…',
			SelectOptionsOnLoad: 'Загрузка вариантов…',
			SelectNoOptions: 'Нет вариантов',
			SelectOptionNotFound: 'Вариант не найден',

			DtpPlaceholder: 'Выбрать…',
			DtpTodayButton: 'Сегодня',
			DtpNowButton: 'Сейчас',
			DtpStartOfDayButton: 'Начало дня',
			DtpNoonOfDayButton: 'Полдень',
			DtpEndOfDayButton: 'Конец дня',

			TableNoData: 'Нет данных.',
			TableFuzzyPlaceholder: '«a b,c» означает «a или (b и c)», Enter для поиска.',
			TableNoSortColumn: 'Нет столбца сортировки',
			TableAddToSort: 'Выбрать для сортировки',
			TableNoMoreSortColumn: 'Больше нет столбцов',
			TableFilterMatch: 'соответствует',
			TableFilterNotMatch: 'не соответствует',
			TableFilterBetween: 'между',
			TableFilterNotBetween: 'не между',
			TableNoFilterColumn: 'Нет столбца фильтра',
			TableFilterMatchPlaceholder: '«a b,c» означает «a или (b и c)»',
			TableAddToFilter: 'Выбрать для фильтра',
			TableNoMoreFilterColumn: 'Больше нет столбцов',
			TableClearCriteria: 'Очистить всё',
			TableAddInlineRow: 'Добавить',
			TableRemoveSelectedRows: 'Удалить выбранные',
			TableRemoveRenderedRows: 'Удалить отображаемые строки',
			TableRemoveAllRows: 'Удалить все',

			OfTotalPages: '/',
			PerPage: '/ стр.',
			TotalItems1: 'Всего',
			TotalItems2: 'элементов',
			TotalComma: ',',

			ButtonUpload: 'Загрузить',
			GalleryUpload: 'Загрузить',
			DndUpload: 'Нажмите или перетащите файл сюда для загрузки',
			UploadOverMaxSize: 'Превышен максимальный размер файла.',
			UploadOverMaxCount: 'Превышено максимальное количество файлов; пропущено.',
			UploadNotAcceptable: 'Тип файла не принимается.',
			UploadReadFileError: 'Не удалось прочитать файл; пропущено.',
			UploadError: 'Ошибка загрузки.'
		}
	}
};
