import type {DocsLocale} from './types';

export const locale: DocsLocale = {
	docsStrings: {
		searchTrigger: '검색…',
		searchPlaceholder: '문서를 검색하세요…',
		searchEmpty: '문서를 검색하려면 입력하세요.',
		searchNoResults: '결과가 없습니다.',
		loading: '불러오는 중…',
		previous: '이전',
		next: '다음',
		onThisPage: '이 페이지의 내용',
		themeLabels: {
			light: '라이트', dark: '다크', fresh: '민트',
			terminal: 'Terminal', ink: '잉크', vaporwave: 'Vaporwave',
			hawaii: '하와이', bering: '베링해', sahara: '사하라', mars: '화성', m78: 'M78 성운',
			'chu-lacquer': '초칠'
		},
		themeLabel: '색상 테마',
		versionLabel: '문서 버전',
		languageLabel: '문서 언어',
		menuLabel: '메뉴',
		closeLabel: '닫기',
		untranslated: '이 페이지는 아직 번역되지 않아 영어로 표시됩니다.',
		demoSource: '소스',
		demoHideSource: '소스 숨기기',
		demoCopy: '복사',
		demoCopied: '복사됨!',
		demoLoading: '데모 불러오는 중…',
		demoMissing: id => `"${id}" 데모를 찾을 수 없습니다.`
	},
	nav: {
		areas: {
			concepts: '개념',
			data: '@hxbl/data',
			page: '@hxbl/page',
			components: '@hxbl/components',
			blog: '블로그',
			changelog: '변경 로그'
		},
		groups: {
			Concepts: '개념',
			'@hxbl/data': '@hxbl/data',
			Overview: '개요',
			Patterns: '패턴',
			Styling: '스타일링',
			Form: '폼',
			Layout: '레이아웃',
			Display: '표시',
			Overlay: '오버레이',
			Structure: '구조',
			Ecosystem: '생태계',
			Development: '개발',
			Blog: '블로그',
			Releases: '릴리스'
		}
	},
	componentDefaults: {
		HxCommon: {
			OkButton: '확인',
			SaveButton: '저장',
			SubmitButton: '제출',
			ApplyButton: '적용',
			CancelButton: '취소',
			DiscardButton: '버리기',
			CloseButton: '닫기',
			DismissButton: '무시',
			YesButton: '예',
			NoButton: '아니요',
			ClearButton: '지우기',

			SortAsc: '오름차순',
			SortDesc: '내림차순',

			InputPlaceholder: '여기에 입력하세요…',

			SelectPlaceholder: '선택하세요…',
			SelectFilterPlaceholder: '필터…',
			SelectOptionsOnLoad: '옵션 불러오는 중…',
			SelectNoOptions: '옵션 없음',
			SelectOptionNotFound: '옵션을 찾을 수 없음',

			DtpPlaceholder: '선택…',
			DtpTodayButton: '오늘',
			DtpNowButton: '지금',
			DtpStartOfDayButton: '시작',
			DtpNoonOfDayButton: '정오',
			DtpEndOfDayButton: '종료',

			TableNoData: '데이터가 없습니다.',
			TableFuzzyPlaceholder: '"a b,c"는 "a 또는 (b 그리고 c)"를 의미하며, Enter로 검색합니다.',
			TableNoSortColumn: '정렬된 열 없음',
			TableAddToSort: '정렬할 열 선택',
			TableNoMoreSortColumn: '더 이상 열 없음',
			TableFilterMatch: '일치',
			TableFilterNotMatch: '일치하지 않음',
			TableFilterBetween: '사이',
			TableFilterNotBetween: '사이 아님',
			TableNoFilterColumn: '필터된 열 없음',
			TableFilterMatchPlaceholder: '"a b,c"는 "a 또는 (b 그리고 c)"를 의미합니다',
			TableAddToFilter: '필터할 열 선택',
			TableNoMoreFilterColumn: '더 이상 열 없음',
			TableClearCriteria: '모두 지우기',
			TableAddInlineRow: '추가',
			TableRemoveSelectedRows: '선택한 행 삭제',
			TableRemoveRenderedRows: '표시된 행 삭제',
			TableRemoveAllRows: '모든 행 삭제',

			OfTotalPages: '/',
			PerPage: '/ 페이지',
			TotalItems1: '총',
			TotalItems2: '개 항목',
			TotalComma: ',',

			ButtonUpload: '업로드',
			GalleryUpload: '업로드',
			DndUpload: '클릭하거나 파일을 여기로 끌어다 놓아 업로드하세요',
			UploadOverMaxSize: '최대 파일 크기를 초과했습니다.',
			UploadOverMaxCount: '최대 파일 개수를 초과하여 무시되었습니다.',
			UploadNotAcceptable: '허용되지 않는 파일 형식입니다.',
			UploadReadFileError: '파일을 읽지 못해 무시되었습니다.',
			UploadError: '업로드에 실패했습니다.'
		}
	}
};
