# OptionsLabel

## Cách dùng cơ bản

Thành phần hiển thị chuyển một giá trị đã liên kết (đơn hoặc mảng) thành nhãn tùy chọn. Sử dụng cùng đường ống tùy chọn như `HxSelect` (mảng tĩnh hoặc tùy chọn hàm đồng bộ/bất đồng bộ). Render `<span>`.

```tsx
// Static options, single value -> 'Odd'
<HxOptionsLabel $model={model} $field="value"
                options={[{value: 1, label: 'Odd'}, {value: 2, label: 'Even'}]}/>

// Array values are joined with commas -> 'Design,Marketing'
<HxOptionsLabel $model={model} $field="departments" options={departmentOptions}/>

// Async options show the loading state until resolved
<HxOptionsLabel $model={model} $field="value" options={fetchOptions}/>
```

Tùy chọn khớp sẽ render `option.selectedLabel ?? option.label`. Đối chiếu giá trị khá lỏng (`==`), nên giá trị model dạng số khớp với giá trị tùy chọn dạng số. Giá trị khớp cũng được phản chiếu trên thuộc tính `data-hx-options-label-value`.

## Trạng thái (`data-hx-options-label-state`)

| State | Condition | Content |
|-------|-----------|---------|
| `loading` | tùy chọn chưa được phân giải | `optionsOnLoadKey` |
| `no-options` | tùy chọn phân giải thành mảng rỗng | `noOptionsKey` |
| `no-value` | giá trị liên kết là null/undefined | rỗng |
| `option-found` | giá trị đơn khớp, hoặc mọi giá trị trong mảng đều khớp | nhãn khớp, mảng nối bằng `,` |
| `some-option-not-found` | mảng khớp một phần | chỉ nhãn khớp, bỏ qua giá trị thiếu |
| `option-not-found` | giá trị đơn không khớp, hoặc mảng không khớp giá trị nào | `optionNotFoundKey` (đơn) / rỗng (mảng) |

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Model reactive (bắt buộc) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Đường dẫn tới giá trị cần hiển thị |
| `options` | `HxSelectOptions<T>` | — | Nguồn tùy chọn: mảng tĩnh, hàm đồng bộ hoặc bất đồng bộ |
| `optionsDependsOn` | `HxDataPath \| Array<HxDataPath>` | — | Các đường dẫn model kích hoạt tải lại tùy chọn |
| `onOptionsChange` | `'none' \| 'clear' \| ((options) => HxSelectOption \| undefined)` | — | Điều chỉnh giá trị khi tùy chọn tải lại qua `optionsDependsOn`; với `'clear'`, mỗi lần tải lại đặt giá trị thành `null` bất cứ khi nào nó khác null (không chỉ khi nó biến mất khỏi tùy chọn mới) |
| `optionsOnLoadKey` | `ReactNode` | `'~HxCommon.SelectOptionsOnLoad'` | Văn bản trạng thái đang tải |
| `noOptionsKey` | `ReactNode` | `'~HxCommon.SelectNoOptions'` | Văn bản trạng thái không có tùy chọn |
| `optionNotFoundKey` | `ReactNode` | `'~HxCommon.SelectOptionNotFound'` | Văn bản trạng thái không tìm thấy |

## Cấu hình toàn cục

```ts
import { configHxOptionsLabel } from '@hxbl/components';

configHxOptionsLabel({
  optionsOnLoadKey: '~MyApp.Loading',    // default: '~HxCommon.SelectOptionsOnLoad'
  noOptionsKey: '~MyApp.NoOptions',      // default: '~HxCommon.SelectNoOptions'
  optionNotFoundKey: '~MyApp.NotFound',  // default: '~HxCommon.SelectOptionNotFound'
});
```

## Giá trị dạng mảng

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxOptionsLabel} from '@hxbl/components';

const options = [
	{value: 'design', label: 'Design'},
	{value: 'marketing', label: 'Marketing'}
];
const model = ERO.reactive({departments: ['design', 'marketing']});

export default () => (
	<HxOptionsLabel $model={model} $field="departments" options={options}/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxOptionsLabel} from '@hxbl/components';

const options = [{value: 1, label: 'Odd'}, {value: 2, label: 'Even'}];
const model = ERO.reactive({value: 1});

export default () => (
	<HxOptionsLabel $model={model} $field="value" options={options}/>
);
```
