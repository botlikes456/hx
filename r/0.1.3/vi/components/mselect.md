# MSelect

## Cách dùng cơ bản

Menu thả xuống chọn nhiều dựa trên [Select](/components/select) đơn — cùng hành vi popup, lọc và bàn phím, với ngữ nghĩa chọn nhiều: giá trị model là một mảng các giá trị tùy chọn đã chọn, lựa chọn được bật/tắt trong popup, và các tùy chọn đã chọn render thành badge có thể xóa trong input.

`HxWithCheckMSelect` bổ sung kiểm tra hợp lệ (xem [WithCheck](/components/with-check)).

Giá trị model có thể có bất kỳ hình dạng nào qua bộ chuyển đổi `toModel`/`fromModel`; nếu không có chúng, trường chứa mảng lựa chọn thuần. Lựa chọn rỗng ghi `(void 0)` vào model.

Ở chế độ compact, các tùy chọn đã chọn render trên một dòng; các tùy chọn tràn sẽ thu gọn thành badge `+N`. Ở chế độ mặc định (không compact), mỗi tùy chọn đã chọn render thành một badge có nút xóa.

Delete (hoặc Backspace trên Mac) trên **input select** xóa **tất cả** lựa chọn qua `clearValue()` — đường này yêu cầu `clearable`. Trên một **badge** riêng lẻ, nó xóa lựa chọn đó — nút xóa của badge và Delete / Backspace ở cấp badge chỉ yêu cầu thành phần không bị `$disabled`, bất kể `clearable`. Các tùy chọn đã chọn được đánh dấu bằng biểu tượng tick trong popup, và ở chế độ compact chúng còn được sắp lên đầu (sắp xếp tùy chọn, khi được bật, vẫn áp dụng trong từng nhóm).

```tsx
// Static options
<HxMSelect $model={form} $field="country" options={[
  { value: 'us', label: 'United States' },
  { value: 'cn', label: 'China' },
]} />

// Async with filter and clear button — options receives (model, context), not a search string
<HxMSelect
  $model={form} $field="user"
  options={async (model, context) => fetchUsers(model, context)}
  filter
  clearable
/>

// Auto-show filter when options exceed 5
<HxMSelect
  $model={form} $field="city"
  options={cityList}
  filterWhenOptionExceed={5}
/>
```

## Props

Giống [props của Select](/components/select#props), cộng thêm:

`clearable` mặc định là `true` cho `HxMSelect` (select đơn không có mặc định); cấu hình toàn cục bằng `configHxMSelect({ clearable: false })`.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `toModel` | `(value, context) => any` | — | Chuyển mảng hiển thị đã chọn thành giá trị model |
| `fromModel` | `(value, context) => Array<any>` | — | Chuyển giá trị model thành mảng hiển thị đã chọn |
| `compact` | `boolean` | `false` | Render một dòng với phần tràn thu gọn thành badge `+N`; tùy chọn đã chọn được sắp lên đầu trong popup |

Cũng được hỗ trợ (cùng ý nghĩa như trên `HxSelect`): `downIcon`, `placeholderKey`, `filterPlaceholderKey`, `optionsOnLoadKey`, `noOptionsKey`, `optionsDependsOn`, `onOptionsChange` (mặc định `'clear'`), `enterToOpenPopup` (mặc định `false`), `spaceToOpenPopup` (mặc định `true`), `sameWidthAtMinimum` (mặc định `true`).

Không có prop `maxChecked` trên `HxMSelect`; chỉ `HxMCheckbox` giới hạn số lượng lựa chọn. Popup vẫn mở khi bật/tắt tùy chọn, và tùy chọn so sánh bằng `==` lỏng.

## Props popup (HxMSelectPopup)

Giống [props popup của Select](/components/select#popup-props-hxselectpopup), với cùng mặc định khóa i18n như select đơn.

## Điều hướng bàn phím

Giống [điều hướng bàn phím của Select](/components/select#keyboard-navigation), với hai khác biệt: Delete / Backspace trên input xóa **tất cả** lựa chọn (Delete / Backspace ở cấp badge chỉ xóa badge đó), và Tab trên trigger chỉ focus vào input lọc ở chế độ compact hoặc khi chưa chọn gì — khi đã có badge, các badge tham gia thứ tự Tab mặc định.

## Hệ thống sự kiện nội bộ

Phản chiếu `EventEmitter` của select dưới các tên `EvtHxMSelect_*`:
- `EvtHxMSelect_OptionSelectedChange` — tùy chọn được nhấn/bật-tắt (input cập nhật model)
- `EvtHxMSelect_OptionDeselect` — tùy chọn bị xóa qua nút xóa của badge (popup xóa dấu active của nó)
- `EvtHxMSelect_OptionDeselectAll` — mọi lựa chọn bị xóa (popup xóa mọi dấu active)
- `EvtHxMSelect_HoverPreviousOption` — Arrow Up
- `EvtHxMSelect_HoverNextOption` — Arrow Down
- `EvtHxMSelect_SelectHoverOption` — Enter trên tùy chọn đang được di chuột chọn
- `EvtHxMSelect_ClosePopup` — Escape hoặc nhấn ra ngoài
- `EvtHxMSelect_GetSelect` — trigger hỏi nút select DOM
- `EvtHxMSelect_GetFilterInput` — trigger hỏi nút input lọc DOM

## Cấu hình toàn cục

```ts
import { configHxMSelect } from '@hxbl/components';
configHxMSelect({
  clearable: false, // default: true
  filterWhenOptionExceed: 8,
  maxPopupHeight: 258,
  showSelectedOnPopupOpen: true,
});
```

Cũng có sẵn qua API cài đặt dạng chuỗi: `HxSettings.mSelect({...})`.

## Tùy chọn bất đồng bộ

## Có kiểm tra hợp lệ

Kiểm tra hợp lệ chạy khi thay đổi. Xóa lựa chọn bằng nút ×.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxMSelect} from '@hxbl/components';

const model = ERO.reactive({country: []});
const options = async () => {
	await new Promise(resolve => setTimeout(resolve, 400));
	return [
		{value: 'cn', label: 'China'},
		{value: 'us', label: 'United States'},
		{value: 'jp', label: 'Japan'}
	];
};

export default () => (
	<HxMSelect $model={model} $field="country" options={options} clearable/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxMSelect} from '@hxbl/components';

const options = [
	{value: 'cn', label: 'China'},
	{value: 'us', label: 'United States'},
	{value: 'jp', label: 'Japan'}
];
const model = ERO.reactive({country: ['cn']});

export default () => (
	<HxMSelect $model={model} $field="country" options={options} clearable/>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckMSelect} from '@hxbl/components';

const model = ERO.reactive({countries: ['cn']});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckMSelect
			$model={model}
			$field="countries"
			clearable options={[{value: 'cn', label: 'China'}, {value: 'us', label: 'United States'}]}
			$check={{handle: (_event, m) => ((m as {countries?: string[]}).countries?.length ?? 0) > 0 ? void 0 : 'Pick at least one country'}}
		/>
	</div>
);
```
