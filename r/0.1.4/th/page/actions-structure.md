# การดำเนินการและโครงสร้าง

หน้านี้บันทึกคอนโทรลการดำเนินการและโหนดเชิงโครงสร้างที่จัดระเบียบข้อมูล: ปุ่ม เมนูดร็อปดาวน์ แถบปุ่ม แท็บ ตาราง และการแบ่งหน้า

## `button`

Constructor: `button(text, options?)` `text` จำเป็นและอาจเป็นสตริง โหนดหน้า หรือโหนด React

| ตัวเลือก | ชนิด | ค่าเริ่มต้น | คำอธิบาย |
| --- | --- | --- | --- |
| `color` | `HxColor` | `'primary'` | โทนสี |
| `variant` | `'solid' \| 'outline' \| 'ghost' \| 'link'` | `'solid'` | รูปแบบการแสดงผล |
| `uppercase` | `boolean` | `true` | แปลงข้อความเป็นตัวพิมพ์ใหญ่ ถูกเพิกเฉยเมื่อระบุ `$field` เว้นแต่ตั้ง `valueUseI18N` |
| `valueUseI18N` | `boolean` | `false` | แปลข้อความที่ผูกกับโมเดลเมื่อตั้ง `$field` |
| `$model`, `$field` | การผูกโมเดล | — | เมื่อตั้ง `$field` ข้อความปุ่มจะอ่านจากฟิลด์โมเดลและ `text` ถูกเพิกเฉย |

ปุ่มรองรับ `$visible`, `$disabled`, `$change`, พร็อพขนาด/ระยะห่าง/เส้นขอบ/เซลล์ร่วม, DOM groups และ `$tooltip` การคลิกไปอยู่ใน `$events.onClick`; ตัวจัดการเหตุการณ์ได้รับ `(event, model, context)` และถูกป้องกันด้วยกลไกเหตุการณ์ซ้ำ (AEMT) ของคอมโพเนนต์

```ts
button('Save', {
	color: 'primary',
	$events: {onClick: (_event, model) => save(model)}
});
button('Export', {$tooltip: 'Download the current page'});
```

ดู [Button](/components/button)

## `actions`

Constructor: `actions({tailing, leading?, ...options})` `tailing` จำเป็น

เมนูการดำเนินการแบบดร็อปดาวน์ที่มีทริกเกอร์กำหนดได้และปุ่มการดำเนินการแบบกลุ่มในป็อปอัป

| ตัวเลือก | ชนิด | ค่าเริ่มต้น | คำอธิบาย |
| --- | --- | --- | --- |
| `tailing` | เนื้อหาหน้า / กลุ่มการดำเนินการ | จำเป็น | การดำเนินการในป็อปอัป: ปุ่ม กลุ่ม หรือกลุ่มซ้อน; อาร์เรย์ซ้อนกันเป็นกลุ่มที่คั่นด้วยเส้นแบ่ง |
| `leading` | เนื้อหาหน้า / กลุ่มการดำเนินการ | ทริกเกอร์เมนูแบบไอคอนอย่างเดียว | เนื้อหาทริกเกอร์: สตริง โหนดหน้า/โหนด React (`HxLabel`/`HxButton`) หรือกลุ่มการดำเนินการ |
| `color` | `HxColor` | `'primary'` | โทนสีทริกเกอร์ |
| `variant` | `'solid' \| 'outline' \| 'ghost'` | `'solid'` | ตัวแปรทริกเกอร์; ไม่รองรับ `link` |
| `popupPosition` | `'top' \| 'bottom'` | — | ตำแหน่งป็อปอัป |
| `popupAlignTo` | `'left' \| 'right'` | — | การจัดแนวป็อปอัปเทียบกับทริกเกอร์ |
| `zIndex`, `gapToEdge` | `number` | — | เลเยอร์ป็อปอัปและช่องว่างขอบวิวพอร์ต |
| `justifyContent`, `alignItems`, `alignContent` | ค่าการจัดแนว flex | — | การจัดแนวคอนเทนเนอร์ flex ของ actions |
| `gapX`, `gapY` | `HxGap` | — | ช่องว่างของคอนเทนเนอร์ flex ของ actions |

