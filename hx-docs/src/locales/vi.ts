import type {DocsLocale} from './types';

export const locale: DocsLocale = {
	docsStrings: {
		searchTrigger: 'Tìm kiếm…',
		searchPlaceholder: 'Tìm kiếm tài liệu…',
		searchEmpty: 'Nhập để tìm kiếm tài liệu.',
		searchNoResults: 'Không có kết quả.',
		loading: 'Đang tải…',
		previous: 'Trước',
		next: 'Tiếp',
		onThisPage: 'Trên trang này',
		themeLabels: {
			light: 'Sáng', dark: 'Tối', fresh: 'Bạc hà',
			terminal: 'Terminal', ink: 'Mực', vaporwave: 'Vaporwave',
			hawaii: 'Hawaii', bering: 'Biển Bering', sahara: 'Sahara', mars: 'Sao Hỏa', m78: 'Tinh vân M78',
			'chu-lacquer': 'Sơn mài Sở'
		},
		themeLabel: 'Chủ đề màu sắc',
		versionLabel: 'Phiên bản tài liệu',
		languageLabel: 'Ngôn ngữ tài liệu',
		menuLabel: 'Menu',
		closeLabel: 'Đóng',
		untranslated: 'Trang này chưa được dịch; hiển thị tiếng Anh.',
		demoSource: 'Mã nguồn',
		demoHideSource: 'Ẩn mã nguồn',
		demoCopy: 'Sao chép',
		demoCopied: 'Đã sao chép!',
		demoLoading: 'Đang tải bản demo…',
		demoMissing: id => `Không tìm thấy bản demo "${id}".`
	},
	nav: {
		areas: {
			concepts: 'Khái niệm',
			data: '@hxbl/data',
			page: '@hxbl/page',
			components: '@hxbl/components',
			blog: 'Blog',
			changelog: 'Nhật ký thay đổi'
		},
		groups: {
			Concepts: 'Khái niệm',
			'@hxbl/data': '@hxbl/data',
			Overview: 'Tổng quan',
			Patterns: 'Mẫu',
			Styling: 'Định dạng',
			Form: 'Biểu mẫu',
			Layout: 'Bố cục',
			Display: 'Hiển thị',
			Overlay: 'Lớp phủ',
			Structure: 'Cấu trúc',
			Ecosystem: 'Hệ sinh thái',
			Development: 'Phát triển',
			Blog: 'Blog',
			Releases: 'Bản phát hành'
		}
	},
	componentDefaults: {
		HxCommon: {
			OkButton: 'OK',
			SaveButton: 'Lưu',
			SubmitButton: 'Gửi',
			ApplyButton: 'Áp dụng',
			CancelButton: 'Hủy',
			DiscardButton: 'Bỏ',
			CloseButton: 'Đóng',
			DismissButton: 'Bỏ qua',
			YesButton: 'Có',
			NoButton: 'Không',
			ClearButton: 'Xóa',

			SortAsc: 'Tăng dần',
			SortDesc: 'Giảm dần',

			InputPlaceholder: 'Nhập tại đây…',

			SelectPlaceholder: 'Vui lòng chọn…',
			SelectFilterPlaceholder: 'Lọc…',
			SelectOptionsOnLoad: 'Đang tải tùy chọn…',
			SelectNoOptions: 'Không có tùy chọn',
			SelectOptionNotFound: 'Không tìm thấy tùy chọn',

			DtpPlaceholder: 'Chọn…',
			DtpTodayButton: 'Hôm nay',
			DtpNowButton: 'Bây giờ',
			DtpStartOfDayButton: 'Đầu ngày',
			DtpNoonOfDayButton: 'Buổi trưa',
			DtpEndOfDayButton: 'Cuối ngày',

			TableNoData: 'Không có dữ liệu.',
			TableFuzzyPlaceholder: '"a b,c" nghĩa là "a hoặc (b và c)", nhấn Enter để tìm.',
			TableNoSortColumn: 'Không có cột sắp xếp',
			TableAddToSort: 'Chọn cột để sắp xếp',
			TableNoMoreSortColumn: 'Không còn cột nào',
			TableFilterMatch: 'khớp',
			TableFilterNotMatch: 'không khớp',
			TableFilterBetween: 'giữa',
			TableFilterNotBetween: 'không nằm giữa',
			TableNoFilterColumn: 'Không có cột lọc',
			TableFilterMatchPlaceholder: '"a b,c" nghĩa là "a hoặc (b và c)"',
			TableAddToFilter: 'Chọn cột để lọc',
			TableNoMoreFilterColumn: 'Không còn cột nào',
			TableClearCriteria: 'Xóa tất cả',
			TableAddInlineRow: 'Thêm',
			TableRemoveSelectedRows: 'Xóa các hàng đã chọn',
			TableRemoveRenderedRows: 'Xóa các hàng đang hiển thị',
			TableRemoveAllRows: 'Xóa tất cả các hàng',

			OfTotalPages: '/',
			PerPage: '/ trang',
			TotalItems1: 'Tổng',
			TotalItems2: 'mục',
			TotalComma: ',',

			ButtonUpload: 'Tải lên',
			GalleryUpload: 'Tải lên',
			DndUpload: 'Nhấn hoặc kéo thả tệp vào đây để tải lên',
			UploadOverMaxSize: 'Vượt quá dung lượng tệp tối đa.',
			UploadOverMaxCount: 'Vượt quá số lượng tệp tối đa, đã bỏ qua.',
			UploadNotAcceptable: 'Loại tệp không được chấp nhận.',
			UploadReadFileError: 'Đọc tệp thất bại, đã bỏ qua.',
			UploadError: 'Tải lên thất bại.'
		}
	}
};
