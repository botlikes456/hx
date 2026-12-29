# Tùy chọn biểu mẫu và bộ chọn

Trang này bao gồm các điều khiển dựa trên tùy chọn, picker ngày/giờ và upload. Giống như các input biểu mẫu, chúng liên kết với một model reactive qua `$field` (với `$model` có thể kế thừa), hỗ trợ các trường with-check và with-label được ghi chú bên dưới, và chấp nhận các nhóm DOM cùng `$tooltip` ở nơi thành phần của chúng cho phép.

## Nguồn tùy chọn dùng chung

`mCheckbox`, `mRadio`, `select`, `mSelect` và `optionsLabel` chia sẻ một model tùy chọn.

Một tùy chọn là `{value, label, selectedLabel?, $visible?, $disabled?}`. `label` và `selectedLabel` chấp nhận nội dung trang (chuỗi, node trang, node React).

`options` là bắt buộc và chấp nhận:

- một mảng tùy chọn tĩnh; hoặc
- một hàm provider đồng bộ/bất đồng bộ `(model, context) => options | Promise<options>`.

Provider nhận model và ngữ cảnh HX, nên nó có thể đọc model đã liên kết. Dùng `optionsDependsOn` (một đường dẫn hoặc mảng đường dẫn) để tải lại tùy chọn động khi các đường dẫn model thay đổi. `onOptionsChange` điều khiển điều gì xảy ra khi tùy chọn thay đổi: `'none'`, `'clear'` (mặc định) hoặc một hàm ánh xạ `(options) => option | undefined`.

Các trường văn bản đang tải/rỗng chấp nhận nội dung trang và mặc định là khóa i18n HX: `optionsOnLoadKey` (`~HxCommon.SelectOptionsOnLoad`) và `noOptionsKey` (`~HxCommon.SelectNoOptions`).

## `mCheckbox`

Constructor: `mCheckbox(options)`. `options` và `$field` là bắt buộc.

Nhóm checkbox nhiều tùy chọn. Giá trị model đã liên kết là một mảng các giá trị đã chọn.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | option source | bắt buộc | Mảng tĩnh hoặc hàm provider. |
| `$field` | string | bắt buộc | Đường dẫn model liên kết với mảng đã chọn. |
| `optionsDependsOn` | string \| string[] | — | Các đường dẫn tải lại tùy chọn động. |
| `onOptionsChange` | `'none' \| 'clear' \| fn` | `'clear'` | Hành vi khi tùy chọn thay đổi. |
| `toModel` / `fromModel` | function | — | Chuyển đổi giữa mảng giá trị điều khiển và giá trị model được lưu. |
| `maxChecked` | `number` | — | Số tùy chọn tối đa có thể được chọn. |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-y'` | Hướng bố cục của nhóm. |
| `lanes` | `number` | — | Số làn trong bố cục. |
| `gapX`, `gapY` | `HxGap` | — | Khoảng cách giữa các tùy chọn. |
| `enterToSwitchValue` | `boolean` | — | Enter có bật/tắt một tùy chọn hay không. |
| `spaceToSwitchValue` | `boolean` | — | Space có bật/tắt một tùy chọn hay không. |
| `optionsOnLoadKey`, `noOptionsKey` | page content | i18n defaults | Văn bản đang tải/rỗng. |
| `$check` fields | with-check fields | — | Wrapper kiểm tra hợp lệ và thông điệp. |
| `$label` fields | with-label fields | — | Hàng nhãn. |

```ts
mCheckbox({
	$field: 'tags',
	options: [
		{value: 'a', label: label('Alpha')},
		{value: 'b', label: 'Beta'},
		{value: 'c', label: 'Gamma'}
	],
	direction: 'dir-x',
	maxChecked: 2,
	$label: 'Tags'
});
```

Xem [MCheckbox](/components/mcheckbox).

## `mRadio`

Constructor: `mRadio(options)`. `options` và `$field` là bắt buộc.