`actions` รองรับ `$visible`, `$change`, `$disabled`, การส่งต่อ `$model`, พร็อพขนาด/ระยะห่าง/เส้นขอบ/เซลล์ร่วม, DOM groups และ `$tooltip` ไม่มี `$field`

```ts
actions({
	leading: 'Row actions',
	tailing: [
		button('Edit', {$events: {onClick: edit}}),
		button('Delete', {color: 'danger', $events: {onClick: remove}})
	],
	color: 'primary',
	variant: 'outline'
});
```

ดู [Actions](/components/actions)

## `buttonBar`

Constructors: `buttonBar(options?)` และ `buttonBar.compact(options?)`

แถบปุ่มที่ยืดหยุ่นพร้อมกลุ่ม leading และ tailing และการจัดแนวอัตโนมัติ `leading` และ `tailing` รับเนื้อหาหน้าหรืออาร์เรย์ของเนื้อหาหน้า

| ตัวเลือก | ชนิด | ค่าเริ่มต้น | คำอธิบาย |
| --- | --- | --- | --- |
| `leading`, `tailing` | เนื้อหาหน้าหรืออาร์เรย์ | — | กลุ่มปุ่ม leading และ tailing |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | ทิศทางเลย์เอาต์ของแถบ |
| `wrap` | `boolean` | `true` | ตัดกลุ่มปุ่มเป็นหลายบรรทัด |
| `alignItems`, `alignContent` | ค่าการจัดแนว flex | — | การจัดแนวแกนขวางของเนื้อหาแถบ |
| `gapX`, `gapY` | `HxGap` | `'xs'` | ช่องว่างระหว่างปุ่ม |
| `compact` | `boolean` | — | เขียนโดย `buttonBar.compact`; เรนเดอร์ `HxCompactButtonBar` โดยไม่มี padding ภายใน |

การจัดชิดเป็นอัตโนมัติ: `space-between` เมื่อมีทั้งสองกลุ่ม, `start` เมื่อมีเฉพาะ leading และ `end` เมื่อมีเฉพาะ tailing แถบรับ `$visible`, `$change`, พร็อพเลย์เอาต์ร่วม, DOM groups และ `$tooltip`; ไม่มี `$disabled` หรือ `$field`

```ts
buttonBar({
	leading: [button('Back', {variant: 'ghost'})],
	tailing: [button('Cancel', {variant: 'outline'}), button('Save', {color: 'primary'})]
});
buttonBar.compact({leading: button('Reset'), tailing: button('Publish', {color: 'success'})});
```

ดู [ButtonBar](/components/button-bar)

## `tabs`

Constructor: `tabs({content, ...options})` `content` เป็นอาร์เรย์ของตัวอธิบายแท็บที่ไม่ว่าง

ตัวอธิบายแท็บแต่ละตัวคือ `{mark?, header?, body?, defaultActive?, $visible?, $disabled?}` `header` และ `body` รับเนื้อหาหน้า ดังนั้นโหนดหน้าจึงซ้อนในแท็บได้ `$visible`/`$disabled` ต่อแท็บรับรูปแบบบูลีน ฟังก์ชัน และ monitor โหนด tabs ส่งต่อโมเดลของมันไปยังเนื้อหาแท็บ

| ตัวเลือก | ชนิด | ค่าเริ่มต้น | คำอธิบาย |
| --- | --- | --- | --- |
| `content` | `PageTab[]` | จำเป็น | อาร์เรย์ที่ไม่ว่างของ `{mark, header, body, defaultActive, $visible, $disabled}` |
| `contentContainerType` | `'grid' \| 'flex' \| 'block'` | `'grid'` | คอนเทนเนอร์ที่ใช้สำหรับเนื้อหาแท็บ |
| `contentPaddingX`, `contentPaddingT`, `contentPaddingB` | โทเคน padding ของแท็บ | — | padding ภายในพื้นที่เนื้อหาแท็บ |
| `restoreScroll` | `boolean` | `true` | คืนตำแหน่งการเลื่อนเมื่อสลับแท็บ |

`tabs` ยังรับพร็อพเส้นขอบ ขนาด/ระยะห่าง และการวางเซลล์ร่วม, `$visible`, `$change`, `$model`, DOM groups และ `$tooltip`; ไม่มี `$disabled` หรือ `$field`

