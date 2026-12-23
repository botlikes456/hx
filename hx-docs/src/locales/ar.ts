import type {DocsLocale} from './types';

export const locale: DocsLocale = {
	docsStrings: {
		searchTrigger: 'بحث…',
		searchPlaceholder: 'ابحث في الوثائق…',
		searchEmpty: 'اكتب للبحث في الوثائق.',
		searchNoResults: 'لا نتائج.',
		loading: 'جارٍ التحميل…',
		previous: 'السابق',
		next: 'التالي',
		onThisPage: 'في هذه الصفحة',
		themeLabels: {
			light: 'فاتح', dark: 'داكن', fresh: 'نعناع',
			terminal: 'Terminal', ink: 'حبر', vaporwave: 'Vaporwave',
			hawaii: 'هاواي', bering: 'بحر بيرينغ', sahara: 'الصحراء', mars: 'المريخ', m78: 'سديم M78',
			'chu-lacquer': 'ورنيش تشو'
		},
		themeLabel: 'سمة الألوان',
		versionLabel: 'إصدار الوثائق',
		languageLabel: 'لغة الوثائق',
		menuLabel: 'القائمة',
		closeLabel: 'إغلاق',
		untranslated: 'لم تُترجم هذه الصفحة بعد؛ يتم العرض بالإنجليزية.',
		demoSource: 'المصدر',
		demoHideSource: 'إخفاء المصدر',
		demoCopy: 'نسخ',
		demoCopied: 'تم النسخ!',
		demoLoading: 'جارٍ تحميل العرض التوضيحي…',
		demoMissing: id => `لم يتم العثور على العرض التوضيحي «${id}».`
	},
	nav: {
		areas: {
			concepts: 'المفاهيم',
			data: '@hxbl/data',
			page: '@hxbl/page',
			components: '@hxbl/components',
			blog: 'المدونة',
			changelog: 'سجل التغييرات'
		},
		groups: {
			Concepts: 'المفاهيم',
			'@hxbl/data': '@hxbl/data',
			Overview: 'نظرة عامة',
			Patterns: 'الأنماط',
			Styling: 'التنسيق',
			Form: 'النماذج',
			Layout: 'التخطيط',
			Display: 'العرض',
			Overlay: 'الطبقات',
			Structure: 'البنية',
			Ecosystem: 'المنظومة',
			Development: 'التطوير',
			Blog: 'المدونة',
			Releases: 'الإصدارات'
		}
	},
	componentDefaults: {
		HxCommon: {
			OkButton: 'موافق',
			SaveButton: 'حفظ',
			SubmitButton: 'إرسال',
			ApplyButton: 'تطبيق',
			CancelButton: 'إلغاء',
			DiscardButton: 'تجاهل',
			CloseButton: 'إغلاق',
			DismissButton: 'تخطي',
			YesButton: 'نعم',
			NoButton: 'لا',
			ClearButton: 'مسح',

			SortAsc: 'تصاعدي',
			SortDesc: 'تنازلي',

			InputPlaceholder: 'اكتب هنا…',

			SelectPlaceholder: 'يرجى الاختيار…',
			SelectFilterPlaceholder: 'تصفية…',
			SelectOptionsOnLoad: 'جارٍ تحميل الخيارات…',
			SelectNoOptions: 'لا خيارات',
			SelectOptionNotFound: 'لم يتم العثور على الخيار',

			DtpPlaceholder: 'اختر…',
			DtpTodayButton: 'اليوم',
			DtpNowButton: 'الآن',
			DtpStartOfDayButton: 'البداية',
			DtpNoonOfDayButton: 'الظهر',
			DtpEndOfDayButton: 'النهاية',

			TableNoData: 'لا بيانات.',
			TableFuzzyPlaceholder: '«a b,c» تعني «a أو (b و c)»، اضغط Enter للبحث.',
			TableNoSortColumn: 'لا عمود مُرتَّب',
			TableAddToSort: 'اختر للترتيب',
			TableNoMoreSortColumn: 'لا مزيد من الأعمدة',
			TableFilterMatch: 'يطابق',
			TableFilterNotMatch: 'لا يطابق',
			TableFilterBetween: 'بين',
			TableFilterNotBetween: 'ليس بين',
			TableNoFilterColumn: 'لا عمود مُصفّى',
			TableFilterMatchPlaceholder: '«a b,c» تعني «a أو (b و c)»',
			TableAddToFilter: 'اختر للتصفية',
			TableNoMoreFilterColumn: 'لا مزيد من الأعمدة',
			TableClearCriteria: 'مسح الكل',
			TableAddInlineRow: 'إضافة',
			TableRemoveSelectedRows: 'حذف المحدد',
			TableRemoveRenderedRows: 'حذف الصفوف المعروضة',
			TableRemoveAllRows: 'حذف الكل',

			OfTotalPages: '/',
			PerPage: '/ صفحة',
			TotalItems1: 'الإجمالي',
			TotalItems2: 'عنصر',
			TotalComma: '،',

			ButtonUpload: 'رفع',
			GalleryUpload: 'رفع',
			DndUpload: 'انقر أو أفلت ملفًا هنا لرفعه',
			UploadOverMaxSize: 'تم تجاوز الحد الأقصى لحجم الملف.',
			UploadOverMaxCount: 'تم تجاوز الحد الأقصى لعدد الملفات؛ تم التجاهل.',
			UploadNotAcceptable: 'نوع الملف غير مقبول.',
			UploadReadFileError: 'فشل قراءة الملف؛ تم التجاهل.',
			UploadError: 'فشل الرفع.'
		}
	}
};
