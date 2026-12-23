import type {DocsLocale} from './types';

export const locale: DocsLocale = {
	docsStrings: {
		searchTrigger: 'Cari…',
		searchPlaceholder: 'Cari dalam dokumentasi…',
		searchEmpty: 'Taip untuk mencari dalam dokumentasi.',
		searchNoResults: 'Tiada hasil.',
		loading: 'Memuatkan…',
		previous: 'Sebelumnya',
		next: 'Seterusnya',
		onThisPage: 'Pada halaman ini',
		themeLabels: {
			light: 'Cerah', dark: 'Gelap', fresh: 'Pudina',
			terminal: 'Terminal', ink: 'Dakwat', vaporwave: 'Vaporwave',
			hawaii: 'Hawaii', bering: 'Laut Bering', sahara: 'Sahara', mars: 'Marikh', m78: 'Nebula M78',
			'chu-lacquer': 'Lak Chu'
		},
		themeLabel: 'Tema warna',
		versionLabel: 'Versi dokumentasi',
		languageLabel: 'Bahasa dokumentasi',
		menuLabel: 'Menu',
		closeLabel: 'Tutup',
		untranslated: 'Halaman ini belum diterjemahkan; menunjukkan bahasa Inggeris.',
		demoSource: 'Sumber',
		demoHideSource: 'Sembunyikan sumber',
		demoCopy: 'Salin',
		demoCopied: 'Disalin!',
		demoLoading: 'Memuatkan demo…',
		demoMissing: id => `Demo "${id}" tidak ditemui.`
	},
	nav: {
		areas: {
			concepts: 'Konsep',
			data: '@hxbl/data',
			page: '@hxbl/page',
			components: '@hxbl/components',
			blog: 'Blog',
			changelog: 'Log Perubahan'
		},
		groups: {
			Concepts: 'Konsep',
			'@hxbl/data': '@hxbl/data',
			Overview: 'Gambaran Keseluruhan',
			Patterns: 'Corak',
			Styling: 'Gaya',
			Form: 'Borang',
			Layout: 'Susun Atur',
			Display: 'Paparan',
			Overlay: 'Tindanan',
			Structure: 'Struktur',
			Ecosystem: 'Ekosistem',
			Development: 'Pembangunan',
			Blog: 'Blog',
			Releases: 'Keluaran'
		}
	},
	componentDefaults: {
		HxCommon: {
			OkButton: 'OK',
			SaveButton: 'Simpan',
			SubmitButton: 'Hantar',
			ApplyButton: 'Gunakan',
			CancelButton: 'Batal',
			DiscardButton: 'Buang',
			CloseButton: 'Tutup',
			DismissButton: 'Abaikan',
			YesButton: 'Ya',
			NoButton: 'Tidak',
			ClearButton: 'Kosongkan',

			SortAsc: 'Menaik',
			SortDesc: 'Menurun',

			InputPlaceholder: 'Taip di sini…',

			SelectPlaceholder: 'Sila pilih…',
			SelectFilterPlaceholder: 'Tapis…',
			SelectOptionsOnLoad: 'Memuatkan pilihan…',
			SelectNoOptions: 'Tiada pilihan',
			SelectOptionNotFound: 'Pilihan tidak ditemui',

			DtpPlaceholder: 'Pilih…',
			DtpTodayButton: 'Hari ini',
			DtpNowButton: 'Sekarang',
			DtpStartOfDayButton: 'Awal',
			DtpNoonOfDayButton: 'Tengah hari',
			DtpEndOfDayButton: 'Akhir',

			TableNoData: 'Tiada data.',
			TableFuzzyPlaceholder: '"a b,c" bermaksud "a atau (b dan c)", Enter untuk mencari.',
			TableNoSortColumn: 'Tiada lajur yang diisih',
			TableAddToSort: 'Pilih untuk diisih',
			TableNoMoreSortColumn: 'Tiada lagi lajur',
			TableFilterMatch: 'sepadan',
			TableFilterNotMatch: 'tidak sepadan',
			TableFilterBetween: 'antara',
			TableFilterNotBetween: 'bukan antara',
			TableNoFilterColumn: 'Tiada lajur yang ditapis',
			TableFilterMatchPlaceholder: '"a b,c" bermaksud "a atau (b dan c)"',
			TableAddToFilter: 'Pilih untuk ditapis',
			TableNoMoreFilterColumn: 'Tiada lagi lajur',
			TableClearCriteria: 'Kosongkan semua',
			TableAddInlineRow: 'Tambah',
			TableRemoveSelectedRows: 'Buang yang dipilih',
			TableRemoveRenderedRows: 'Buang baris yang dipaparkan',
			TableRemoveAllRows: 'Buang semua',

			OfTotalPages: '/',
			PerPage: '/ halaman',
			TotalItems1: 'Jumlah',
			TotalItems2: 'item',
			TotalComma: ',',

			ButtonUpload: 'Muat naik',
			GalleryUpload: 'Muat naik',
			DndUpload: 'Klik atau lepaskan fail di sini untuk memuat naik',
			UploadOverMaxSize: 'Saiz fail maksimum dilampaui.',
			UploadOverMaxCount: 'Jumlah fail maksimum dilampaui, diabaikan.',
			UploadNotAcceptable: 'Jenis fail tidak diterima.',
			UploadReadFileError: 'Gagal membaca fail, diabaikan.',
			UploadError: 'Gagal memuat naik.'
		}
	}
};