```ts
tabs({
	content: [
		{mark: 'profile', header: 'Profile', body: grid.c12({gridColumnSpan: 12, gapX: 'md'}, [input({$field: 'name', gridColumnSpan: 6})]), defaultActive: true},
		{mark: 'notes', header: 'Notes', body: textarea({$field: 'notes'})},
		{mark: 'disabled', header: 'Disabled', body: label('Unavailable'), $disabled: true}
	]
});
```

ค่าเริ่มต้น `contentContainerType: 'grid'` ห่อเนื้อหาแท็บแต่ละแท็บในกริด 12 คอลัมน์ ดังนั้นกริดเนื้อหาเต็มความกว้างต้องใช้ `gridColumnSpan: 12` (หรือตั้ง `contentContainerType: 'block'`)

ดู [Tabs](/components/tabs)

## `table`

Constructor: `table({headers, columns, $field, ...options})` `headers`, `columns` และ `$field` จำเป็น; `$model` อาจสืบทอดได้

ค่าโมเดลที่ `$field` คืออาร์เรย์แถว โหนดหน้าในเนื้อหาเซลล์แต่ละเซลล์ได้รับแต่ละแถวเป็น `$model` ดังนั้นเซลล์จึงผูกฟิลด์แถวด้วย `$field` เทียบกับแถว ส่วนหัว เซลล์ ตัวเลือก และคีย์ i18n รับเนื้อหาหน้า

- `headers` — อาร์เรย์ของเซลล์ส่วนหัว; `title` รับเนื้อหาหน้า บวกตัวเลือกส่วนหัว HxTable (`width`, ...)
- `columns` — อาร์เรย์ของรายการคอลัมน์ `{content}` หรือฟังก์ชัน `(tableModel, rows, row, rowIndex) => column entries` คอลัมน์อาจเป็นเซลล์ปกติ เซลล์ซ้อน หรือเซลล์กลุ่มแบบเต็มบรรทัด

| ตัวเลือก | ชนิด | ค่าเริ่มต้น | คำอธิบาย |
| --- | --- | --- | --- |
| `headers` | เซลล์ส่วนหัว | จำเป็น | การกำหนดแถวส่วนหัว |
| `columns` | รายการคอลัมน์หรือฟังก์ชัน | จำเป็น | ตัวเรนเดอร์เซลล์; เนื้อหาหน้าแต่ละรายการได้รับแต่ละแถวเป็น `$model` |
| `$field` | string | จำเป็น | พาธโมเดลของอาร์เรย์แถว |
| `columnGridLines`, `rowGridLines` | `boolean` | `false` | การแสดงเส้นกริด |
| `stripeRow` | `boolean` | `true` | พื้นหลังแถวสลับสี |
| `scrollHeight` | `number` | — | ความสูงคอนเทนเนอร์เลื่อน |
| `fixedStartColumns`, `fixedEndColumns` | `number` | — | ตรึงคอลัมน์นำหน้า/ต่อท้าย |
| `rowIndex` | `boolean` | `false` | แสดงคอลัมน์ดัชนีแถว |
| `rowIndexMinWidth`, `rowIndexMaxWidth` | `number` | `40`, `48` | ขนาดคอลัมน์ดัชนีแถว |
| `nestedRow`, `nestedRowOperatorWidth`, `nestedRowHover`, `nestedRowIndependentHover` | ตัวเลือกแถวซ้อน | `32`, `false`, `true` | เลย์เอาต์และพฤติกรรม hover ของแถวซ้อน |
| `pagination` | การกำหนดค่าการแบ่งหน้าตาราง | — | การกำหนดค่า `HxPagination` แบบซ้อนพร้อมคีย์เนื้อหาหน้าและ `$field`/`$model` ของตัวเอง |
| `buttons` | การกำหนดค่าปุ่มตาราง | — | ปุ่มส่วนท้าย (`addInlineRow`, `removeSelectedRows`, `removeRenderedRows`, `removeAllRows`, `custom`) |
| `acrossPagesRemoveQueue` | `boolean` | `true` | เก็บคิวการลบข้ามหน้า |
| `footerLayout` | `'page-start' \| 'page-end'` | `'page-end'` | เลย์เอาต์ปุ่มส่วนท้าย |
| `sortColumns` | รายการคอลัมน์เรียง | — | เปิดใช้การเรียง; รายการมี `key`, `text` ของเนื้อหาหน้า และ `defaultMethod` (`asc`/`desc`) |
| `filterColumns` | รายการคอลัมน์กรอง | — | เปิดใช้การกรอง; รายการมี `key`, `text` ของเนื้อหาหน้า, `type` (`words`, `select`, `m-select`, `range`), `defaultMethod` (`match`, `not-match`, `between`, `not-between`) และ `options` ของหน้า |
| `fuzzyFilter` | `'none' \| 'change' \| 'enter' \| 'enter+blur'` | `'none'` | โหมดทริกเกอร์การค้นหาแบบ fuzzy |
| `onCriteriaChanged` | ฟังก์ชัน | — | การดึงข้อมูลฝั่งเซิร์ฟเวอร์เมื่อเกณฑ์เรียง/กรอง/fuzzy/แบ่งหน้าเปลี่ยน |
| `renderPrepare` | ฟังก์ชัน | — | การเตรียมแถวฝั่งไคลเอนต์สำหรับการเรียง กรอง ค้นหาแบบ fuzzy และแบ่งหน้า |
| `renderAsForm`, `ignoreHeaders` | `boolean` | — | โหมดการเรนเดอร์แบบฟอร์ม / การละส่วนหัว |
| `sortPopupZIndex`, `sortPopupGapToEdge`, `filterPopupZIndex`, `filterPopupGapToEdge` | `number` | — | การตั้งค่าเลเยอร์ป็อปอัปสำหรับแผงเรียง/กรอง |
| `noDataKey`, `fuzzyPlaceholderKey`, `sortPopupConfirmKey`, ... | เนื้อหาหน้า | ค่าเริ่มต้น i18n | คีย์ข้อความตารางทั้งหมดรับเนื้อหาหน้า; ค่าเริ่มต้นคือคีย์ `~HxCommon.Table*` / `~HxCommon.*Button` |
| ฟิลด์ `$check` | ฟิลด์ with-check | — | wrapper การตรวจสอบความถูกต้อง; ประกอบผ่าน `HxWithCheckWithSupplyOn` เพราะไม่มี wrapper ตารางสำเร็จรูป |
| ฟิลด์ `$label` | ฟิลด์ with-label | — | แถวเลเบิล |