Nhóm radio nhiều tùy chọn. Giá trị model đã liên kết là giá trị tùy chọn đã chọn.

Nó chấp nhận cùng các trường nguồn tùy chọn như `mCheckbox` (`options`, `optionsDependsOn`, `onOptionsChange`, `direction` mặc định `'dir-y'`, `lanes`, `gapX`, `gapY`, `enterToSwitchValue`, `spaceToSwitchValue`, `optionsOnLoadKey`, `noOptionsKey`, các trường `$check` và các trường `$label`). `mRadio` không chấp nhận `toModel`/`fromModel` hay `maxChecked`.

```ts
mRadio({
	$field: 'tier',
	options: [
		{value: 'basic', label: 'Basic'},
		{value: 'pro', label: 'Pro'}
	],
	direction: 'dir-x',
	lanes: 2,
	$label: 'Tier'
});
```

Xem [MRadio](/components/mradio).

## `select`

Constructor: `select(options)`. `options` và `$field` là bắt buộc.

Menu thả xuống chọn một với tùy chọn tĩnh, đồng bộ hoặc bất đồng bộ, lọc, sắp xếp, định vị popup, hỗ trợ bàn phím và wrapper kiểm tra hợp lệ/nhãn tùy chọn.

Tùy chọn chung: `options`, `optionsDependsOn`, `onOptionsChange` (mặc định `'clear'`), `clearable`, `filter`, `sort`, `selectedLabel`, `downIcon`, `placeholder` (mặc định `true`), `placeholderKey` (`~HxCommon.SelectPlaceholder`), `filterPlaceholderKey` (`~HxCommon.SelectFilterPlaceholder`), `optionsOnLoadKey`, `noOptionsKey`, `showSelectedOnPopupOpen` (mặc định `true`), `filterWhenOptionExceed` (mặc định `8`), `minPopupWidth`, `maxPopupHeight` (mặc định `258`), `zIndex`, `gapToEdge`, `sameWidthAtMinimum` (mặc định `true`), `enterToOpenPopup` (mặc định `false`), `spaceToOpenPopup` (mặc định `true`), `popupPosition` (`top`/`bottom`), `popupAlignTo` (`left`/`right`), các trường `$check` và các trường `$label`.

```ts
select({
	$field: 'selected',
	options: loadOptions,
	optionsDependsOn: ['category'],
	clearable: true,
	filter: true,
	sort: true,
	$label: 'Fruit',
	$check: {handle: (_event, model) => (model.selected ? undefined : 'Required')}
});
```

Xem [Select](/components/select).

## `mSelect`

Constructor: `mSelect(options)`. `options` và `$field` là bắt buộc.

Menu thả xuống chọn nhiều. Giá trị model là một mảng (hoặc được chuyển đổi với `toModel`/`fromModel`). Nó chia sẻ các tùy chọn `select` và thêm:

- `compact` — hiển thị compact các giá trị đã chọn.
- `toModel` / `fromModel` — chuyển đổi giữa mảng giá trị và giá trị model được lưu.
- `selectedLabel` — trình render nhãn đã chọn tùy chỉnh.
- `clearable` mặc định là `true` (trong khi `select` mặc định là `false`).

```ts
mSelect({
	$field: 'multiple',
	options: fruitOptions,
	clearable: true,
	filter: true,
	sort: true,
	$label: 'Fruits'
});
```

Xem [MSelect](/components/mselect).

## Picker ngày và giờ

Constructor: `datetime(options)`, `date(options)`, `time(options)`. `$field` là bắt buộc; `$model` có thể được kế thừa.

Cả ba render `HxDateTimePicker` (hoặc tổ hợp with-check / with-label) với input định dạng và popup lịch/thời gian. Định dạng hiển thị của chúng mặc định theo loại:

| Node | Default `displayFormat` |
| --- | --- |
| `datetime` | `@d/ymd :hns` |
| `date` | `@d/ymd` |
| `time` | `@d:hns` |

