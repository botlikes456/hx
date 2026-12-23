import type {DocsLocale} from './types';

export const locale: DocsLocale = {
	docsStrings: {
		searchTrigger: 'ค้นหา…',
		searchPlaceholder: 'ค้นหาในเอกสาร…',
		searchEmpty: 'พิมพ์เพื่อค้นหาในเอกสาร',
		searchNoResults: 'ไม่พบผลลัพธ์',
		loading: 'กำลังโหลด…',
		previous: 'ก่อนหน้า',
		next: 'ถัดไป',
		onThisPage: 'ในหน้านี้',
		themeLabels: {
			light: 'สว่าง', dark: 'มืด', fresh: 'มินต์',
			terminal: 'Terminal', ink: 'หมึก', vaporwave: 'Vaporwave',
			hawaii: 'ฮาวาย', bering: 'ทะเลเบริง', sahara: 'ซาฮารา', mars: 'ดาวอังคาร', m78: 'เนบิวลา M78',
			'chu-lacquer': 'ชูแล็กเกอร์'
		},
		themeLabel: 'ชุดสี',
		versionLabel: 'เวอร์ชันเอกสาร',
		languageLabel: 'ภาษาเอกสาร',
		menuLabel: 'เมนู',
		closeLabel: 'ปิด',
		untranslated: 'หน้านี้ยังไม่ได้แปล แสดงเป็นภาษาอังกฤษ',
		demoSource: 'ซอร์ส',
		demoHideSource: 'ซ่อนซอร์ส',
		demoCopy: 'คัดลอก',
		demoCopied: 'คัดลอกแล้ว!',
		demoLoading: 'กำลังโหลดเดโม…',
		demoMissing: id => `ไม่พบเดโม "${id}"`
	},
	nav: {
		areas: {
			concepts: 'แนวคิด',
			data: '@hxbl/data',
			page: '@hxbl/page',
			components: '@hxbl/components',
			blog: 'บล็อก',
			changelog: 'บันทึกการเปลี่ยนแปลง'
		},
		groups: {
			Concepts: 'แนวคิด',
			'@hxbl/data': '@hxbl/data',
			Overview: 'ภาพรวม',
			Patterns: 'แพตเทิร์น',
			Styling: 'การจัดสไตล์',
			Form: 'ฟอร์ม',
			Layout: 'เลย์เอาต์',
			Display: 'การแสดงผล',
			Overlay: 'โอเวอร์เลย์',
			Structure: 'โครงสร้าง',
			Ecosystem: 'ระบบนิเวศ',
			Development: 'การพัฒนา',
			Blog: 'บล็อก',
			Releases: 'รุ่นที่เผยแพร่'
		}
	},
	componentDefaults: {
		HxCommon: {
			OkButton: 'ตกลง',
			SaveButton: 'บันทึก',
			SubmitButton: 'ส่ง',
			ApplyButton: 'นำไปใช้',
			CancelButton: 'ยกเลิก',
			DiscardButton: 'ทิ้ง',
			CloseButton: 'ปิด',
			DismissButton: 'ไม่สนใจ',
			YesButton: 'ใช่',
			NoButton: 'ไม่',
			ClearButton: 'ล้าง',

			SortAsc: 'น้อยไปมาก',
			SortDesc: 'มากไปน้อย',

			InputPlaceholder: 'พิมพ์ที่นี่…',

			SelectPlaceholder: 'โปรดเลือก…',
			SelectFilterPlaceholder: 'กรอง…',
			SelectOptionsOnLoad: 'กำลังโหลดตัวเลือก…',
			SelectNoOptions: 'ไม่มีตัวเลือก',
			SelectOptionNotFound: 'ไม่พบตัวเลือก',

			DtpPlaceholder: 'เลือก…',
			DtpTodayButton: 'วันนี้',
			DtpNowButton: 'ตอนนี้',
			DtpStartOfDayButton: 'ต้นวัน',
			DtpNoonOfDayButton: 'เที่ยงวัน',
			DtpEndOfDayButton: 'สิ้นวัน',

			TableNoData: 'ไม่มีข้อมูล',
			TableFuzzyPlaceholder: '"a b,c" หมายถึง "a หรือ (b และ c)" กด Enter เพื่อค้นหา',
			TableNoSortColumn: 'ไม่มีคอลัมน์ที่เรียง',
			TableAddToSort: 'เลือกเพื่อเรียง',
			TableNoMoreSortColumn: 'ไม่มีคอลัมน์เพิ่มเติม',
			TableFilterMatch: 'ตรงกัน',
			TableFilterNotMatch: 'ไม่ตรงกัน',
			TableFilterBetween: 'ระหว่าง',
			TableFilterNotBetween: 'ไม่อยู่ระหว่าง',
			TableNoFilterColumn: 'ไม่มีคอลัมน์ที่กรอง',
			TableFilterMatchPlaceholder: '"a b,c" หมายถึง "a หรือ (b และ c)"',
			TableAddToFilter: 'เลือกเพื่อกรอง',
			TableNoMoreFilterColumn: 'ไม่มีคอลัมน์เพิ่มเติม',
			TableClearCriteria: 'ล้างทั้งหมด',
			TableAddInlineRow: 'เพิ่ม',
			TableRemoveSelectedRows: 'ลบแถวที่เลือก',
			TableRemoveRenderedRows: 'ลบแถวที่แสดง',
			TableRemoveAllRows: 'ลบทั้งหมด',

			OfTotalPages: '/',
			PerPage: '/ หน้า',
			TotalItems1: 'ทั้งหมด',
			TotalItems2: 'รายการ',
			TotalComma: ',',

			ButtonUpload: 'อัปโหลด',
			GalleryUpload: 'อัปโหลด',
			DndUpload: 'คลิกหรือลากไฟล์มาวางที่นี่เพื่ออัปโหลด',
			UploadOverMaxSize: 'เกินขนาดไฟล์สูงสุด',
			UploadOverMaxCount: 'เกินจำนวนไฟล์สูงสุด ข้ามแล้ว',
			UploadNotAcceptable: 'ไม่รองรับประเภทไฟล์นี้',
			UploadReadFileError: 'อ่านไฟล์ไม่สำเร็จ ข้ามแล้ว',
			UploadError: 'อัปโหลดไม่สำเร็จ'
		}
	}
};