การเรนเดอร์ฝั่งไคลเอนต์รวม `renderPrepare` กับอ็อบเจกต์ `pagination` ที่ซ้อนอยู่; การเรนเดอร์ฝั่งเซิร์ฟเวอร์สลับแถวผ่าน `onCriteriaChanged` ตารางไม่มี `$disabled` ดู [Table](/components/table) สำหรับรูปร่างเกณฑ์และสัญญาการเตรียมข้อมูลทั้งหมด

```ts
table({
	$field: 'orders',
	rowIndex: true,
	headers: [{title: 'Order', width: 120}, {title: 'Customer'}, {title: 'Actions'}],
	columns: [
		{content: label({$field: 'id'})},
		{content: label({$field: 'customer'})},
		{content: actions({tailing: button('Edit', {$events: {onClick: edit}}), leading: 'Manage'})}
	],
	sortColumns: [{key: 'customer', text: 'Customer'}],
	fuzzyFilter: 'change'
});
```

## `pagination`

Constructor: `pagination({$model?, $field?, ...options})` `$model` จำเป็นเว้นแต่สืบทอด; `$field` เป็นตัวเลือก

โมเดล (หรืออ็อบเจกต์ย่อยที่ `$field`) ถือฟิลด์ `HxPaginationData`: `pageNumber`, `pageSize`, `totalPages` และ `totalItems`

