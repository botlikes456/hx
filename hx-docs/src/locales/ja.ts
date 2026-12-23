import type {DocsLocale} from './types';

export const locale: DocsLocale = {
	docsStrings: {
		searchTrigger: '検索…',
		searchPlaceholder: 'ドキュメントを検索…',
		searchEmpty: '入力してドキュメントを検索します。',
		searchNoResults: '結果が見つかりません。',
		loading: '読み込み中…',
		previous: '前へ',
		next: '次へ',
		onThisPage: 'このページの内容',
		themeLabels: {
			light: 'ライト', dark: 'ダーク', fresh: 'ミント',
			terminal: 'Terminal', ink: 'インク', vaporwave: 'Vaporwave',
			hawaii: 'ハワイ', bering: 'ベーリング海', sahara: 'サハラ', mars: '火星', m78: 'M78星雲',
			'chu-lacquer': '楚漆'
		},
		themeLabel: 'カラーテーマ',
		versionLabel: 'ドキュメントのバージョン',
		languageLabel: 'ドキュメントの言語',
		menuLabel: 'メニュー',
		closeLabel: '閉じる',
		untranslated: 'このページはまだ翻訳されていません。英語で表示しています。',
		demoSource: 'ソース',
		demoHideSource: 'ソースを隠す',
		demoCopy: 'コピー',
		demoCopied: 'コピーしました',
		demoLoading: 'デモを読み込み中…',
		demoMissing: id => `デモ「${id}」が見つかりません。`
	},
	nav: {
		areas: {concepts: '概念', data: '@hxbl/data', page: '@hxbl/page', components: '@hxbl/components', blog: 'ブログ', changelog: '変更履歴'},
		groups: {
			Concepts: '概念',
			'@hxbl/data': '@hxbl/data',
			Overview: '概要',
			Patterns: 'パターン',
			Styling: 'スタイル',
			Form: 'フォーム',
			Layout: 'レイアウト',
			Display: '表示',
			Overlay: 'オーバーレイ',
			Structure: '構造',
			Ecosystem: 'エコシステム',
			Development: '開発',
			Blog: 'ブログ',
			Releases: 'リリース'
		}
	},
	componentDefaults: {
		HxCommon: {
			OkButton: 'OK',
			SaveButton: '保存',
			SubmitButton: '送信',
			ApplyButton: '適用',
			CancelButton: 'キャンセル',
			DiscardButton: '破棄',
			CloseButton: '閉じる',
			DismissButton: '無視',
			YesButton: 'はい',
			NoButton: 'いいえ',
			ClearButton: 'クリア',

			SortAsc: '昇順',
			SortDesc: '降順',

			InputPlaceholder: 'ここに入力…',

			SelectPlaceholder: '選択してください…',
			SelectFilterPlaceholder: '絞り込み…',
			SelectOptionsOnLoad: 'オプションを読み込み中…',
			SelectNoOptions: 'オプションなし',
			SelectOptionNotFound: 'オプションが見つかりません',

			DtpPlaceholder: '選択…',
			DtpTodayButton: '今日',
			DtpNowButton: '現在',
			DtpStartOfDayButton: '開始',
			DtpNoonOfDayButton: '正午',
			DtpEndOfDayButton: '終了',

			TableNoData: 'データがありません。',
			TableFuzzyPlaceholder: '「a b,c」は「a または (b かつ c)」を意味します。Enter で検索。',
			TableNoSortColumn: '並び替え列なし',
			TableAddToSort: '並び替え列を選択',
			TableNoMoreSortColumn: 'これ以上の列はありません',
			TableFilterMatch: '一致',
			TableFilterNotMatch: '不一致',
			TableFilterBetween: '範囲内',
			TableFilterNotBetween: '範囲外',
			TableNoFilterColumn: '絞り込み列なし',
			TableFilterMatchPlaceholder: '「a b,c」は「a または (b かつ c)」を意味します',
			TableAddToFilter: '絞り込み列を選択',
			TableNoMoreFilterColumn: 'これ以上の列はありません',
			TableClearCriteria: 'すべてクリア',
			TableAddInlineRow: '追加',
			TableRemoveSelectedRows: '選択行を削除',
			TableRemoveRenderedRows: '表示中の行を削除',
			TableRemoveAllRows: 'すべて削除',

			OfTotalPages: '/',
			PerPage: '/ ページ',
			TotalItems1: '合計',
			TotalItems2: '件',
			TotalComma: '、',

			ButtonUpload: 'アップロード',
			GalleryUpload: 'アップロード',
			DndUpload: 'クリックまたはファイルをドラッグしてアップロード',
			UploadOverMaxSize: '最大ファイルサイズを超えています。',
			UploadOverMaxCount: '最大ファイル数を超えました。無視されました。',
			UploadNotAcceptable: 'このファイル形式は受け付けられません。',
			UploadReadFileError: 'ファイルの読み込みに失敗しました。無視されました。',
			UploadError: 'アップロードに失敗しました。'
		}
	}
};
