# Hiển thị

Các node hiển thị render nội dung chỉ đọc: văn bản, thẻ trạng thái, banner callout và văn bản hiển thị tùy chọn. Chúng hỗ trợ liên kết `$model`/`$field` dùng chung, trạng thái reactive và các nhóm DOM ở nơi thành phần bên dưới cho phép.

## `label`

Constructor: `label(text?, options?)` hoặc `label(options)`. Văn bản có thể bị bỏ trống khi nhãn được liên kết với model qua `$model`/`$field`.

`label` render `HxLabel`: văn bản tĩnh, một giá trị model, hoặc một node trang/React node lồng nhau.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `text` | page content | — | Văn bản, node trang hoặc React node; chuỗi bắt đầu bằng `~` là khóa i18n. |
| `color` | `HxColor` | — | Token màu chữ (`primary`, `success`, `warn`, `danger`, `info`, `waive`). |
| `opaque` | `boolean` | — | Render nền không trong suốt dùng `color`. |
| `clickable` | `boolean` | — | Bật styling có thể nhấn. |
| `hoverable` | `boolean` | — | Bật styling hover. |
| `hovered` | `boolean` | — | Buộc trạng thái hover độc lập với con trỏ. |
| `active` | `boolean` | — | Đánh dấu nhãn đang active. |
| `indent` | `boolean` | — | Thụt nội dung nội tuyến ở cả hai bên. |
| `valueUseI18N` | `boolean` | `false` | Chạy dịch i18n trên giá trị được liên kết qua `$model`/`$field`. |
| `format` | `HxFormats` | — | Định dạng giá trị đã liên kết (`df`, `nf0`, `nf2`, ...); ghi đè dịch i18n. |
| `$label`, `$labelTooltip`, `$labelBox` | with-label fields | — | Render nhãn qua `HxWithLabel` khi đặt `$label` hoặc `$labelTooltip`. |

Nhãn liên kết model chấp nhận `$model`/`$field`; `$disabled`, `$visible` và `$change` được hỗ trợ. Các hook kiểu kịch bản như `data-hx-label-single-line-ellipsis` là thuộc tính `data-hx-*` chọn tham gia được truyền qua `$attrs`. Xem [Thành phần Label](/components/label) để biết chi tiết thành phần bên dưới.

```ts
label('User name');
label('~Common.Save');
label({$field: 'createdAt', format: 'df', color: 'primary'});
label(createElement('em', null, 'Rich text'));
label('Reminder', {$label: 'Field', $labelTooltip: {content: 'Info', icon: 'info'}});
```

## `badge`

Constructor: `badge(text?, options?)` hoặc `badge(options)`. Văn bản có thể bị bỏ trống khi được liên kết qua `$model`/`$field`.

Một badge xây trên `HxLabel` cho thẻ trạng thái, số đếm và chú thích.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `text` | page content | — | Văn bản badge, node trang hoặc React node. Khi đặt `$model` và `$field`, văn bản badge đến từ giá trị model thay thế. |
| `color` | `HxColor` | `'primary'` | Chủ đề màu badge. |
| `variant` | `'solid' \| 'outline' \| 'dashed'` | `'solid'` | Kiểu hiển thị. |
| `size` | `'sm' \| 'std'` | `'sm'` | Kích thước badge. |
| `borderRadius` | `'none' \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'round'` | `'round'` | Bo góc, bao gồm bán kính dạng viên thuốc. |
| `paddingX` | `HxLabelPaddingX` | `'md'` | Padding ngang, bao gồm `text-indent` để căn chỉnh với thụt của nhãn. |
| `clickable`, `hoverable`, `hovered`, `active` | `boolean` | — | Cờ styling tương tác. |
| `indent` | `boolean` | — | Thụt nội dung nội tuyến ở cả hai bên. |
| `valueUseI18N` | `boolean` | `false` | Dịch giá trị model được liên kết qua `$model`/`$field`. |
| `format` | `HxFormats` | — | Định dạng giá trị đã liên kết; ghi đè dịch i18n. |
| `$label`, `$labelTooltip`, `$labelBox` | with-label fields | — | Bọc qua `HxWithLabel`. |

Badge hỗ trợ `$disabled`, `$visible` và `$change`. Xem [Thành phần Badge](/components/badge).