| ตัวเลือก | ชนิด | ค่าเริ่มต้น | คำอธิบาย |
| --- | --- | --- | --- |
| `allowedPageSizes` | `[number, ...number[]]` | — | ค่าที่เสนอใน select ขนาดหน้า |
| `showPageSize` | `boolean` | `false` | แสดงตัวเลือกขนาดหน้า |
| `read` / `write` | ฟังก์ชัน | — | ปรับแต่งการเก็บการแบ่งหน้า |
| `onPageNumberChange` | async callback | — | callback การเปลี่ยนหมายเลขหน้า; อาจ reject เพื่อย้อนกลับ |
| `onPageSizeChange` | async callback | — | callback การเปลี่ยนขนาดหน้า; อาจ reject เพื่อย้อนกลับ |
| `onPageChanged` | async callback | — | callback การเปลี่ยนหน้ารวม |
| `loading` | `'none' \| 'start' \| 'end'` | `'none'` | ตำแหน่งตัวบ่งชี้กำลังโหลด |
| `ofTotalPagesKey`, `perPageKey`, `totalItemsKey1`, `totalItemsKey2`, `totalCommaKey` | เนื้อหาหน้า | ค่าเริ่มต้น i18n | คีย์ข้อความยอดรวม/หน้า |
| `alignContent` | ค่า flex align-content | — | เลย์เอาต์เนื้อหาการแบ่งหน้า |
| `gapX`, `gapY` | `HxGap` | `gapX: 'xs'` | ช่องว่างระหว่างคอนโทรลการแบ่งหน้า |

โหนด pagination รองรับ `$visible`, `$change`, `$model`/`$field`, พร็อพ flex/เลย์เอาต์ร่วม, DOM groups และ `$tooltip` ไม่รองรับ `$disabled` ดู [Pagination](/components/pagination)

```ts
pagination({
	$field: 'paging',
	allowedPageSizes: [10, 20, 50],
	showPageSize: true,
	onPageChanged: async () => (void 0)
});
```

#### Demo: structure

```tsx
import {ERO} from '@hxbl/data';
import {
	actions,
	badge,
	box,
	button,
	buttonBar,
	flex,
	grid,
	input,
	label,
	page,
	pagination,
	panel,
	renderPage,
	table,
	tabs
} from '@hxbl/page';

const model = ERO.reactive({
	selected: 'None',
	profile: {name: 'Ada Lovelace', email: 'ada@example.com'},
	orders: [
		{id: 'SO-1001', customer: 'Ada Lovelace', status: 'Open'},
		{id: 'SO-1002', customer: 'Grace Hopper', status: 'Shipped'},
		{id: 'SO-1003', customer: 'Alan Turing', status: 'Open'}
	],
	paging: {pageNumber: 1, pageSize: 10, totalPages: 4, totalItems: 36}
});

const mark = (name: string) => (_event: unknown, boundModel: unknown) => {
	if (boundModel != null) {
		const target = boundModel as {selected?: string};
		target.selected = name;
	}
};

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
			actions({
				leading: 'Row actions',
				tailing: [
					button('Edit', {$events: {onClick: mark('edit')}}),
					button('Delete', {color: 'danger', $events: {onClick: mark('delete')}})
				]
			}),
			label('Last action:'),
			label({$field: 'selected', color: 'success', opaque: true, paddingX: 'sm', borderRadius: 'sm'})
		]),
		buttonBar({
			leading: [button('Back', {variant: 'ghost'})],
			tailing: [button('Cancel', {variant: 'outline'}), button('Save', {color: 'primary'})]
		}),
		panel({title: label('Customer'), collapsible: true, bodyColumns: 12, bodyGapX: 'md'}, [
			tabs({
				gridColumnSpan: 12,
				content: [
					{
						mark: 'profile',
						header: 'Profile',
						body: grid.c12({gridColumnSpan: 12, gapX: 'md'}, [
							input({$field: 'profile.name', gridColumnSpan: 6, $label: 'Name'}),
							input({$field: 'profile.email', gridColumnSpan: 6, $label: 'Email'})
						]),
						defaultActive: true
					},
					{
						mark: 'orders',
						header: 'Orders',
						body: grid.c12({gridColumnSpan: 12, gapX: 'md'}, [
							table({
								$field: 'orders',
								gridColumnSpan: 12,
								rowIndex: true,
								headers: [{title: 'Order', width: 110}, {title: 'Customer'}, {title: 'Status'}],
								columns: [
									{content: label({$field: 'id'})},
									{content: label({$field: 'customer'})},
									{content: badge({$field: 'status', color: 'info', variant: 'outline'})}
								]
							})
						])
					}
				]
			})
		]),
		box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'sm'}, [
			pagination({
				$field: 'paging',
				allowedPageSizes: [10, 20, 50],
				showPageSize: true
			})
		])
	])
);
```
