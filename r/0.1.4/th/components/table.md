# Table

## การใช้งานพื้นฐาน

ตารางข้อมูลที่รองรับส่วนหัวหลายแถว การรวมเซลล์ แถวซ้อน แถวกลุ่ม และคอลัมน์ดัชนีแถวแบบเลือกได้ เรนเดอร์ `<div>` ด้วยเลย์เอาต์ CSS grid

```tsx
// Basic table: each cell binds to a field of the row model
const model = ERO.reactive({
    employees: [
        {id: 'A001', name: 'Alice', department: 'Engineering'},
        {id: 'A002', name: 'Bob', department: 'Marketing'}
    ]
});

<HxTable
    $model={model}
    $field="employees"
    headers={[
        {title: 'ID', width: 64},
        {title: 'Name'},
        {title: 'Department'}
    ]}
    columns={[
        {content: <HxLabel $field="id"/>},
        {content: <HxLabel $field="name"/>},
        {content: <HxLabel $field="department"/>}
    ]}/>
```

```tsx
// Multi-row header with merged cells
<HxTable
    $model={model}
    $field="employees"
    headers={[
        {title: 'ID', rows: 2, width: 64},
        {title: 'Person', cols: 3},
        {title: 'Score', rows: 2, width: 100},
        {title: 'Name', row: 2},
        {title: 'Age', row: 2},
        {title: 'Department', row: 2}
    ]}
    columns={[
        {content: <HxLabel $field="id"/>},
        {content: <HxLabel $field="name"/>},
        {content: <HxLabel $field="age"/>},
        {content: <HxLabel $field="department"/>},
        {content: <HxLabel $field="score"/>}
    ]}/>
```

```tsx
// With row index column
<HxTable $model={model} $field="employees" rowIndex rowIndexMinWidth={48}
         headers={headers} columns={columns}/>
```

## พร็อพ