Nếu `displayFormat`/`availableParts` không bao gồm ngày đầy đủ hoặc chuỗi thời gian hợp lệ, picker hạ cấp thành `HxFormatInput`. Định dạng giá trị model theo mặc định datetime/date/time gốc đã cấu hình trừ khi đặt `valueFormat`.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `displayFormat` | chuỗi hoặc hàm định dạng | mặc định theo loại | Mẫu hiển thị Hx (`@d...`), chuỗi định dạng dayjs, hoặc hàm trả về ReactNode. |
| `availableParts` | `HxDateTimeRelatedFormat` | — | Các phần ngày/giờ khả dụng khi `displayFormat` là chuỗi hoặc hàm định dạng. |
| `defaultValue` | default parts | — | Dùng khi giá trị model bị thiếu và để hoàn thiện giá trị riêng phần. |
| `valueFormat` | `HxDateTimeRelatedFormat` | mặc định đã cấu hình | Định dạng giá trị model. |
| `firstDayOfWeek` | `'sun' \| 'mon' \| 'default'` | `'default'` | Ngày đầu tuần. |
| `weekendDays` | weekend day list | `'default'` | Các ngày được tô sáng là cuối tuần. |
| `calendarLocale` | `'gregory' \| HxLanguageCode` | — | Locale lịch; `'gregory'` buộc lịch Gregory. |
| `enterToOpenPopup` | `boolean` | `false` | Enter có mở popup hay không. |
| `spaceToOpenPopup` | `boolean` | `true` | Space có mở popup hay không. |
| `popupPosition` | `'top' \| 'bottom'` | — | Vị trí popup. |
| `popupAlignTo` | `'left' \| 'right'` | — | Căn chỉnh popup. |
| `clearable` | `boolean` | `false` | Giá trị có thể xóa hay không. |
| `placeholder` | `boolean` | `true` | Hiển thị văn bản placeholder khi rỗng. |
| `placeholderKey` | page content | `~HxCommon.DtpPlaceholder` | Nội dung placeholder. |
| `calendarIcon` | page content | — | Biểu tượng lịch tùy chỉnh. |
| `zIndex`, `gapToEdge` | `number` | — | Phân lớp popup và khoảng cách mép. |
| `startOfDayKey`, `noonOfDayKey`, `endOfDayKey`, `todayKey`, `clearKey`, `confirmKey` | page content | i18n defaults | Nội dung nút hành động popup. |
| `valueSyncMode` | `'default' \| 'immediate'` | `'default'` | Thay đổi giá trị đồng bộ vào model ngay lập tức hay khi xác nhận. |
| `$check` fields | with-check fields | — | Wrapper kiểm tra hợp lệ và thông điệp. |
| `$label` fields | with-label fields | — | Hàng nhãn. |

```ts
datetime({$field: 'createdAt', $label: 'Created at', clearable: true});
date({$field: 'dueDate', $label: 'Due date', firstDayOfWeek: 'mon'});
time({$field: 'reminder', $label: 'Reminder', valueSyncMode: 'immediate'});
```

Xem [DateTimePicker](/components/date-time-picker).

## `upload`

Constructor: `upload(options)`. `upload`, `download` và `$field` là bắt buộc.

