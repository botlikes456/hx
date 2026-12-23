import type {DocsLocale} from './types';

export const locale: DocsLocale = {
	docsStrings: {
		searchTrigger: 'Cari…',
		searchPlaceholder: 'Cari di dokumentasi…',
		searchEmpty: 'Ketik untuk mencari di dokumentasi.',
		searchNoResults: 'Tidak ada hasil.',
		loading: 'Memuat…',
		previous: 'Sebelumnya',
		next: 'Berikutnya',
		onThisPage: 'Di halaman ini',
		themeLabels: {
			light: 'Terang', dark: 'Gelap', fresh: 'Mint',
			terminal: 'Terminal', ink: 'Tinta', vaporwave: 'Vaporwave',
			hawaii: 'Hawaii', bering: 'Laut Bering', sahara: 'Sahara', mars: 'Mars', m78: 'Nebula M78',
			'chu-lacquer': 'Lak Chu'
		},
		themeLabel: 'Tema warna',
		versionLabel: 'Versi dokumentasi',
		languageLabel: 'Bahasa dokumentasi',
		menuLabel: 'Menu',
		closeLabel: 'Tutup',
		untranslated: 'Halaman ini belum diterjemahkan; menampilkan bahasa Inggris.',
		demoSource: 'Sumber',
		demoHideSource: 'Sembunyikan sumber',
		demoCopy: 'Salin',
		demoCopied: 'Tersalin!',
		demoLoading: 'Memuat demo…',
		demoMissing: id => `Demo "${id}" tidak ditemukan.`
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
			Overview: 'Ringkasan',
			Patterns: 'Pola',
			Styling: 'Gaya',
			Form: 'Formulir',
			Layout: 'Tata Letak',
			Display: 'Tampilan',
			Overlay: 'Overlay',
			Structure: 'Struktur',
			Ecosystem: 'Ekosistem',
			Development: 'Pengembangan',
			Blog: 'Blog',
			Releases: 'Rilis'
		}
	},
	componentDefaults: {
		HxCommon: {
			OkButton: 'OK',
			SaveButton: 'Simpan',
			SubmitButton: 'Kirim',
			ApplyButton: 'Terapkan',
			CancelButton: 'Batal',
			DiscardButton: 'Buang',
			CloseButton: 'Tutup',
			DismissButton: 'Abaikan',
			YesButton: 'Ya',
			NoButton: 'Tidak',
			ClearButton: 'Hapus',

			SortAsc: 'Naik',
			SortDesc: 'Turun',

			InputPlaceholder: 'Ketik di sini…',

			SelectPlaceholder: 'Pilih…',
			SelectFilterPlaceholder: 'Filter…',
			SelectOptionsOnLoad: 'Memuat opsi…',
			SelectNoOptions: 'Tidak ada opsi',
			SelectOptionNotFound: 'Opsi tidak ditemukan',

			DtpPlaceholder: 'Pilih…',
			DtpTodayButton: 'Hari ini',
			DtpNowButton: 'Sekarang',
			DtpStartOfDayButton: 'Awal',
			DtpNoonOfDayButton: 'Siang',
			DtpEndOfDayButton: 'Akhir',

			TableNoData: 'Tidak ada data.',
			TableFuzzyPlaceholder: '"a b,c" berarti "a atau (b dan c)", Enter untuk mencari.',
			TableNoSortColumn: 'Tidak ada kolom urutan',
			TableAddToSort: 'Pilih untuk mengurutkan',
			TableNoMoreSortColumn: 'Tidak ada kolom lagi',
			TableFilterMatch: 'cocok',
			TableFilterNotMatch: 'tidak cocok',
			TableFilterBetween: 'di antara',
			TableFilterNotBetween: 'tidak di antara',
			TableNoFilterColumn: 'Tidak ada kolom filter',
			TableFilterMatchPlaceholder: '"a b,c" berarti "a atau (b dan c)"',
			TableAddToFilter: 'Pilih untuk memfilter',
			TableNoMoreFilterColumn: 'Tidak ada kolom lagi',
			TableClearCriteria: 'Hapus semua',
			TableAddInlineRow: 'Tambah',
			TableRemoveSelectedRows: 'Hapus yang dipilih',
			TableRemoveRenderedRows: 'Hapus baris yang ditampilkan',
			TableRemoveAllRows: 'Hapus semua',

			OfTotalPages: '/',
			PerPage: '/ halaman',
			TotalItems1: 'Total',
			TotalItems2: 'item',
			TotalComma: ',',

			ButtonUpload: 'Unggah',
			GalleryUpload: 'Unggah',
			DndUpload: 'Klik atau letakkan file di sini untuk mengunggah',
			UploadOverMaxSize: 'Ukuran file maksimum terlampaui.',
			UploadOverMaxCount: 'Jumlah file maksimum terlampaui, diabaikan.',
			UploadNotAcceptable: 'Jenis file tidak diterima.',
			UploadReadFileError: 'Gagal membaca file, diabaikan.',
			UploadError: 'Gagal mengunggah.'
		}
	}
};
