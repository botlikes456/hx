# Select

## Cách dùng cơ bản

Menu thả xuống với lọc, sắp xếp và xóa tùy chọn. Dùng `HxPopup` nội bộ để định vị.

`HxWithCheckSelect` bổ sung kiểm tra hợp lệ (xem [WithCheck](/components/with-check)).

Nhãn đã chọn dài sẽ cắt bằng dấu ba chấm (một dòng).

```tsx
// Static options
<HxSelect $model={form} $field="country" options={[
  { value: 'us', label: 'United States' },
  { value: 'cn', label: 'China' },
]} />

// Async with filter and clear button — options receives (model, context), not a search string
<HxSelect
  $model={form} $field="user"
  options={async (model, context) => fetchUsers(model, context)}
  filter
  clearable
/>

// Auto-show filter when options exceed 5
<HxSelect
  $model={form} $field="city"
  options={cityList}
  filterWhenOptionExceed={5}
/>

// Full configuration
<HxSelect
  $model={form} $field="product"
  options={productOpts}
  filter
  sort
  clearable
  placeholderKey="Select a product..."
  minPopupWidth={300}
  maxPopupHeight={400}
  popupPosition="bottom"
  popupAlignTo="right"
  zIndex={1050}
  gapToEdge={4}
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Model reactive |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Đường dẫn trường model |
| `options` | `HxSelectOptions<T>` | — | Nguồn tùy chọn ([xem Common](/components/common#select-options)) |
| `optionsDependsOn` | `HxDataPath \| HxDataPath[]` | — | Tải lại tùy chọn khi đường dẫn được chỉ định thay đổi |
| `onOptionsChange` | `'none' \| 'clear' \| (options) => HxSelectOption \| undefined` | `'clear'` | Cách xử lý giá trị hiện tại khi tùy chọn thay đổi |
| `clearable` | `boolean` | — | Hiển thị nút xóa/X để đặt lại giá trị; cũng bật Delete (và Backspace trên Mac) |
| `filter` | `boolean \| undefined` | — | Hiển thị input lọc. Khi bỏ trống, nó xuất hiện khi số tùy chọn đạt `filterWhenOptionExceed`; `false` vô hiệu hóa nó |
| `sort` | `boolean` | — | Sắp xếp tùy chọn theo thứ tự chữ cái theo nhãn |
| `selectedLabel` | `(option: HxSelectOption) => ReactNode` | — | Render nhãn của điều khiển đóng từ tùy chọn đã chọn (trường `selectedLabel` riêng của tùy chọn vẫn được ưu tiên) |
| `placeholder` | `boolean` | `true` | Có hiển thị văn bản placeholder khi chưa chọn gì hay không |
| `placeholderKey` | `ReactNode` | `'~HxCommon.SelectPlaceholder'` | Văn bản placeholder hoặc khóa i18n |
| `downIcon` | `ReactNode` | — | Biểu tượng menu thả xuống tùy chỉnh |
| `showSelectedOnPopupOpen` | `boolean` | `true` | Cuộn tới / làm nổi bật lựa chọn hiện tại khi mở |
| `filterWhenOptionExceed` | `number` | `8` | Tự động bật lọc khi số tùy chọn **>=** giá trị này (cấu hình giới hạn tối thiểu là 8) |
| `minPopupWidth` | `number` | — | Chiều rộng popup tối thiểu (px) |
| `maxPopupHeight` | `number` | `258` | Chiều cao popup tối đa (px); cấu hình giới hạn tối thiểu là 200 |
| `sameWidthAtMinimum` | `boolean` | `true` | Popup rộng ít nhất bằng trigger |
| `enterToOpenPopup` | `boolean` | `false` | Enter mở popup khi đang đóng |
| `spaceToOpenPopup` | `boolean` | `true` | Space mở popup khi đang đóng |
| `popupPosition` | `'top' \| 'bottom'` | — | Buộc popup ở dưới / trên trigger thay vì tự động phát hiện |
| `popupAlignTo` | `'left' \| 'right'` | — | Buộc căn chỉnh ngang với trigger; theo logic, nên được lật trong RTL |
| `zIndex` | `number` | — | z-index của popup |
| `gapToEdge` | `number` | — | Khoảng cách tối thiểu giữa popup và mép **viewport** (px) |

## Props popup (HxSelectPopup)

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `optionsOnLoadKey` | `ReactNode` | `'~HxCommon.SelectOptionsOnLoad'` | Nhãn khi tùy chọn bất đồng bộ đang tải |
| `noOptionsKey` | `ReactNode` | `'~HxCommon.SelectNoOptions'` | Nhãn khi không có tùy chọn khớp |
| `filterPlaceholderKey` | `ReactNode` | `'~HxCommon.SelectFilterPlaceholder'` | Placeholder của input lọc |

Lọc là đối chiếu chuỗi con theo nhãn, không phân biệt hoa thường, thực hiện phía client trên các tùy chọn đã tải; gõ vào bộ lọc không truy vấn lại nguồn tùy chọn. Văn bản lọc được giữ lại qua thay đổi tùy chọn: khi tùy chọn mới đến, văn bản vẫn còn và được áp dụng lại cho chúng. Khi một lần tải tùy chọn sau đó xuống dưới `filterWhenOptionExceed`, input lọc bị ẩn và văn bản của nó bị xóa, khôi phục các tùy chọn đang bị ẩn.

## Điều hướng bàn phím

- **Arrow Up / Down** — Khi popup đóng, mở nó; khi đang mở, di chuyển điểm nổi bật (thao tác thuộc tính DOM tránh render lại trên danh sách lớn). Bỏ qua các tùy chọn bị vô hiệu hóa
- **Enter** — Chọn tùy chọn đang nổi bật; khi popup đóng, chỉ mở nó khi đặt `enterToOpenPopup`
- **Space** — Khi popup đóng, mở nó khi đặt `spaceToOpenPopup`; khi đang mở, chọn
- **Escape** — Đóng popup
- **Delete** / **Backspace (Mac)** — Xóa giá trị khi `clearable`
- **Tab** — Không có bẫy focus: trên trigger, Tab chuyển focus vào input lọc; trong bộ lọc, Shift+Tab quay lại trigger và Tab chuyển tới nút có thể tab kế tiếp

## Hệ thống sự kiện nội bộ

Select dùng `EventEmitter` để giao tiếp giữa trigger và popup:
- `EvtHxSelect_OptionSelect` — tùy chọn được nhấn/chọn
- `EvtHxSelect_HoverPreviousOption` — Arrow Up
- `EvtHxSelect_HoverNextOption` — Arrow Down
- `EvtHxSelect_SelectHoverOption` — Enter trên tùy chọn đang nổi bật
- `EvtHxSelect_ClosePopup` — Escape hoặc nhấn ra ngoài
- `EvtHxSelect_GetSelect` — trigger hỏi nút select DOM
- `EvtHxSelect_GetFilterInput` — trigger hỏi nút input lọc DOM

## Sự kiện DOM gốc

Input trigger và popup chuyển tiếp mọi sự kiện DOM chuẩn, nhưng trong thực tế bạn hiếm khi cần chúng — lựa chọn được quản lý bởi liên kết `$model`/`$field`, và điều hướng bàn phím được xử lý nội bộ. Dùng `onFocus`/`onBlur` nếu bạn cần theo dõi trạng thái focus.

## Cấu hình toàn cục

```ts
import { configHxSelect } from '@hxbl/components';
configHxSelect({
  filterWhenOptionExceed: 8,
  maxPopupHeight: 258,
  showSelectedOnPopupOpen: true,
});
```

## Tùy chọn bất đồng bộ

## Có kiểm tra hợp lệ

Kiểm tra hợp lệ chạy khi thay đổi. Chọn một quốc gia, sau đó xóa bằng nút ×.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxSelect} from '@hxbl/components';

const model = ERO.reactive({country: ''});
const options = async () => {
	await new Promise(resolve => setTimeout(resolve, 400));
	return [
		{value: 'cn', label: 'China'},
		{value: 'us', label: 'United States'},
		{value: 'jp', label: 'Japan'}
	];
};

export default () => (
	<HxSelect $model={model} $field="country" options={options} clearable filter/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxSelect} from '@hxbl/components';

const options = [
	{value: 'cn', label: 'China'},
	{value: 'us', label: 'United States'},
	{value: 'jp', label: 'Japan'}
];
const model = ERO.reactive({country: 'cn'});

export default () => (
	<HxSelect $model={model} $field="country" options={options} clearable/>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckSelect} from '@hxbl/components';

const model = ERO.reactive({country: 'cn'});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckSelect
			$model={model}
			$field="country"
			clearable options={[{value: 'cn', label: 'China'}, {value: 'us', label: 'United States'}]}
			$check={{handle: (_event, m) => (m as {country?: string}).country ? void 0 : 'Country is required'}}
		/>
	</div>
);
```