Model lưu một mảng các giá trị `HxUploadFile`. `read`/`write` chuyển đổi lưu trữ model; `upload`/`download`/`preview`/`thumbnail` cài đặt IO.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `upload` | function | bắt buộc | Upload tệp và trả về các mục tệp đã upload. |
| `download` | function | bắt buộc | Tải xuống một tệp đã lưu. |
| `$field` | string | bắt buộc | Đường dẫn model liên kết với mảng tệp. |
| `color` | `HxUploadColor` | `'primary'` | Bảng màu. |
| `variant` | `'solid' \| 'outline' \| 'ghost' \| 'link' \| 'dnd' \| 'gallery'` | `'solid'` | Trình bày nút, kéo và thả hoặc gallery. |
| `maxFileCount` | `number` | — | Số tệp tối đa. |
| `maxFileSize` | `number` | — | Kích thước tệp tối đa. |
| `accept` | `string \| string[]` | — | Loại MIME/phần mở rộng được chấp nhận. |
| `capture` | `boolean \| 'environment' \| 'user'` | — | Gợi ý capture native. |
| `read` / `write` | function | — | Chuyển đổi lưu trữ model. |
| `preview` / `thumbnail` | function | — | Provider xem trước / ảnh thu nhỏ. |
| `buttonUploadKey`, `galleryUploadKey`, `dndUploadKey`, `dndDescKey` | page content | i18n defaults | Văn bản nút/vùng upload. |
| `$check`, `alwaysKeepMessageDOM`, `$checkMsg` | with-check fields | — | Kiểm tra hợp lệ; upload hỗ trợ `$check` và `$checkMsg` nhưng **không** hỗ trợ `$checkBox`. |
| `$label`, `$labelTooltip`, `$labelBox` | with-label fields | — | Hàng nhãn. |

```ts
upload({
	$field: 'documents',
	upload: uploadFiles,
	download: downloadFile,
	variant: 'dnd',
	$label: 'Documents'
});
```

Xem [Upload](/components/upload).

#### Demo: options

```tsx
import {ERO} from '@hxbl/data';
import {
	date,
	datetime,
	flex,
	grid,
	label,
	mCheckbox,
	mRadio,
	mSelect,
	optionsLabel,
	page,
	renderPage,
	select,
	time,
	upload
} from '@hxbl/page';

const model = ERO.reactive({
	tags: ['a'],
	tier: 'pro',
	selected: 'a',
	multiple: ['a'],
	createdAt: '2026-01-15T10:30:00',
	dueDate: '2026-02-03',
	reminder: '09:00:00',
	documents: [] as Array<{name: string}>
});

const options = () => [
	{value: 'a', label: label('Alpha'), selectedLabel: label('Alpha (selected)')},
	{value: 'b', label: 'Beta'},
	{value: 'c', label: 'Gamma'}
];

const uploadFiles = async (files: Array<File>) => files.map(file => ({
	details: {name: file.name, size: file.size, mimeType: file.type},
	upload: async () => ({name: file.name, size: file.size, mimeType: file.type})
}));
const downloadFile = async () => (void 0);

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		grid.c12({gapX: 'md', gapY: 'md'}, [
			mCheckbox({
				$field: 'tags',
				options: options(),
				direction: 'dir-x',
				lanes: 3,
				maxChecked: 2,
				gridColumnSpan: 6,
				$label: 'Tags'
			}),
			mRadio({
				$field: 'tier',
				options: [
					{value: 'basic', label: 'Basic'},
					{value: 'pro', label: 'Pro'},
					{value: 'enterprise', label: 'Enterprise'}
				],
				direction: 'dir-x',
				gridColumnSpan: 6,
				$label: 'Tier'
			}),
			select({
				$field: 'selected',
				options: options(),
				clearable: true,
				filter: true,
				sort: true,
				gridColumnSpan: 6,
				$label: 'Select'
			}),
			mSelect({
				$field: 'multiple',
				options: options(),
				compact: false,
				clearable: true,
				gridColumnSpan: 6,
				$label: 'Multi-select'
			}),
			datetime({$field: 'createdAt', gridColumnSpan: 4, $label: 'Datetime'}),
			date({$field: 'dueDate', gridColumnSpan: 4, $label: 'Date'}),
			time({$field: 'reminder', gridColumnSpan: 4, $label: 'Time'})
		]),
		flex.horizontal({gapX: 'md', wrap: true, alignItems: 'center'}, [
			optionsLabel({$field: 'selected', options: options(), $label: 'Selected option'}),
			label('Tags:'),
			label({$field: 'tags'})
		]),
		upload({
			$field: 'documents',
			upload: uploadFiles,
			download: downloadFile,
			variant: 'dnd',
			$label: 'Documents'
		})
	])
);
```