```ts
badge('Active', {color: 'success', variant: 'outline'});
badge({$field: 'status', color: 'info', variant: 'outline'});
badge('1,234', {format: 'nf0', color: 'warn'});
```

## `callout`

Constructor: `callout({kind, message, ...options})` và các factory dựng sẵn `callout.info`, `callout.success`, `callout.question`, `callout.warn`, `callout.error`.

Một banner có biểu tượng và thông điệp. Dạng cơ sở yêu cầu `kind`, có thể là một giá trị preset `HxCalloutKind` (`info`, `success`, `question`, `warn`, `error`) hoặc một node trang/React node biểu tượng tùy chỉnh. Các factory dựng sẵn điền sẵn kind và chỉ yêu cầu `message`.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `kind` | `HxCalloutKind` \| page content | — | Bắt buộc trên factory cơ sở. Kind dựng sẵn hoặc node biểu tượng tùy chỉnh. |
| `message` | page content | — | Bắt buộc. Nội dung hiển thị cạnh biểu tượng. |
| `justifyContent`, `alignItems`, `alignContent` | flex align values | — | Căn chỉnh flex của container callout. |
| `gapX`, `gapY` | `HxGap` | — | Khoảng cách bên trong callout. |

Nó cũng chấp nhận các prop chung `HxFlex` chuẩn (kích thước, padding, margin, border, vị trí ô), `$model`, các nhóm DOM và `$tooltip`.

```ts
callout.info({message: 'Saved successfully.'});
callout({
	kind: icon('magnifying-glass'),
	message: label('Results are limited to the last 90 days'),
	border: true,
	borderRadius: 'md'
});
```

Xem [Thành phần Callout](/components/callout).

## `optionsLabel`

Constructor: `optionsLabel({options, $field, ...options})`. `options` và `$field` là bắt buộc; `$model` có thể được kế thừa.

Render văn bản hiển thị của tùy chọn được chọn trong model (hoặc danh sách tùy chọn đã chọn). Nó chấp nhận nguồn tùy chọn dùng chung được mô tả trong [Tùy chọn biểu mẫu và bộ chọn](/page/form-options):

- `options` — mảng tĩnh `{value, label, selectedLabel?, $visible?, $disabled?}`, hoặc hàm đồng bộ/bất đồng bộ `(model, context) => options`.
- `optionsDependsOn` — đường dẫn thay đổi sẽ tải lại tùy chọn động.
- `onOptionsChange` — `'none'` hoặc `'clear'` hoặc hàm ánh xạ.
- `optionsOnLoadKey`, `noOptionsKey`, `optionNotFoundKey` — nội dung trang cho trạng thái đang tải, rỗng và không tìm thấy (mặc định là khóa i18n `~HxCommon.SelectOptionsOnLoad`, `~HxCommon.SelectNoOptions` và `~HxCommon.SelectOptionNotFound`).
- `$label`, `$labelTooltip`, `$labelBox` — wrapper with-label.

```ts
optionsLabel({
	$field: 'status',
	options: [
		{value: 'open', label: 'Open'},
		{value: 'closed', label: 'Closed'}
	],
	$label: 'Status'
});
```

Xem [Thành phần Options Label](/components/options-label).

#### Demo: display

```tsx
import {ERO} from '@hxbl/data';
import {badge, callout, flex, label, optionsLabel, page, renderPage} from '@hxbl/page';

const model = ERO.reactive({status: 'open', total: 1234});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
			label('Status:', {color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
			label({$field: 'status'}),
			badge({$field: 'status', color: 'info', variant: 'outline'}),
			badge({$field: 'total', format: 'nf0', color: 'warn'}),
			optionsLabel({
				$field: 'status',
				options: [
					{value: 'open', label: label('Open')},
					{value: 'closed', label: label('Closed')}
				],
				$label: 'Selected status'
			})
		]),
		callout.info({message: 'Preset callout built with callout.info.', border: true, borderRadius: 'md'}),
		callout.warn({message: label('Custom page content inside a callout banner.'), border: true, borderRadius: 'md'}),
		callout.success({message: 'Saved successfully.', border: true, borderRadius: 'md'})
	])
);
```