| พร็อพ | ชนิด | ค่าเริ่มต้น | คำอธิบาย |
|------|------|---------|-------------|
| `headers` | `HxTableHeaderCells` | — | เซลล์ส่วนหัว; ต้องเป็นเมทริกซ์ที่สมบูรณ์ (ดูด้านล่าง) |
| `columns` | `HxTableColumnCells \| HxTableColumnCellsFunc` | — | เซลล์คอลัมน์ หรือฟังก์ชันที่คืนเซลล์เหล่านั้นต่อแถวข้อมูล |
| `fixedStartColumns` | `number` | — | จำนวนคอลัมน์นำหน้าที่ตรึง (sticky) ที่ขอบ inline-start ขณะเลื่อนแนวนอน; `0` ถือว่าปิด |
| `fixedEndColumns` | `number` | — | จำนวนคอลัมน์ท้ายที่ตรึง (sticky) ที่ขอบ inline-end ขณะเลื่อนแนวนอน; `0` ถือว่าปิด |
| `rowIndex` | `boolean` | `false` | แสดงคอลัมน์ดัชนีแถว |
| `rowIndexMinWidth` | `number` | `40` | ความกว้างขั้นต่ำเป็น px ของคอลัมน์ดัชนีแถว |
| `rowIndexMaxWidth` | `number` | `48` | ความกว้างสูงสุดเป็น px ของคอลัมน์ดัชนีแถว; ถูกเพิกเฉยเมื่อน้อยกว่า `rowIndexMinWidth` |
| `border` | `boolean` | `true` | แสดงเส้นขอบ |
| `borderRadius` | `HxBorderRadius` | `'md'` | รัศมีมุม |
| `columnGridLines` | `boolean` | `false` | แสดงเส้นกริดคอลัมน์ระหว่างคอลัมน์ |
| `rowGridLines` | `boolean` | `false` | แสดงเส้นกริดแถวระหว่างแถวข้อมูล (ดู [Grid Lines](#grid-lines)) |
| `stripeRow` | `boolean` | `true` | แสดงพื้นหลังแถวสลับสี |
| `scrollHeight` | `number` | — | ความสูงสูงสุดของส่วนหัวและเนื้อหาเป็น px; แถบเลื่อนแนวตั้งจะปรากฏเมื่อเนื้อหาเกิน และส่วนหัวยังตรึงที่ด้านบนขณะเลื่อน |
| `renderAsForm` | `boolean` | `false` | รับอ็อบเจกต์เป็นแถวเดียวเพื่อจำลองการเรนเดอร์แบบฟอร์ม; มักใช้กับ `ignoreHeaders` อ็อบเจกต์เรนเดอร์เป็นหนึ่งแถว อาร์เรย์เรนเดอร์เหมือนแถวปกติโดยปิด hover ของแถว และ null/undefined ถือเป็นอาร์เรย์ (แสดงแถวไม่มีข้อมูลเมื่อว่าง) |
| `nestedRow` | `boolean` | `false` | ตารางอาจมีเซลล์ซ้อนหรือไม่; ต้องตั้งเป็น `true` เมื่อฟังก์ชัน `columns` คืนเซลล์ที่มีเซลล์ซ้อน (อาร์เรย์ `columns` แบบตรวจจับอัตโนมัติ) |
| `nestedRowOperatorWidth` | `number` | `32` | ความกว้างเป็น px ของคอลัมน์ตัวดำเนินการขยาย/พับเมื่อไม่ได้ใช้คอลัมน์ดัชนีแถวร่วมกัน |
| `nestedRowHover` | `boolean` | `false` | แถวซ้อนมีไฮไลต์ hover ของตัวเองหรือไม่ เมื่อ `true` (พร้อม `nestedRowIndependentHover`): hover เซลล์ซ้อนจะไฮไลต์มันพร้อมเซลล์ตัวดำเนินการ; เมื่อ `true` (ไม่ขึ้นกับ): เซลล์ซ้อนเข้าร่วมไฮไลต์แถวมาตรฐาน; เมื่อ `false`: hover เซลล์ซ้อนจะไฮไลต์เซลล์มาตรฐานแทน |
| `nestedRowIndependentHover` | `boolean` | `true` | hover ของแถวซ้อนทำงานเป็นอิสระจากเซลล์มาตรฐานหรือไม่ (ทั้งสองทิศทาง); เซลล์กลุ่ม hover อิสระเสมอ |
| `ignoreHeaders` | `boolean` | `false` | ข้ามการเรนเดอร์ส่วนหัว (แถวกริดแรกเป็นแถวเนื้อหา) |
| `noDataKey` | `ReactNode` | `'~HxCommon.TableNoData'` | ข้อความหรือคีย์ i18n สำหรับแถวไม่มีข้อมูล |
| `pagination` | `HxTablePaginationProps<PT>` | — | เรนเดอร์แถบแบ่งหน้าส่วนท้าย ([ดูด้านล่าง](#pagination-sort-and-filter)) |
| `buttons` | `HxTableButtonsProps` | — | ปุ่มการทำงานส่วนท้ายและเนื้อหาที่กำหนดเอง ([ดูด้านล่าง](#footer-bar)) |
| `footerLayout` | `HxTableFooterLayout` | `'page-end'` | เลย์เอาต์ส่วนท้าย: `'page-end'` วางการแบ่งหน้าที่ปลายและปุ่มที่ต้น, `'page-start'` สลับกัน |
| `acrossPagesRemoveQueue` | `boolean` | `true` | คิวลบเก็บแถวที่เลือกในหน้าอื่นไว้หรือไม่; `false` เก็บเฉพาะแถวของหน้าปัจจุบันในคิว |
| `sortColumns` | `HxTableSortColumns` | — | คอลัมน์ที่เรียงได้และทิศทางเริ่มต้น ([ดูด้านล่าง](#pagination-sort-and-filter)) |
| `filterColumns` | `HxTableFilterColumns` | — | คอลัมน์กรองและค่าเริ่มต้น ([ดูด้านล่าง](#pagination-sort-and-filter)) |
| `fuzzyFilter` | `HxTableFuzzyFilterMode` | `'none'` | โหมดทริกเกอร์ตัวกรอง fuzzy: `'none'` / `'enter'` / `'enter+blur'` / `'change'` ([ดูด้านล่าง](#pagination-sort-and-filter)) |
| `fuzzyPlaceholderKey` | `ReactNode` | `'~HxCommon.TableFuzzyPlaceholder'` | ข้อความหรือคีย์ i18n สำหรับข้อความตัวแทนอินพุต fuzzy ([ดูด้านล่าง](#pagination-sort-and-filter)) |
| `sortPopupZIndex` | `number` | — | z-index ของป็อปอัปเรียง |
| `sortPopupGapToEdge` | `number` | — | ระยะห่างขั้นต่ำระหว่างป็อปอัปเรียงกับขอบวิวพอร์ต |
| `filterPopupZIndex` | `number` | — | z-index ของป็อปอัปกรอง |
| `filterPopupGapToEdge` | `number` | — | ระยะห่างขั้นต่ำระหว่างป็อปอัปกรองกับขอบวิวพอร์ต |
| `onCriteriaChanged` | `HxTableOnCriteriaChanged<T>` | — | ตัวจัดการการเปลี่ยนสำหรับเกณฑ์การแบ่งหน้า/เรียง/กรอง — เป็นฮุกดึงข้อมูลแบบเลือกได้ — resolve รับการเปลี่ยน, reject ย้อนกลับ ([ดูด้านล่าง](#pagination-sort-and-filter)) |
| `renderPrepare` | `HxTableDataRenderPreparer<T>` | — | หาแถวที่จะเรนเดอร์จากโมเดลและเกณฑ์ปัจจุบัน ([ดูด้านล่าง](#pagination-sort-and-filter)) |
| `$model` | `HxObject<T>` | — | **จำเป็น** โมเดลรีแอกทีฟ (ส่งต่อไปยังลูกโดยอัตโนมัติ) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | **จำเป็น** พาธฟิลด์ของโมเดล |

## HxTableHeaderCell

| ฟิลด์ | ชนิด | คำอธิบาย |
|-------|------|-------------|
| `title` | `ReactNode` | ชื่อส่วนหัว |
| `width` | `string \| number` | ความกว้างแทร็กคอลัมน์ ตัวเลขสร้าง `minmax(<n>px, auto)` (เป็นค่าต่ำสุด คอลัมน์จึงขยายได้); สตริงที่มีการเรียกฟังก์ชัน CSS (`minmax()`, `fit-content()`, `calc()`, …), ลงท้ายด้วย `fr` หรือมี `auto` ถูกใช้เป็นแทร็กตามเดิม; สตริงอื่นกลายเป็นค่าต่ำสุดของแทร็ก `minmax(<width>, auto)` |
| `indent` | `HxPadding` | padding inline ของเซลล์ |
| `row` | `number` | หมายเลขแถว (เริ่มที่ 1); จำเป็นสำหรับเซลล์ที่ไม่อยู่ในแถวแรก |
| `col` | `number` | หมายเลขคอลัมน์ (เริ่มที่ 1); ค่าเริ่มต้นตามลำดับการประกาศ |
| `rows` | `number` | จำนวนแถวที่เซลล์พาด; จำเป็นเฉพาะเมื่อ >= 2 |
| `cols` | `number` | จำนวนคอลัมน์ที่เซลล์พาด; จำเป็นเฉพาะเมื่อ >= 2 |

ไม่มีฟิลด์ `tipTitle` / `tipContent`; ฝัง tooltip ในโหนด `title` หากต้องการ `minWidth` และ `maxWidth` ประกาศในชนิดแต่ **ไม่ถูกนำไปใช้** โดยเลย์เอาต์ — มีเพียง `width` ที่ควบคุมขนาด

ส่วนหัวต้องเป็นเมทริกซ์ ช่องว่างถูกเติมอัตโนมัติด้วยเซลล์ช่วยว่าง; เซลล์ซ้อนทับถูกเพิกเฉยพร้อมบันทึกข้อผิดพลาดในคอนโซล

## HxTableColumnCell

แต่ละรายการของ `columns` (หรือที่คืนโดยฟังก์ชัน `columns`) อธิบายเซลล์เนื้อหาหนึ่งเซลล์ต่อแถวข้อมูล: `content` (เรนเดอร์โดยแทรกโมเดลแถว), `indent` สำหรับ padding inline, และฟิลด์การรวมเดียวกับเซลล์ส่วนหัว: `row`, `col`, `rows`, `cols` จำนวนคอลัมน์ต้องตรงกับ `headerColumnCount`; เซลล์ที่รวมต้องอยู่ภายในเมทริกซ์ส่วนหัว

## แถวซ้อนและแถวกลุ่ม

เมื่อ `columns` เป็นฟังก์ชัน เซลล์ที่คืนสามารถต่อแถวเพิ่มเติมใต้แถวข้อมูลที่ระบุได้ สิ่งนี้มองไม่เห็นจากอาร์เรย์ `columns` แบบสแตติก — เซลล์กลุ่มมักใช้กับบางแถว ไม่ใช่ทุกแถว

### เซลล์ซ้อน

การต่ออิลิเมนต์หนึ่งที่มี `nested: true` (ชนิด `HxTableNestedCell`) ที่ท้ายอาร์เรย์ที่คืน จะเพิ่มแถวซ้อนที่ขยายได้ใต้ทุกแถวข้อมูล เซลล์ซ้อนพาดทุกคอลัมน์ยกเว้นคอลัมน์แรก (เซลล์ตัวดำเนินการขยาย/พับ):

```tsx
const columns: HxTableColumnCells = [
    {content: <HxLabel $field="id"/>},
    {content: <HxLabel $field="name"/>},
    {content: <HxLabel $field="department"/>},
    {
        nested: true,
        content: <HxLabel $field="detail"/>
    }
];
```

- ตัวดำเนินการขยาย/พับ (+/−) ใช้คอลัมน์ดัชนีแถวร่วมกันเมื่อเปิด `rowIndex`; มิฉะนั้นคอลัมน์ตัวดำเนินการกว้าง `nestedRowOperatorWidth` px ถูกแทรกเป็นคอลัมน์แรก
- เมื่อตัวดำเนินการใช้คอลัมน์ดัชนีแถวร่วมกัน การ hover มันจะสลับหมายเลขแถวเป็นไอคอนตัวดำเนินการ; มิฉะนั้นแสดงหมายเลขแถว
- แถวซ้อนยุบเป็นความสูงศูนย์; การขยายมันจะขยายแถว เมื่อตารางที่มีเซลล์ซ้อนไม่มีคอลัมน์ `rowIndex` ต้องตั้ง `nestedRow` เป็น `true` (เมื่อเปิด `rowIndex` หรือมีอาร์เรย์ `columns` แบบสแตติก ตรวจหาอัตโนมัติ)

### เซลล์กลุ่ม

การต่ออาร์เรย์อีกหนึ่งชุดที่ท้ายเซลล์ที่คืน จะเพิ่มแถวกลุ่มใต้แถวมาตรฐาน อาร์เรย์มีเซลล์กลุ่มมาตรฐาน (`HxTableColumnCell` ธรรมดา ตามกริดคอลัมน์ของตาราง รวมถึงคอลัมน์ดัชนีแถว / ตัวดำเนินการ) และเซลล์กลุ่มแบบเต็มบรรทัดแบบเลือกได้:

- **เซลล์กลุ่มมาตรฐาน** — `HxTableColumnCell` ธรรมดา; วางบนกริดคอลัมน์เหมือนแถวปกติ รองรับการรวม `cols` / `rows` และ `content`
- **เซลล์กลุ่มแบบเต็มบรรทัด** — ประกาศด้วย `fullLine: true` (ชนิด `HxTableGroupFullLineCell`); คว้าทุกคอลัมน์อัตโนมัติ เพิกเฉย `col` / `cols` และตรึงที่ขอบ inline-start เสมอ (ความกว้างตั้งเป็นความกว้างตารางเต็ม sehingga คงอยู่ขณะเลื่อนแนวนอน)
- เมื่อเซลล์กลุ่มพาดหลายแถว (`rows >= 2` หรือมีเซลล์เต็มบรรทัดหลายเซลล์ซ้อนกัน) เซลล์ที่เริ่มในแถวอื่นที่ไม่ใช่แถวแรกต้องตั้ง `row` (เริ่มที่ 1 **เริ่มนับใหม่ที่ 1 ภายในเซลล์กลุ่ม** ไม่ว่าเซลล์มาตรฐานจะใช้กี่แถว)
- เซลล์มาตรฐานและเซลล์เต็มบรรทัดผสมกันได้: เซลล์มาตรฐานสร้างรูปแบบบรรทัดกลุ่มแรก จากนั้นเซลล์เต็มบรรทัดแต่ละเซลล์ใช้ทั้งบรรทัดถัดไป
- เซลล์กลุ่มถูกต่อหลังเซลล์ซ้อน (เมื่อมีทั้งสอง) และแถวกลุ่มใช้เฉพาะกับแถวข้อมูลที่สร้างมัน

```tsx
// "columns" function appending group rows under low/high-score rows
const columns: HxTableColumnCellsFunc = ($model, array, row, rowIndex) => {
    const score = row.score as number;
    const stdCells: HxTableColumnCells = [
        {content: <HxLabel $field="id"/>},
        {content: <HxLabel $field="name"/>},
        {content: <HxLabel $field="score"/>}
    ];
    if (score < 80) {
        // standard group cells following the column grid
        return [...stdCells, [
            {content: 'Remark', cols: 2},
            {content: `Low score (${score}), attention required`, cols: 4}
        ]];
    }
    if (score >= 90) {
        // full-line group cell grabbing all columns
        return [...stdCells, [
            {fullLine: true, content: `Excellent score (${score})`}
        ]];
    }
    return stdCells;
};
```

## การเลื่อนแนวตั้ง

การตั้ง `scrollHeight` จำกัดความสูงของเนื้อหาตาราง (ส่วนหัวและเนื้อหา) เป็น px; เมื่อเนื้อหาเกิน แถบเลื่อนแนวตั้งจะปรากฏ ส่วนหัวมองเห็นได้ขณะเลื่อน: เซลล์ส่วนหัวตรึงที่ด้านบนของคอนเทนเนอร์เลื่อน (เซลล์ของแถวส่วนหัวแต่ละแถวเก็บออฟเซ็ต sticky ของตัวเอง รองรับส่วนหัวหลายแถว) คอลัมน์ยังล้นแนวนอนได้เมื่อความกว้างรวมเกินความกว้างตาราง; ส่วนหัวเลื่อนตามแนวนอน เมื่อเปิด `rowIndex` คอลัมน์ดัชนีแถวตรึงที่ขอบ inline-start ขณะเลื่อนแนวนอน (เซลล์ส่วนหัวของมันทับซ้อนเซลล์ส่วนหัว sticky-top อื่นที่ซ้อนเหนือเซลล์เนื้อหาปกติ) `fixedStartColumns` / `fixedEndColumns` ตรึงคอลัมน์แรก/สุดท้าย N คอลัมน์ที่ขอบ inline-start / inline-end แบบเดียวกัน (วัดต่อคอลัมน์กริด จึงใช้กับส่วนหัวหลายแถวและเซลล์รวมได้); ขอบเขตของคอลัมน์ตรึงสุดท้ายวาดด้วยสีเส้นขอบ `--hx-border-color-fix` ที่แข็งกว่าเพื่อให้ต่างจากเส้นกริดปกติ แถวไม่มีข้อมูลพาดทุกคอลัมน์และยังตรึงที่ขอบ inline-start รักษาพื้นที่ hover ไว้ขณะเลื่อน

### คอลัมน์ตรึง

`fixedStartColumns` และ `fixedEndColumns` นับคอลัมน์กริด รวมถึงคอลัมน์ดัชนีแถว ตัวอย่างตรึงคอลัมน์ดัชนีแถวและ ID ไว้ที่ต้น และ Score ไว้ที่ปลาย; เลื่อนตารางไปด้านข้างเพื่อดูว่าพวกมันคงอยู่

## เส้นกริด

`columnGridLines` และ `rowGridLines` วาดเส้นขอบบางบนขอบภายในของกริด:

- **เส้นกริดคอลัมน์** อยู่ระหว่างคอลัมน์; ขอบนอกของคอลัมน์สุดท้ายไม่มีเส้น
- **เส้นกริดแถว** (`rowGridLines`) อยู่ระหว่างแถวข้อมูล ไม่มีเส้นที่ขอบล่างของแถวข้อมูลสุดท้าย — ขอบนั้นเป็นขอบล่างของตารางเองอยู่แล้ว และเส้นกริดแถวที่นั่นจะทำให้ซ้ำ
- เซลล์ที่ไปไม่ถึงปลายบล็อกของเทมเพลตแถว (เซลล์ที่รวมแนวตั้งพาดแถวกริดมากกว่าข้างเคียง) วาดเส้นขอบล่างของตัวเองเสมอ นี่เป็นขอบของเซลล์เอง ไม่ใช่เส้นกริด จึงไม่มีตัวตั้งค่าสลับมัน; มันยังมองเห็นได้แม้ในแถวข้อมูลสุดท้ายเพราะด้านล่างเป็นภายในช่วงพาดแนวตั้ง ไม่ใช่ขอบล่างตาราง

## การแบ่งหน้า การเรียง และการกรอง

การแบ่งหน้า การเรียง และการกรองรวมเป็น **ไปป์ไลน์เกณฑ์** เดียว: พร็อพประกาศพวกมัน และสองฟังก์ชันขับเคลื่อนพวกมัน

- `pagination` / `sortColumns` / `filterColumns` — ประกาศแถบส่วนท้าย คอลัมน์ที่เรียงได้ และคอลัมน์กรอง พร้อมเกณฑ์เริ่มต้น (ค่าการแบ่งหน้าอ่านจากโมเดลการแบ่งหน้า ทิศทางเรียงจาก `defaultMethod` ของแต่ละคอลัมน์ ค่ากรองจาก `defaultValue` ของแต่ละคอลัมน์)
- `fuzzyFilter` — โหมดทริกเกอร์ตัวกรอง fuzzy: `'none'` ไม่เรนเดอร์อินพุต fuzzy; `'enter'` ส่งเมื่อกด Enter เท่านั้น; `'enter+blur'` ส่งเมื่อ blur ด้วยเมื่อข้อความเปลี่ยน (ข้อความที่มองเห็นจึงตรงกับเกณฑ์ที่ใช้หลังออกจากฟิลด์เสมอ); `'change'` ส่งแบบ debounce ขณะพิมพ์ (เหมาะกับฝั่งไคลเอนต์ สิ้นเปลืองฝั่งเซิร์ฟเวอร์) การกด Enter ปลอดภัยกับ IME (Enter ที่ยืนยันการเรียบเรียงไม่ส่ง) และถูก debounce ดังนั้นการกดเร็ว ๆ ยุบเป็นการเปลี่ยนเดียว debounce ของ `'change'` และ Enter ทำงานที่ 200 ms; การส่งเมื่อ blur ของ `'enter+blur'` ทำงานทันที และเฉพาะเมื่อข้อความต่างจากค่าที่ส่งล่าสุด
- `fuzzyPlaceholderKey` — ข้อความหรือคีย์ i18n ที่แสดงในอินพุต fuzzy; ตั้งผ่าน `configHxTable` ได้ด้วย ค่าเริ่มต้น (`~HxCommon.TableFuzzyPlaceholder`) ลงท้ายด้วย "enter to search" — เมื่อโหมด `fuzzyFilter` ไม่ส่งเมื่อกด Enter (`'change'`) ให้ปรับถ้อยคำผ่าน `configHxTable` หรือพร็อพนี้; การเก็บถ้อยคำส่วนกลางเดียวดีกว่าการแทนที่ต่อตาราง
- `onCriteriaChanged` — ตัวจัดการการเปลี่ยน เรียกทุกครั้งที่เกณฑ์เปลี่ยน เป็นตัวเลือก: แถบแบ่งหน้าจะเรนเดอร์จากประกาศ `pagination` และแถบเครื่องมือจากประกาศ `sortColumns` / `filterColumns` / `fuzzyFilter` ไม่ว่าตัวจัดการนี้จะมีหรือไม่ หากไม่มี จะไม่มีการดึงข้อมูล — การเปลี่ยนเกณฑ์อยู่ในเครื่อง (การตัดฝั่งไคลเอนต์และ `renderPrepare`); ให้ส่งมันสำหรับตารางฝั่งเซิร์ฟเวอร์
- `renderPrepare` — หาแถวที่จะเรนเดอร์จากโมเดลและเกณฑ์ปัจจุบัน

`pagination` / `sortColumns` / `filterColumns` / `fuzzyFilter` เริ่มต้นไปป์ไลน์ในการเรนเดอร์แรก; การเปลี่ยนพวกมันในการเรนเดอร์ครั้งหลังรองรับ ตารางกระทบยอดเกณฑ์ที่ใช้: รายการที่นิยามยังอยู่คงไว้ รายการที่นิยามหายไป (หรือชนิดตัวกรองเปลี่ยน) ถูกตัดออก fuzzy/pagination ถูกทิ้งเมื่อประกาศหายไป และ pagination ถูกเริ่มต้นเมื่อปรากฏ เมื่อเกณฑ์ที่ใช้เปลี่ยนจริง เหตุการณ์เกณฑ์ `'props-change'` จะยิงผ่าน `onCriteriaChanged` และแถบเครื่องมือกับเนื้อหาวาดใหม่ อย่างไรก็ตาม ให้ประกาศเป็นสแตติกเมื่อทำได้ — ทุกการเปลี่ยนเสียการดึงข้อมูลหนึ่งครั้งเมื่อส่งตัวจัดการ และอ็อบเจกต์ที่สร้างใหม่ในบรรทัดทริกเกอร์การกระทบยอด (ราคาถูก) ทุกครั้งที่โฮสต์เรนเดอร์ใหม่

### ไปป์ไลน์เกณฑ์

การเปลี่ยนแต่ละครั้ง (ขนาดหน้า หมายเลขหน้า การเรียง การกรอง fuzzy หรือการเปลี่ยนพร็อพประกาศ) สร้างสแนปช็อตเกณฑ์ `HxTableDataCriteria` — ส่วนที่เปลี่ยนบวกทุกอย่างที่สะสมมา:

```tsx
interface HxTableDataCriteria {
    type: 'props-change' | 'page-size-change' | 'page-number-change' | 'sort-change' | 'filter-change' | 'clear-sort-and-filter' | 'fuzzy-change';
    pagination?: HxPaginationData;   // { pageNumber, pageSize, totalPages, totalItems }
    sort?: HxTableSortCriteria;      // [{ key, method: 'asc' | 'desc' }]
    filter?: HxTableFilterCriteria;  // [{ key, method?, value? }]
    fuzzy?: HxTableFuzzyCriteria;    // parsed words: and/or arrays, see below
}
```

สแนปช็อตถูกส่งให้ `onCriteriaChanged($model, data, context)`:

- **สแนปช็อตแก้ไขได้** — การปรับที่ทำในตัวจัดการ (เช่น คำนวณ `totalPages` ใหม่หลังดึงข้อมูล) ถูกเก็บไว้ในเกณฑ์ที่ใช้
- **Resolve** เพื่อรับ: เกณฑ์อัปเดตและเนื้อหาตารางเรนเดอร์ใหม่ตามนั้น
- **Reject** เพื่อยกเลิก: การโต้ตอบถูกย้อนกลับและเกณฑ์ก่อนหน้ายังอยู่

ขณะเรนเดอร์ เนื้อหารัน `renderPrepare($model, data, context)` ด้วยเกณฑ์ปัจจุบันแล้วตัดแถวที่คืนตามค่าของโมเดลการแบ่งหน้า — หมายเลขหน้าเกินช่วงจะถอยกลับไปหน้าสุดท้าย (25 รายการ หน้า 5 ขนาด 10 → 5 รายการสุดท้าย)

การเปลี่ยนหน้า — ด้วยหมายเลขหน้าหรือขนาดหน้า — ยังคืนตำแหน่งการเลื่อนเนื้อหาไปด้านบนและ inline-start การเปลี่ยนตัวกรอง เรียง และ fuzzy คงตำแหน่งปัจจุบัน: ชุดผลลัพธ์ของพวกมันมักเปลี่ยนในที่เดิม และเบราว์เซอร์จำกัดตำแหน่งเฉพาะเมื่อเนื้อหาใหม่ไม่ยาวเท่าเดิม

### onCriteriaChanged

ตัวจัดการการเปลี่ยน เรียกสำหรับ **ทุก** การเปลี่ยนเกณฑ์ — ขนาดหน้า หมายเลขหน้า การเรียง การกรอง fuzzy และการเปลี่ยนพร็อพประกาศ (`type: 'props-change'`) Resolve รับการเปลี่ยน; reject ยกเลิกและย้อนกลับ (การดึงข้อมูลล้มเหลวคงหน้าก่อนหน้า) สแนปช็อตแก้ไขได้ และหลังการเรนเดอร์เนื้อหาครั้งถัดไป ตารางจะเปรียบเทียบ pagination ของเกณฑ์กับโมเดลการแบ่งหน้าและเขียนข้อต่างกลับอย่างเงียบ ๆ — ดังนั้นการแก้ที่คุณทำบน `data.pagination` (ยอดรวม หมายเลขหน้าที่แก้) จึงไปถึงแถบส่วนท้ายโดยไม่ต้องทำงานเพิ่ม

วิธีเขียนขึ้นอยู่กับว่าข้อมูลอยู่ที่ไหน:

- **ฝั่งเซิร์ฟเวอร์** (โมเดลถือหนึ่งหน้า): ดึงแถวใหม่เข้าโมเดล แล้วแก้ยอดรวมบนสแนปช็อต — และหมายเลขหน้าเมื่อหน้าที่ขอเกินยอดรวม

```tsx
const onCriteriaChanged: HxTableOnCriteriaChanged<Model> = async (_, data) => {
    const {pageNumber = 1, pageSize = 10} = data.pagination!;
    const {rows, total} = await fetchApi('/api/employees', {pageNumber, pageSize});
    model.employees = rows;
    data.pagination!.totalItems = total;
    data.pagination!.totalPages = Math.ceil(total / pageSize);
    if (pageNumber > data.pagination!.totalPages) {
        data.pagination!.pageNumber = 1;
    }
};
// renderPrepare omitted — resolving the promise is the whole contract
```

- **ฝั่งไคลเอนต์** (โมเดลถือทุกอย่าง): มักเพียง resolve — การเรียง กรอง fuzzy และเปลี่ยนหมายเลขหน้าไม่เปลี่ยนชุดข้อมูล และการเปลี่ยนขนาดหน้าถูกแก้ให้อัตโนมัติขณะ `totalItems` ยังเท่ากับความยาวชุดข้อมูลทั้งหมด (ดูข้อควรระวังใต้ `renderPrepare`) งานจริงอยู่ใน `renderPrepare` (ด้านล่าง)
- **ไฮบริด** (แถวดึงจากเซิร์ฟเวอร์ fuzzy/กรอง/เรียงใช้กับหน้าปัจจุบันในเครื่อง): resolve แล้วให้ `renderPrepare` ทำงานในเครื่อง

หมายเหตุ: เพราะโมเดลถือเพียงหนึ่งหน้า การตัดฝั่งเซิร์ฟเวอร์จำกัด `pageNumber` เป็น `1` คอลัมน์ดัชนีแถวจึงเริ่มที่ `1` ใหม่ทุกหน้า — มีเพียงโหมดฝั่งไคลเอนต์ที่Continuedข้ามหน้า ตัวจัดการที่ไม่แก้ยอดรวมทิ้งแถบแบ่งหน้าไว้ที่ค่าก่อนหน้า

### การทำงานพร้อมกัน

มีคำขอเปลี่ยนเกณฑ์ได้ครั้งละหนึ่งรายการเท่านั้น สแนปช็อตเกณฑ์ถูกอ่านจากเกณฑ์ที่ใช้เมื่อการเปลี่ยนเริ่มและเขียนกลับหลัง `onCriteriaChanged` resolve และการตอบกลับระยะไกลอาจกลับมาในลำดับต่างจากที่ส่ง ดังนั้นการเปลี่ยนครั้งที่สองที่มาขณะครั้งแรกยังทำงานอยู่จะ **ถูกปฏิเสธทันที**: callback ของมันได้รับ `false` พร้อมข้อผิดพลาด เกณฑ์ที่ใช้ไม่ถูกแตะ และเนื้อหาไม่ถูกวาดใหม่

การปฏิเสธแทนการจัดคิว: คิวจะยังลงเอยด้วย "คำขอแรกสำเร็จ คำขอที่สองล้มเหลว" และไม่มีสถานะสุดท้ายที่สมเหตุสมผลให้ถอยกลับ — เป้าหมายของคำขอที่สองไม่เคยถูกใช้ ขณะที่คอนโทรลที่เริ่มมันแสดงมันไปแล้ว

แต่ละแหล่งทำอะไรเมื่อถูกปฏิเสธ:

- **Pagination** — `HxPagination` คืนหมายเลขหน้า / ขนาดหน้าเป็นค่าก่อนการโต้ตอบ ค่าที่แสดงจึงตรงกับเกณฑ์ที่ใช้เสมอ ขณะการเปลี่ยนของมันเองกำลังทำงาน มันยังคลุมแถบด้วยโอเวอร์เลย์กำลังโหลด (`pointer-events: auto`) และตั้ง `data-hx-temporary-paralysis` บน select ของหมายเลขหน้าและขนาดหน้า การเปลี่ยนครั้งที่สองจึงเริ่มจาก UI ไม่ได้
- **Sort / filter** — ป็อปอัปยังเปิดและไม่มีอะไรถูกใช้; สถานะการแก้ไขภายในยังอยู่ ผู้ใช้จึงยืนยันอีกครั้งภายหลังได้ การล้าง sort/filter ทำแบบเดียวกัน
- **Fuzzy** — ดู [the fuzzy divergence](#the-fuzzy-divergence)

การเปลี่ยนพร็อพประกาศ (`type: 'props-change'`) ไม่ถูกบล็อกโดยตัวป้องกันนี้โดยตั้งใจ: มันเป็นการเปลี่ยนใหญ่ และการบล็อกจะทิ้งตารางไว้ที่เกณฑ์ล้าสมัย มันอาจทับซ้อนกับคำขอผู้ใช้ที่เริ่มในช่วงเดียวกัน; ยอมรับได้

### โอเวอร์เลย์การปฏิเสธ

การเปลี่ยนที่ถูกปฏิเสธทุกครั้งแสดงโอเวอร์เลย์ `HxTableCriteriaChangeRequestRejected` ซึ่งส่งออกจาก `@hxbl/components` การแสดงโอเวอร์เลย์ที่ id ไม่มีเทมเพลตเป็น no-op เงียบ ดังนั้นไม่มีค่าใช้จ่ายจนกว่าแอปพลิเคชันจะเลือกใช้:

```tsx
<HxRoot>
	{/* anywhere under the root */}
	<HxToast id={HxTableCriteriaChangeRequestRejected} type="warn"
	         message="Please wait for the current change to finish"
	         dismissDelay={3000}/>
	<App/>
</HxRoot>
```

- แสดงโอเวอร์เลย์หนึ่งรายการต่อการทำงานที่ถูกปฏิเสธ — หนึ่งคลิกบนยืนยันของป็อปอัป หรือหนึ่ง fuzzy commit ต่อหน้าต่าง debounce 200 ms
- `$model` ของโอเวอร์เลย์ถือ `{type}` (`'page-number-change'`, `'sort-change'`, `'fuzzy-change'`, …) เทมเพลตจึงเปลี่ยนข้อความตามแหล่งได้
- ตั้งความหน่วงปิด: หากไม่ตั้ง การทำงานที่ถูกปฏิเสธจะทับถม toast ที่ผู้ใช้ต้องปิดเอง

### ความต่างของ fuzzy

Fuzzy เป็นแหล่งเดียวที่เจตนาย้อนกลับไม่ได้ เพราะเจตนาอยู่ในช่องอินพุตและเป็นของผู้ใช้ที่พิมพ์ ช่องเก็บสองค่า: ข้อความ และ `lastCommittedValue` ข้อความที่พยายามส่ง การส่งเลื่อน `lastCommittedValue` **ก่อน** เรียก `fuzzyChange` มันจึงเลื่อนแม้การเปลี่ยนไม่ถูกใช้

ดังนั้นจึงเหลือสองวิธีที่ไปถึงสถานะบนหน้าจอเดียวกัน — ช่องแสดงข้อความ X ขณะเกณฑ์ fuzzy ที่ใช้ยังถือค่าเก่า:

- **ถูกปฏิเสธโดยตัวป้องกัน** — คำขอไม่ถึง `onCriteriaChanged`
- **ส่งแล้วล้มเหลว** — คำขอออกไปและล้มเหลว; เนื้อหายังเก็บข้อมูลของข้อความ fuzzy ก่อนหน้า

ทั้งสองแก้ตัวเองในการส่ง fuzzy ที่สำเร็จครั้งถัดไป: แก้ข้อความ (โหมด `'change'` ส่งเมื่อ debounce ถัดไป) หรือกด Enter อีกครั้ง สังเกตว่า `'enter+blur'` **ไม่** ลองใหม่เมื่อ blur หลังการส่งที่ถูกปฏิเสธหรือล้มเหลว: ตัวจัดการ blur ข้ามเมื่อข้อความเท่ากับ `lastCommittedValue` ซึ่งเลื่อนไปแล้ว ต้องแก้ข้อความหรือกด Enter

ความแตกต่างนี้เป็นอิสระจาก concurrency — คำขอ fuzzy ที่ล้มเหลวใดก็ตามทิ้งสถานะเดียวกัน จึงเป็นคุณสมบัติของทริกเกอร์ fuzzy ไม่ใช่ตัวป้องกันการทำงานที่กำลังดำเนินการ

### renderPrepare

หาแถวที่เนื้อหาเรนเดอร์โดยใช้ตัวกรอง การเรียง และการแบ่งหน้า มันรัน **ทุกครั้งที่เนื้อหาเรนเดอร์** และรับอ็อบเจกต์เกณฑ์ **สด** — ไม่ใช่สำเนา — ซึ่งทำให้สัญญาการแบ่งหน้าด้านล่างทำงาน คำและเกณฑ์ fuzzy มาถึงแบบ **แยกวิเคราะห์แล้ว** — อาร์เรย์ `and` / `or` ของคำ ไม่ใช่ข้อความที่พิมพ์ — `renderPrepare` จึงใช้ความหมายการจับคู่เอง (ป็อปอัปตัวกรองแปลงกลับเป็นข้อความเฉพาะเพื่อแสดงผล) ตารางยังตัดแถวที่คืนตามค่าของโมเดลการแบ่งหน้า; หมายเลขหน้าเกินช่วงถอยกลับไปหน้าสุดท้าย (25 รายการ หน้า 5 ขนาด 10 → 5 รายการสุดท้าย)

- **ฝั่งเซิร์ฟเวอร์**: มักไม่ตั้ง — โมเดลถือแถวที่จะแสดงอยู่แล้ว; ตั้งเฉพาะสำหรับการประมวลผลเพิ่มต่อการเรนเดอร์บนแถวที่ดึงมา
- **ฝั่งไคลเอนต์**: ใช้ตัวกรองและการเรียงกับชุดข้อมูลทั้งหมดในหน่วยความจำ คืนแถวที่ตรง และแก้ pagination ที่กรองแล้ว (สัญญาด้านล่าง)

```tsx
const model = ERO.reactive({
    employees: [...],
    pagination: {pageNumber: 1, pageSize: 5, totalPages: 2, totalItems: 8}
});

<HxTable
    $model={model}
    $field="employees"
    headers={headers}
    columns={columns}
    rowIndex
    pagination={{ $model: model, $field: 'pagination', allowedPageSizes: [5, 10] }}
    onCriteriaChanged={async () => {
        // resolving is enough — the filtered totals are fixed in renderPrepare
    }}
    renderPrepare={(_, criteria) => {
        let rows = applyFilterAndSort(model.employees, criteria);
        if (criteria.pagination != null) {
            // fix the filtered pagination by MUTATING criteria.pagination in place
            criteria.pagination.totalItems = rows.length;
            criteria.pagination.totalPages = Math.max(1, Math.ceil(rows.length / (criteria.pagination.pageSize ?? 5)));
            criteria.pagination.pageNumber = Math.min(criteria.pagination.pageNumber ?? 1, criteria.pagination.totalPages);
        }
        return rows;
    }}/>
```

- **ไฮบริด**: fuzzy/กรอง/เรียงใช้กับหน้าปัจจุบันเท่านั้น; คืนแถวที่ประมวลผลแล้วและปล่อย `criteria.pagination` ไว้

สัญญาการแก้ pagination: เขียนยอดรวมที่กรองแล้วและหมายเลขหน้าที่อยู่ในช่วงโดย **แก้ `criteria.pagination` ในที่เดิม** — อย่าแทนอ็อบเจกต์ หลัง `renderPrepare` คืน ตารางจะเปรียบเทียบ pagination ของเกณฑ์กับโมเดลการแบ่งหน้าและเขียนข้อต่างกลับอย่างเงียบ ๆ แล้ววาดแถบส่วนท้ายใหม่ — `pageSize` ของเกณฑ์ถูกจัดแนวกับค่าปัจจุบันของโมเดลการแบ่งหน้าก่อน การเขียนกลับจึงไม่เปลี่ยนมัน; หลังตัวกรองแทนชุดแถว แถบจะแสดงหน้าและยอดรวมที่แก้แล้วโดยไม่ต้องทำงานเพิ่ม ทำให้การแก้เป็น idempotent (`renderPrepare` รันทุกการเรนเดอร์): จำกัดไม่รีเซ็ต — `pageNumber = 1` แบบไม่มีเงื่อนไขจะกลืนการนำทางหน้า และเมื่อยอดรวมที่กรองแล้วอยู่ในโมเดลการแบ่งหน้า การแก้ขนาดหน้าอัตโนมัติจะไม่ตรงอีก (`totalItems` ไม่เท่าความยาวชุดข้อมูลทั้งหมด) — การจำกัดด้านบนครอบคลุมเส้นทางนั้นแล้ว

### ประกาศการเรียงและกรอง

- `sortColumns`: `HxTableSortColumns` (`HxTableSortColumn[]`) — `{ key, text, defaultMethod?: 'asc' | 'desc' }` `key` ระบุคอลัมน์ในเกณฑ์เรียง; `defaultMethod` เริ่มทิศทางเริ่มต้น
- `filterColumns`: `HxTableFilterColumns` (`HxTableFilterColumn[]`) — `{ key, text, type: 'words' | 'select' | 'm-select' | 'range', options?, defaultMethod?, defaultValue? }` `type` เลือกตัวแก้ไขป็อปอัปและรูปค่าของ: `words` — ข้อความอิสระที่ช่องว่างคั่นทางเลือกและจุลภาครวมด้วย and ค่าเริ่มต้นถูกตัดช่องว่างและเป็นตัวพิมพ์เล็ก โดยค่าว่างหมายถึงไม่มีค่า; `select` / `m-select` — เลือกจาก `options` (`options` ที่ขาดจะลดระดับคอลัมน์เป็น `words`), ค่าตัวเลือกเดียวหรือหลายค่า; `range` — สองค่ากำหนดช่วง (`between` = ภายใน, `not-between` = ภายนอก); ขอบเขตถูกตัดช่องว่างโดยค่าว่างหมายถึงไม่มีค่า และแถว range ที่ขอบเขตว่างทั้งคู่ถูกทิ้งเมื่อป็อปอัปตัวกรองยืนยัน `defaultMethod` มีค่าเริ่มต้น `match` (`between` สำหรับ `range`); `defaultValue` เริ่มเกณฑ์เริ่มต้น
- `fuzzyFilter`: `HxTableFuzzyFilterMode` ค่าเริ่มต้น `'none'` — โหมดทริกเกอร์ตัวกรอง fuzzy (`'none'` / `'enter'` / `'enter+blur'` / `'change'`, ดูแถวพร็อพด้านบนสำหรับความหมาย) ตั้งทั่วทั้งแอปผ่าน `configHxTable` ได้ด้วย ไม่ว่าโหมดใด ข้อความที่ส่งถูกแยกวิเคราะห์ด้วยไวยากรณ์ words (ช่องว่าง = ทางเลือก จุลภาค = and) เป็น `HxTableFuzzyCriteria` และขับเคลื่อนไปป์ไลน์เกณฑ์เหมือนการโต้ตอบอื่น ๆ

### แถบเครื่องมือ

แถบเครื่องมือเรนเดอร์เหนือเนื้อหาเมื่อมีการประกาศอย่างน้อยหนึ่งของ `sortColumns` / `filterColumns` (อาร์เรย์ไม่ว่าง) หรือ `fuzzyFilter !== 'none'`; มิฉะนั้นไม่มีการเรนเดอร์แถบเครื่องมือเลย มีสองแถว:

- **แถวเกณฑ์** — อินพุต fuzzy (เมื่อเปิดใช้), ปุ่มเรียง และปุ่มกรอง
- **แถวเกณฑ์ที่ใช้** — เรนเดอร์เมื่อเกณฑ์เรียงหรือกรองทำงานอยู่: แบดจ์ต่อคอลัมน์เรียงที่ใช้ (พร้อมไอคอน asc/desc) และต่อตัวกรองที่ใช้ (เลเบิลเมธอด + ค่า) บวกปุ่มล้างเกณฑ์ การล้างลบเกณฑ์เรียงและกรองแต่เก็บข้อความ fuzzy; ชนิดเกณฑ์ที่ส่งขึ้นอยู่กับสิ่งที่มี (`'clear-sort-and-filter'`, `'sort-change'` หรือ `'filter-change'`)

ป็อปอัปเรียงแก้รายการคอลัมน์ตามลำดับ: ปุ่มสลับ asc/desc ต่อคอลัมน์ เลื่อนขึ้น/ลง และล้างต่อแถว, select เพิ่มคอลัมน์ และปุ่มยืนยัน / ยกเลิก / ล้าง ยืนยันใช้การเปลี่ยน `'sort-change'` และปิดป็อปอัปเฉพาะเมื่อตัวจัดการ resolve — `onCriteriaChanged` ที่ reject ทิ้งป็อปอัปไว้เปิดพร้อมการแก้ไขที่พักไว้ ป็อปอัปตัวกรองสะท้อนสิ่งนี้: select เพิ่มคอลัมน์, ดร็อปดาวน์เมธอดที่จำกัดตามชนิดคอลัมน์ (`match` / `not-match` เทียบกับ `between` / `not-between`), ตัวแก้ไขค่าต่อชนิด (อินพุตข้อความ, `HxSelect` / `HxMSelect`, หรืออินพุตขอบเขตช่วงสองช่อง), แถว range ที่ว่างทั้งคู่ถูกทิ้งเมื่อยืนยัน, และยืนยัน / ยกเลิก / ล้าง ที่ปิดเมื่อ resolve แบบเดียวกัน

### แถบเครื่องมือ and Popup i18n Keys

| พร็อพ | ค่าเริ่มต้น | วัตถุประสงค์ |
|------|---------|---------|
| `noSortColumnKey` | `'~HxCommon.TableNoSortColumn'` | select เพิ่มคอลัมน์ของป็อปอัปเรียง ไม่มีคอลัมน์เหลือ |
| `addToSortKey` | `'~HxCommon.TableAddToSort'` | เลเบิลเพิ่มคอลัมน์ของป็อปอัปเรียง |
| `noMoreSortColumnKey` | `'~HxCommon.TableNoMoreSortColumn'` | select ของป็อปอัปเรียง ตัวเลือกว่าง |
| `sortPopupConfirmKey` / `sortPopupCancelKey` / `sortPopupClearKey` | คีย์ `Apply` / `Discard` / `Clear` | ปุ่มส่วนท้ายของป็อปอัปเรียง |
| `filterMatchKey` / `filterNotMatchKey` | `'~HxCommon.TableFilterMatch'` / `TableFilterNotMatch` | เลเบิลเมธอด words/select/m-select |
| `filterBetweenKey` / `filterNotBetweenKey` | `'~HxCommon.TableFilterBetween'` / `TableFilterNotBetween` | เลเบิลเมธอด range |
| `noFilterColumnKey` | `'~HxCommon.TableNoFilterColumn'` | select เพิ่มคอลัมน์ของป็อปอัปกรอง ไม่มีคอลัมน์เหลือ |
| `filterMatchPlaceholderKey` | `'~HxCommon.TableFilterMatchPlaceholder'` | ข้อความตัวแทนอินพุตค่า words |
| `addToFilterKey` | `'~HxCommon.TableAddToFilter'` | เลเบิลเพิ่มคอลัมน์ของป็อปอัปกรอง |
| `noMoreFilterColumnKey` | `'~HxCommon.TableNoMoreFilterColumn'` | select ของป็อปอัปกรอง ตัวเลือกว่าง |
| `filterPopupConfirmKey` / `filterPopupCancelKey` / `filterPopupClearKey` | คีย์ `Apply` / `Discard` / `Clear` | ปุ่มส่วนท้ายของป็อปอัปกรอง |
| `clearCriteriaKey` | `'~HxCommon.TableClearCriteria'` | ปุ่มล้างแถวเกณฑ์ที่ใช้ |

### แถบส่วนท้าย

`footerLayout` วางแถบแบ่งหน้าและปุ่มการทำงานคนละด้านของส่วนท้าย: `'page-end'` (ค่าเริ่มต้น) วางการแบ่งหน้าที่ปลายและปุ่มที่ต้น, `'page-start'` สลับกัน ส่วนท้ายเรนเดอร์หลังเลย์เอาต์ตารางเริ่มต้นเท่านั้น พร้อมกับส่วนหัวและเนื้อหา; เมื่อไม่มีการแบ่งหน้าและไม่มีปุ่มส่วนท้าย ส่วนท้ายถูกซ่อน

พร็อพการแบ่งหน้าถูกส่งต่อให้ `HxPagination` ([ดู HxPagination](/components/pagination)) ยกเว้น `onPageNumberChange` / `onPageSizeChange` / `onPageChanged` — ไม่รับที่นี่และถูกส่งผ่าน `onCriteriaChanged` แทน `keepPageNumberWhenSizeChange` (ค่าเริ่มต้น `true`) ควบคุมการปรับหมายเลขหน้าอัตโนมัติเมื่อเปลี่ยนขนาดหน้าฝั่งไคลเอนต์ — `true` เก็บหน้าปัจจุบัน (จำกัดที่หน้าสุดท้ายเมื่อเกินช่วง), `false` กลับหน้าหนึ่งเสมอ; การปรับใช้ขณะ `totalItems` ยังเท่าความยาวชุดข้อมูลทั้งหมด (ดูข้อควรระวังใต้ `renderPrepare`) ในโหมดฝั่งไคลเอนต์คอลัมน์ดัชนีแถวต่อเนื่องข้ามหน้า; ในโหมดฝั่งเซิร์ฟเวอร์เริ่มใหม่ที่ `1` ต่อหน้า ในโหมดฝั่งไคลเอนต์ `totalPages` / `totalItems` ต้องมีในโมเดลการแบ่งหน้าก่อนเรนเดอร์

`buttons` เลือกใช้การทำงานในตัว; แต่ละตัวเรนเดอร์เฉพาะเมื่อเปิดใช้ (และสองตัวขึ้นไปถูกจัดกลุ่มในแถบปุ่ม):

| ฟิลด์ | ชนิด | คำอธิบาย |
|-------|------|-------------|
| `addInlineRow` | `boolean \| () => object` | เพิ่มหนึ่งแถวลงโมเดล — อ็อบเจกต์ว่าง หรืออ็อบเจกต์ที่ฟังก์ชันสร้างคืน — และเรนเดอร์ในที่เดิม |
| `removeSelectedRows` | `boolean` | ลบแถวในคิวลบ |
| `removeRenderedRows` | `boolean` | ลบแถวที่เรนเดอร์อยู่ (หน้าปัจจุบัน) |
| `removeAllRows` | `boolean` | ล้างโมเดล |
| `custom` | `ReactNode` | เนื้อหาเพิ่มเติมที่เรนเดอร์ข้างปุ่มในตัว |
| `addInlineRowKey` / `removeSelectedRowsKey` / `removeRenderedRowsKey` / `removeAllRowsKey` | `ReactNode` | คีย์ i18n หรือโหนดสำหรับเลเบิลปุ่มแต่ละตัว; ค่าเริ่มต้นส่วนกลางอยู่ใน `HxTableDefaults` และ `configHxTable` |

แถวที่เลือกเพื่อลบอยู่ในคิวลบระดับตารางที่เปิดเผยผ่าน `HxTableContext`: `selectToRemoveQueue(rows, selected)`, `askSelectedOfRemoveQueue(callback)`, `askIfRowIsSelectedOfRemoveQueue(row, callback)` และ `askRenderedRows(callback)` `HxTableBodyRowContext` เปิดเผย `selectToRemoveQueue(selected)`, `isSelectedOfRemoveQueue(callback)`, `rowData()` และ `remove()` สำหรับเนื้อหาที่เรนเดอร์ภายในแถว คิวถูกตัดให้เหลือชุดข้อมูลปัจจุบันทุกครั้งที่ถาม; `acrossPagesRemoveQueue` ยังตัดสินว่าแถวที่เลือกในหน้าอื่นอยู่ในคิวมันหรือเฉพาะแถวของหน้าปัจจุบัน

คอนโทรลเลือกแถวและส่วนหัวให้มาเป็นคอมโพเนนต์ที่กำหนดไว้ล่วงหน้า มีไว้ใช้โดยตรงใน `columns` / `headers`:

- `HxTableRowSelectToRemoveQueue` — checkbox สำหรับเซลล์แถวที่สลับการเป็นสมาชิกคิวลบของแถวนั้น; `HxTableRowSelectToCategory({name})` ทำเช่นเดียวกันสำหรับหมวดหมู่ที่มีชื่อ
- `HxTableHeaderSelectToRemoveQueue` — checkbox เลือกทั้งหมดสำหรับส่วนหัวคอลัมน์เลือก ครอบคลุมแถวของหน้าปัจจุบัน; คำนวณสถานะใหม่เมื่อแถวถูกเลือก เพิ่ม ลบ หรือหน้าเปลี่ยน `HxTableHeaderSelectToCategory({name})` สะท้อนมันสำหรับหมวดหมู่

การเลือกขับได้จากสองมุมมอง และแต่ละมุมมองฟังเหตุการณ์ของอีกฝั่ง:

- **มุมมองแถว** — `selectToRemoveQueue(rows, selected)` / `selectToCategory(rows, name, selected)` เปลี่ยนแถวเฉพาะ มักหนึ่งแถว คอนโทรลที่ทำเช่นนี้ (checkbox แถว) ฟังเหตุการณ์ที่เรนเดอร์, `onSelectRenderedToRemoveQueue` / `onSelectRenderedToCategory`
- **มุมมองแถวที่เรนเดอร์** — `selectRenderedToRemoveQueue(selected)` / `selectRenderedToCategory(name, selected)` เปลี่ยนทุกแถวที่เรนเดอร์อยู่ คอนโทรลที่ทำเช่นนี้ (checkbox เลือกทั้งหมดของส่วนหัว) ฟังเหตุการณ์แถว, `onSelectToRemoveQueue` / `onSelectToCategory`

การเปลี่ยนจึงไม่กลับมาหาฝั่งที่เริ่มมัน: การเลือกแบบกลุ่มไม่ส่งเหตุการณ์แถว และการเลือกแถวเดียวไม่ส่งเหตุการณ์ที่เรนเดอร์

หมวดหมู่ที่มีชื่อเปิดเผยผ่าน `HxTableContext` เป็น `selectToCategory(rows, name, selected)`, `askIfRowIsSelectedOfCategory(row, name, callback)`, `askSelectedRowsOfCategory(name, callback)` และ `clearRowsOfCategory(name?)`; `HxTableBodyRowContext` เปิดเผยชุดเดียวกันจำกัดขอบเขตต่อแถวปัจจุบัน

## การ hover แถว

การ hover เซลล์เนื้อหาใดก็ตามจะไฮไลต์ทั้งแถวข้อมูลที่มันอยู่ (แถวรักษาพื้นหลัง hover แม้ข้ามเซลล์ที่รวมแนวตั้ง) แถวใต้ตัวชี้ยังคงไฮไลต์เมื่อเลื่อนระหว่างเซลล์ของมันเอง

เมื่อมีเซลล์ซ้อนหรือเซลล์กลุ่ม แถวแบ่งเป็นสามโซน hover แต่ละโซนไฮไลต์เองได้:

- **เซลล์มาตรฐาน** (รวมเซลล์ดัชนีแถว / ตัวดำเนินการ) ไฮไลต์พร้อมกันเป็นแถวเดียวเสมอ
- **เซลล์กลุ่ม** hover อิสระเสมอ: hover เซลล์กลุ่มไฮไลต์เฉพาะเซลล์กลุ่มของแถวนั้น ไม่เคยเซลล์มาตรฐานด้านบนหรือเซลล์ซ้อนด้านล่าง
- **เซลล์ซ้อน**: ควบคุมโดยพร็อพ hover สองตัว

  | `nestedRowIndependentHover` | `nestedRowHover` | hover แถวมาตรฐาน | hover เซลล์ซ้อน |
  |---|---|---|---|
  | `true` (ค่าเริ่มต้น) | `true` | เซลล์มาตรฐานเท่านั้น | เซลล์ซ้อน + เซลล์ตัวดำเนินการ |
  | `true` (ค่าเริ่มต้น) | `false` | เซลล์มาตรฐานเท่านั้น | เซลล์มาตรฐาน (เหมือน hover แถวมาตรฐาน) |
  | `false` | `true` | เซลล์มาตรฐาน + เซลล์ซ้อน | เซลล์มาตรฐาน + เซลล์ซ้อน (หนึ่งโซนทั้งหมด) |
  | `false` | `false` | เซลล์มาตรฐานเท่านั้น | เซลล์มาตรฐาน (เหมือน hover แถวมาตรฐาน) |

## คอนเท็กซ์ของตาราง

ตารางเข้าร่วมสายคอนเท็กซ์ลำดับชั้น (ดู [Hooks](/components/hooks)): `HxTableProvider`, `HxTableBodyProvider` และ `HxTableBodyRowProvider` / `HxTableBodyCellProvider` ต่อแถว / ต่อเซลล์ ลงทะเบียน `HxTableContext`, `HxTableBodyContext`, `HxTableBodyRowContext` และ `HxTableBodyCellContext` รากตาราง เครื่องหมายเริ่มต้นเนื้อหา และเซลล์เนื้อหาทุกเซลล์ผูกอิลิเมนต์ DOM ของมัน การค้นหาทาง DOM จากภายในเซลล์จึงแปลงคอนเท็กซ์เซลล์และตาราง; ระดับแถวและเนื้อหาเข้าถึงได้ผ่านสาย React เท่านั้น (ทั้งแถวและเนื้อหาไม่มีโหนด DOM ของตัวเอง)

`HxTableBodyContext` เป็นเจ้าของสถานะการขยายแถวซ้อน คีย์ด้วยอ็อบเจกต์แถวดิบที่ `ERO.revoke`d — ข้อมูลแถวแบบ proxy และดิบของแถวเดียวกันใช้รายการเดียว `useHxTableBody` เปิดเผย `isNestedRowExpanded` / `setNestedRowExpansionState` / `clearNestedRowExpansionState`; คอนเท็กซ์แถวและเซลล์เปิดเผย `hasNestedRow` / `isNestedRowExpanded` / `collapseNestedRow` / `expandNestedRow` สำหรับเนื้อหาที่เรนเดอร์ในเซลล์เพื่อถามและสลับแถวของมัน — ตัวดำเนินการขยาย/พับในคอลัมน์ดัชนีแถวมอบหมายให้เมธอดเดียวกัน `findClosestHxTableBodyRow` / `findClosestHxTableBodyCell` แปลงคอนเท็กซ์จาก `HxContext`

## พฤติกรรมเพิ่มเติม

- `fixedStartColumns` นับคอลัมน์ดัชนีแถวเป็นคอลัมน์กริดที่ 1
- `renderAsForm` ปิด hover ของแถว
- `pagination` ส่งต่อทุก `HxPaginationProps` ยกเว้น callback การเปลี่ยนสามตัว: `$model` (ค่าเริ่มต้นเป็นโมเดลตาราง), `$field`, `read`, `write`, `allowedPageSizes` (ค่าเริ่มต้น `[20]`), `showPageSize`, `loading` และคีย์ i18n
- `configHxTable` ยังรับ `headerCellIndent` / `bodyCellIndent` (ค่าเริ่มต้น `'sm'`)
- barrel ส่งออก `HxTable`, `HxTableType`, `configHxTable`, `HxTableSettings`, ทุกชนิดใน `table/types.ts` และสายคอนเท็กซ์ — `HxTableProvider` / `useHxTable`, `HxTableBodyProvider` / `useHxTableBody`, `HxTableBodyRowProvider` / `useHxTableBodyRow`, `HxTableBodyCellProvider` / `useHxTableBodyCell` บวกชนิดคอนเท็กซ์และชนิดเกณฑ์ที่พวกมันกำหนด `HxTableBody`, `HxTableToolbar`, `HxTableFooter` และคอมโพเนนต์ภายในอื่น ๆ ไม่ถูกส่งออก

## เหตุการณ์ DOM แบบเนทีฟ

เหตุการณ์ `<div>` มาตรฐานทั้งหมดส่งต่อผ่าน `HxHtmlElementProps`

## การกำหนดค่าส่วนกลาง

```ts
import { configHxTable } from '@hxbl/components';
configHxTable({ rowIndex: true, rowIndexMinWidth: 48, nestedRowOperatorWidth: 32, borderRadius: 'sm', footerLayout: 'page-end' });
```

## ความกว้างคอลัมน์

ทุกคอลัมน์ประกาศ `width` และตารางไม่ได้ประกาศอะไร: ตารางกว้างเท่าผลรวมความกว้างคอลัมน์พอดี (48 + 90 + 140 + 160 + 80 = 518) และไม่ยืดเต็มคอนเทนเนอร์

## ความกว้างตารางคงที่

คอลัมน์เดียวกัน แต่ตารางเองประกาศ `width: 700px` ความกว้างที่ประกาศกลายเป็นค่าต่ำสุด: 180px ที่เหลือถูกแบ่งเท่ากันในสี่คอลัมน์ข้อมูล (คอลัมน์ละ +45) ขณะที่คอลัมน์ดัชนีแถวยังคงจำกัดที่ 48

## ส่วนหัวหลายแถว

ส่วนหัวรวมข้าม `rows` / `cols`; เซลล์ในแถวส่วนหัวถัดไปประกาศ `row` เริ่มต้นของตัวเอง กริดรวมเป็นชื่อคอลัมน์แบบกลุ่ม

## แถวซ้อน

การเพิ่มเซลล์ `{nested: true}` ต่อท้ายจะเปลี่ยนแถวข้อมูลแต่ละแถวเป็นแถวที่ขยายได้ เมื่อเปิด `rowIndex` ตัวดำเนินการ +/− จะใช้คอลัมน์ดัชนีแถวร่วมกัน

## แถวกลุ่ม

ฟังก์ชัน `columns` สามารถต่อเซลล์กลุ่มใต้แถวที่ระบุได้: เซลล์ปกติเป็นไปตามกริดคอลัมน์ เซลล์ `fullLine` ใช้ความกว้างทั้งหมด

## การแบ่งหน้า

`pagination` เชื่อมตัวแบ่งหน้าส่วนท้ายเข้ากับตาราง การตัดหน้าเกิดขึ้นในเนื้อหาตาราง; `renderPrepare` คืนแถวทั้งหมด (ที่กรองแล้ว) และแก้ไขยอดรวมบนอ็อบเจกต์เกณฑ์ในที่เดิม

## ปุ่มส่วนท้ายในตัว

`buttons` เลือกใช้การทำงานส่วนท้ายที่กำหนดไว้ล่วงหน้า — จะเรนเดอร์เป็นแถบปุ่มและทำงานกับโมเดลที่ผูกโดยตรง: `addInlineRow` (ต่อแถว อาจมาจากฟังก์ชันสร้าง), `removeSelectedRows` (คิวลบที่เติมโดย checkbox ของแถว), `removeRenderedRows` (หน้าปัจจุบัน) และ `removeAllRows` `custom` ใส่เนื้อหาเพิ่มเติมข้าง ๆ

## การเลื่อนแนวนอน

เมื่อคอลัมน์นำหน้าตรึงไว้ กริดจะเลื่อนแนวนอนขณะที่คอลัมน์แรกยังตรึงอยู่ เซลล์กลุ่มแบบเต็มบรรทัดใช้ความกว้าง scrollport และตรึงไว้ที่ขอบ inline-start ดังนั้นเลเบิลจึงมองเห็นได้ขณะเนื้อหาเลื่อนอยู่ข้างใต้

#### Demo: add-remove

```tsx
import {ERO} from '@hxbl/data';
import {
	HxButton,
	HxLabel,
	HxTable,
	HxTableHeaderSelectToRemoveQueue,
	HxTableRowSelectToRemoveQueue
} from '@hxbl/components';

let sequence = 3;

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering'},
		{id: 'A002', name: 'Bob', department: 'Marketing'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: <HxTableHeaderSelectToRemoveQueue/>, width: 40},
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'}
		]}
		columns={[
			{content: <HxTableRowSelectToRemoveQueue/>},
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>}
		]}
		buttons={{
			addInlineRow: () => {
				const current = sequence++;
				return {id: `A${String(current).padStart(3, '0')}`, name: `Employee ${current}`, department: 'Engineering'};
			},
			removeSelectedRows: true,
			removeRenderedRows: true,
			removeAllRows: true,
			custom: <HxButton text="Export" variant="ghost"/>
		}}
	/>
);
```


#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', score: 92},
		{id: 'A002', name: 'Bob', department: 'Marketing', score: 78},
		{id: 'A003', name: 'Carol', department: 'Finance', score: 85}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: 'ID', width: 90},
			{title: 'Name', width: 140},
			{title: 'Department', width: 160},
			{title: 'Score', width: 80}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>},
			{content: <HxLabel $field="score"/>}
		]}
	/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering'},
		{id: 'A002', name: 'Bob', department: 'Marketing'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		headers={[
			{title: 'ID', width: 64},
			{title: 'Name'},
			{title: 'Department'}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>}
		]}
	/>
);
```


#### Demo: fixed-columns

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', location: 'Shanghai', score: 92},
		{id: 'A002', name: 'Bob', department: 'Marketing', location: 'Beijing', score: 78},
		{id: 'A003', name: 'Carol', department: 'Finance', location: 'Shenzhen', score: 85}
	]
});

export default () => (
	<div style={{width: 520}}>
		<HxTable
			$model={model}
			$field="employees"
			rowIndex
			fixedStartColumns={2}
			fixedEndColumns={1}
			headers={[
				{title: 'ID', width: 120},
				{title: 'Name', width: 160},
				{title: 'Department', width: 200},
				{title: 'Location', width: 180},
				{title: 'Score', width: 90}
			]}
			columns={[
				{content: <HxLabel $field="id"/>},
				{content: <HxLabel $field="name"/>},
				{content: <HxLabel $field="department"/>},
				{content: <HxLabel $field="location"/>},
				{content: <HxLabel $field="score"/>}
			]}
		/>
	</div>
);
```


#### Demo: fixed-table-width

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', score: 92},
		{id: 'A002', name: 'Bob', department: 'Marketing', score: 78},
		{id: 'A003', name: 'Carol', department: 'Finance', score: 85}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		style={{width: 700}}
		headers={[
			{title: 'ID', width: 90},
			{title: 'Name', width: 140},
			{title: 'Department', width: 160},
			{title: 'Score', width: 80}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>},
			{content: <HxLabel $field="score"/>}
		]}
	/>
);
```


#### Demo: grid-lines

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', score: 92},
		{id: 'A002', name: 'Bob', department: 'Marketing', score: 78},
		{id: 'A003', name: 'Carol', department: 'Finance', score: 85},
		{id: 'A004', name: 'David', department: 'Engineering', score: 64}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		style={{width: 640}}
		columnGridLines
		rowGridLines
		stripeRow={false}
		headers={[
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'},
			{title: 'Score', width: 90}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>},
			{content: <HxLabel $field="score"/>}
		]}
	/>
);
```


#### Demo: groups

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';
import type {HxTableRtColumnCells} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', score: 95, detail: 'Lead · On-site'},
		{id: 'A002', name: 'Bob', score: 76, detail: 'Contractor · Remote'},
		{id: 'A003', name: 'Carol', score: 85, detail: 'Full-time · Hybrid'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Score', width: 100}
		]}
		columns={(_model, _rows, row) => {
			const std = [
				{content: <HxLabel $field="id"/>},
				{content: <HxLabel $field="name"/>},
				{content: <HxLabel $field="score"/>},
				{nested: true, content: <HxLabel $field="detail"/>}
			];
			const score = (row as {score?: number}).score ?? 0;
			if (score < 80) {
				return [...std, [{fullLine: true, content: `Low score (${score}) — attention required`}]] as unknown as HxTableRtColumnCells;
			}
			if (score >= 90) {
				return [...std, [{fullLine: true, content: `Excellent score (${score})`}]] as unknown as HxTableRtColumnCells;
			}
			return std as unknown as HxTableRtColumnCells;
		}}
	/>
);
```


#### Demo: horizontal-scroll

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';
import type {HxTableRtColumnCells} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', score: 95, detail: 'Lead · On-site'},
		{id: 'A002', name: 'Bob', department: 'Marketing', score: 76, detail: 'Contractor · Remote'},
		{id: 'A003', name: 'Carol', department: 'Finance', score: 85, detail: 'Full-time · Hybrid'}
	]
});

export default () => (
	<div style={{width: 520}}>
		<HxTable
			$model={model}
			$field="employees"
			rowIndex
			fixedStartColumns={2}
			headers={[
				{title: 'ID', width: 180},
				{title: 'Name', width: 260},
				{title: 'Department', width: 260},
				{title: 'Score', width: 140}
			]}
			columns={(_model, _rows, row) => {
				const std = [
					{content: <HxLabel $field="id"/>},
					{content: <HxLabel $field="name"/>},
					{content: <HxLabel $field="department"/>},
					{content: <HxLabel $field="score"/>},
					{nested: true, content: <HxLabel $field="detail"/>}
				];
				const score = (row as {score?: number}).score ?? 0;
				if (score < 80) {
					return [...std, [{fullLine: true, content: `Low score (${score}) — attention required`}]] as unknown as HxTableRtColumnCells;
				}
				return std as unknown as HxTableRtColumnCells;
			}}
		/>
	</div>
);
```


#### Demo: multiheader

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', age: 32, department: 'Engineering', score: 92},
		{id: 'A002', name: 'Bob', age: 41, department: 'Marketing', score: 78}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		headers={[
			{title: 'ID', rows: 2, width: 64},
			{title: 'Person', cols: 3},
			{title: 'Score', rows: 2, width: 100},
			{title: 'Name', row: 2},
			{title: 'Age', row: 2},
			{title: 'Department', row: 2}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="age"/>},
			{content: <HxLabel $field="department"/>},
			{content: <HxLabel $field="score"/>}
		]}
	/>
);
```


#### Demo: nested

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', detail: 'Joined 2019 · Team lead · On-site'},
		{id: 'A002', name: 'Bob', department: 'Marketing', detail: 'Joined 2021 · Remote · Part-time'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: 'ID', width: 64},
			{title: 'Name'},
			{title: 'Department'}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>},
			{nested: true, content: <HxLabel $field="detail"/>}
		]}
	/>
);
```


#### Demo: pagination

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const employees = Array.from({length: 23}, (_, index) => ({
	id: `A${String(index + 1).padStart(3, '0')}`,
	name: `Employee ${index + 1}`,
	department: index % 2 === 0 ? 'Engineering' : 'Marketing'
}));

const model = ERO.reactive({
	employees,
	pagination: {pageNumber: 1, pageSize: 5, totalPages: 5, totalItems: employees.length}
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		headers={[
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>}
		]}
		rowIndex
		pagination={{$model: model, $field: 'pagination', allowedPageSizes: [5, 10]}}
		onCriteriaChanged={async () => void 0}
	/>
);
```


#### Demo: select-category

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable, HxTableHeaderSelectToCategory, HxTableRowSelectToCategory} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering'},
		{id: 'A002', name: 'Bob', department: 'Marketing'},
		{id: 'A003', name: 'Carol', department: 'Finance'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: <HxTableHeaderSelectToCategory name="approve"/>, width: 40},
			{title: <HxTableHeaderSelectToCategory name="archive"/>, width: 40},
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'}
		]}
		columns={[
			{content: <HxTableRowSelectToCategory name="approve"/>},
			{content: <HxTableRowSelectToCategory name="archive"/>},
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>}
		]}
	/>
);
```


#### Demo: select-remove

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable, HxTableHeaderSelectToRemoveQueue, HxTableRowSelectToRemoveQueue} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering'},
		{id: 'A002', name: 'Bob', department: 'Marketing'},
		{id: 'A003', name: 'Carol', department: 'Finance'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: <HxTableHeaderSelectToRemoveQueue/>, width: 40},
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'}
		]}
		columns={[
			{content: <HxTableRowSelectToRemoveQueue/>},
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>}
		]}
	/>
);
```


#### Demo: sort-filter

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

interface Person {
	id: string;
	name: string;
	department: string;
	score: number;
}

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', score: 92},
		{id: 'A002', name: 'Bob', department: 'Marketing', score: 78},
		{id: 'A003', name: 'Carol', department: 'Engineering', score: 85},
		{id: 'A004', name: 'David', department: 'Finance', score: 64},
		{id: 'A005', name: 'Eve', department: 'Marketing', score: 96}
	]
});

const cellText = (row: Person, key: string) => String((row as unknown as Record<string, unknown>)[key] ?? '').toLowerCase();
const matchesFuzzy = (row: Person, fuzzy: unknown) => {
	const contains = (term: unknown) => cellText(row, 'name').includes(String(term).toLowerCase())
		|| cellText(row, 'department').includes(String(term).toLowerCase())
		|| cellText(row, 'id').includes(String(term).toLowerCase());
	const groups = Array.isArray(fuzzy) ? fuzzy : [fuzzy];
	return groups.some(group => Array.isArray(group) ? group.every(contains) : contains(group));
};
const matchesFilter = (row: Person, filter: {key: string; method?: string; value?: unknown}) => {
	const method = filter.method ?? 'match';
	const value = filter.value;
	if (method === 'between' || method === 'not-between') {
		const [low, high] = (Array.isArray(value) ? value : []) as Array<string | undefined>;
		const number = Number((row as unknown as Record<string, unknown>)[filter.key]);
		const inRange = (low == null || low === '' || number >= Number(low)) && (high == null || high === '' || number <= Number(high));
		return method === 'between' ? inRange : !inRange;
	}
	const terms = (Array.isArray(value) ? value.flat() : [value]).filter(term => term != null && String(term).trim() !== '');
	if (terms.length === 0) {
		return true;
	}
	const hit = terms.some(term => cellText(row, filter.key).includes(String(term).toLowerCase()));
	return method === 'match' ? hit : !hit;
};

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'},
			{title: 'Score', width: 90}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>},
			{content: <HxLabel $field="score"/>}
		]}
		sortColumns={[
			{key: 'name', text: 'Name'},
			{key: 'score', text: 'Score', defaultMethod: 'desc'}
		]}
		filterColumns={[
			{
				key: 'department', text: 'Department', type: 'select',
				options: [
					{value: 'Engineering', label: 'Engineering'},
					{value: 'Marketing', label: 'Marketing'},
					{value: 'Finance', label: 'Finance'}
				]
			},
			{key: 'score', text: 'Score', type: 'range'}
		]}
		fuzzyFilter="enter+blur"
		onCriteriaChanged={async () => void 0}
		renderPrepare={(tableModel, criteria) => {
			let rows = [...tableModel.employees] as unknown as Array<Person>;
			const sort = criteria.sort?.[0];
			if (sort != null) {
				const direction = sort.method === 'desc' ? -1 : 1;
				rows.sort((left, right) => {
					const a = (left as unknown as Record<string, unknown>)[sort.key];
					const b = (right as unknown as Record<string, unknown>)[sort.key];
					if (typeof a === 'number' && typeof b === 'number') {
						return (a - b) * direction;
					}
					return String(a).localeCompare(String(b)) * direction;
				});
			}
			if (criteria.fuzzy != null) {
				rows = rows.filter(row => matchesFuzzy(row, criteria.fuzzy));
			}
			for (const filter of criteria.filter ?? []) {
				rows = rows.filter(row => matchesFilter(row, filter));
			}
			// the preparer's row type is generic; the demo rows are structurally compatible
			return rows as never[];
		}}
	/>
);
```
