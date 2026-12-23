# MCheckbox

## Cách dùng cơ bản

Nhóm checkbox chọn nhiều. Render danh sách checkbox từ một nguồn tùy chọn.

```tsx
const options = [
  { value: 'js', label: 'JavaScript' },
  { value: 'ts', label: 'TypeScript' },
  { value: 'rs', label: 'Rust' },
];

// Vertical layout (default)
<HxMCheckbox $model={form} $field="skills" options={options} />

// Horizontal with 3 columns
<HxMCheckbox $model={form} $field="items" options={opts} direction="dir-x" lanes={3} />

// Limit selections
<HxMCheckbox $model={form} $field="top3" options={opts} maxChecked={3} />

// Async options — receives the model and context, not a search string
<HxMCheckbox
  $model={form}
  $field="tags"
  options={async (model, context) => fetchTags(model, context)}
/>

// Custom spacing
<HxMCheckbox $model={form} $field="opts" options={opts} gapX="md" gapY="sm" />
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Model reactive |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Đường dẫn trường model (chứa mảng các giá trị đã chọn) |
| `options` | `HxSelectOptions<T>` | — | Nguồn tùy chọn — mảng tĩnh, hoặc hàm trả về mảng / promise ([xem Common](/components/common#select-options)) |
| `optionsDependsOn` | `HxDataPath \| HxDataPath[]` | — | Tải lại tùy chọn khi đường dẫn được chỉ định thay đổi |
| `onOptionsChange` | `'none' \| 'clear' \| (options) => HxSelectOption \| undefined` | `'clear'` | Cách xử lý giá trị hiện tại khi tùy chọn thay đổi |
| `toModel` | `(value, context) => any` | — | Chuyển mảng hiển thị đã chọn thành giá trị model |
| `fromModel` | `(value, context) => Array<any>` | — | Chuyển giá trị model thành mảng hiển thị đã chọn |
| `maxChecked` | `number` | — | Số lựa chọn đồng thời tối đa. Khi đạt giới hạn, các tùy chọn chưa chọn bị vô hiệu hóa; tùy chọn đã chọn vẫn bật |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-y'` | Hướng bố cục |
| `lanes` | `number` | — | Số cột grid, 1–10 (cho bố cục `dir-x`, bị bỏ qua khi hướng là dọc) |
| `gapX` | size token | — | Khoảng cách ngang giữa các tùy chọn |
| `gapY` | size token | — | Khoảng cách dọc giữa các tùy chọn |
| `enterToSwitchValue` | `boolean` | `false` | Phím Enter bật/tắt giá trị |
| `spaceToSwitchValue` | `boolean` | `true` | Phím Space bật/tắt giá trị |
| `$disabled` | `DisabledPropValue<T>` | — | Vô hiệu hóa toàn bộ nhóm |
| `optionsOnLoadKey` | `ReactNode` | `~HxCommon.SelectOptionsOnLoad` | Văn bản trạng thái đang tải |
| `noOptionsKey` | `ReactNode` | `~HxCommon.SelectNoOptions` | Văn bản không có tùy chọn |

`option.$disabled` vô hiệu hóa một tùy chọn riêng lẻ. Lựa chọn rỗng được ghi là `(void 0)`, và so sánh lựa chọn dùng `==` lỏng.

## Điều hướng bàn phím

Không có điều hướng mũi tên ở cấp nhóm. Mỗi tùy chọn là một điểm dừng tab riêng; Enter/Space bật/tắt tùy chọn đang focus.

## Render

Mỗi tùy chọn render `<span role="checkbox">` ARIA, không phải input native. Trình lắng nghe sự kiện riêng lẻ hiếm khi cần — lựa chọn được xử lý bởi liên kết `$model`/`$field`.

## Cấu hình toàn cục

```ts
import { configHxMCheckbox } from '@hxbl/components';
configHxMCheckbox({ direction: 'dir-y' });
```

`enterToSwitchValue` / `spaceToSwitchValue` được phân giải theo từng tùy chọn từ mặc định của checkbox — hãy cấu hình chúng qua `configHxCheckbox`, không qua `configHxMCheckbox`. Tồn tại biến thể `HxWithCheckMCheckbox` được bọc sẵn (xem [WithCheck](/components/with-check)).

## Xem thêm

- [HxMRadio](/components/mradio) — biến thể radio chọn một
- [HxSelectOptions](/components/common#select-options) — tham chiếu kiểu tùy chọn

## Làn ngang

## Có kiểm tra hợp lệ

Kiểm tra hợp lệ chạy khi thay đổi. Bỏ chọn mọi tùy chọn.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxMCheckbox} from '@hxbl/components';

const options = [
	{value: 'js', label: 'JavaScript'},
	{value: 'ts', label: 'TypeScript'},
	{value: 'rs', label: 'Rust'},
	{value: 'go', label: 'Go'},
	{value: 'py', label: 'Python'},
	{value: 'java', label: 'Java'}
];
const model = ERO.reactive({skills: ['ts', 'go']});

export default () => (
	<HxMCheckbox $model={model} $field="skills" options={options} direction="dir-x" lanes={3}/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxMCheckbox} from '@hxbl/components';

const options = [
	{value: 'js', label: 'JavaScript'},
	{value: 'ts', label: 'TypeScript'},
	{value: 'rs', label: 'Rust'}
];
const model = ERO.reactive({skills: ['ts']});

export default () => (
	<HxMCheckbox $model={model} $field="skills" options={options}/>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckMCheckbox} from '@hxbl/components';

const model = ERO.reactive({skills: ['js']});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckMCheckbox
			$model={model}
			$field="skills"
			options={[{value: 'js', label: 'JavaScript'}, {value: 'ts', label: 'TypeScript'}]}
			$check={{handle: (_event, m) => ((m as {skills?: string[]}).skills?.length ?? 0) > 0 ? void 0 : 'Pick at least one skill'}}
		/>
	</div>
);
```
