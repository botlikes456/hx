# Button

## Cách dùng cơ bản

Render `<button type="button">`. Nút kích hoạt hành động chính trong biểu mẫu và hộp thoại.

```tsx
// Basic click handler
<HxButton text="Submit" onClick={() => submit()} />

// Variants
<HxButton text="Delete" color="danger" variant="outline" onClick={remove} />
<HxButton text="Cancel" variant="ghost" onClick={close} />
<HxButton text="Learn More" variant="link" />

// i18n: static text only resolves with the ~ prefix
<HxButton text="~Common.Save" />

// Model value translated (valueUseI18N only applies when the text comes from $field)
<HxButton $model={form} $field="label" valueUseI18N />

// Reactive disabled
<HxButton text="Save"
          $disabled={{on: 'dirty', handle: (_ev, m) => !m.dirty, default: (m) => !m.dirty}} />

// Model-bound text
<HxButton $model={form} $field="submitLabel" onClick={submit} />
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `text` | `ReactNode` | — | Nội dung nhãn nút |
| `color` | `HxColor` | `'primary'` | Bảng màu |
| `variant` | `'solid' \| 'outline' \| 'ghost' \| 'link'` | `'solid'` | Kiểu hiển thị |
| `uppercase` | `boolean` | `true` | CSS `text-transform: uppercase`. Khi văn bản đến từ `$field`, thuộc tính này bị buộc tắt trừ khi đặt `valueUseI18N` |
| `valueUseI18N` | `boolean` | `false` | Áp dụng dịch i18n cho giá trị trường model khi đặt `$field`. Không có tác dụng khi dùng `text` |
| `$model` | `HxObject<T>` | — | Model reactive để liên kết value/disabled |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Khi được đặt, văn bản nút được đọc từ trường model này và `text` bị bỏ qua; `uppercase` bị buộc tắt trừ khi đặt `valueUseI18N` |
| `$visible` | `VisiblePropValue<T>` | `true` | Cùng ba dạng như `$disabled` |
| `$disabled` | `DisabledPropValue<T>` | — | Boolean, hàm được đánh giá khi mount / khi cha render lại, hoặc monitor `{on, handle}` cho trạng thái điều khiển bởi model |
| `$change` | `ChangePropValue<T>` | — | Trình lắng nghe được gọi với `(event, model, context)` khi đường dẫn được theo dõi thay đổi |

## Sự kiện DOM gốc

`onClick` là sự kiện chính của Button. Tất cả các sự kiện `<button>` chuẩn khác đều được chuyển tiếp nhưng hiếm khi cần:

`onClick` được bảo vệ bởi cơ chế sự kiện lặp lại (AEMT): khi một trình xử lý vẫn
đang chạy, lần `click` thứ hai trên cùng nút sẽ bị bỏ qua. Trình xử lý đồng bộ
nhả bảo vệ khi trả về; trình xử lý trả về promise giữ bảo vệ cho đến khi promise
đó hoàn tất. Xem
[Tiện ích](/components/utilities#repeated-event-guard) để biết quy tắc của cơ chế bảo vệ.

**Thường dùng**: `onClick`.

**Có sẵn nhưng thường không cần thiết** (thành phần xử lý nội bộ): value/disabled qua `$model`/`$disabled`.

**Có sẵn nếu cần**: `onFocus`, `onBlur`, `onKeyDown`, `onKeyUp`, `onMouseEnter`, `onMouseLeave`, `onMouseDown`, `onMouseUp`, `onMouseMove`, `onMouseOver`, `onMouseOut`, `onTouchStart`, `onTouchEnd`, `onTouchMove`, `onPointerDown`, `onPointerUp`, `onPointerEnter`, `onPointerLeave`.

**Thuộc tính native bị loại trừ**: `disabled` (dùng `$disabled`), `type` (cố định là `"button"`), `value`, `color`, `children`, `defaultValue`, `defaultChecked`, `radioGroup`, `prefix`.

Tất cả thuộc tính `<button>` chuẩn khác (bao gồm `autoFocus`, `form`, `name`) đều được chuyển tiếp.

## Cấu hình toàn cục

```ts
import { configHxButton } from '@hxbl/components';
configHxButton({ color: 'primary', variant: 'solid', uppercase: true });
```

## Trạng thái reactive

## Tất cả kiểu

Mọi tổ hợp `color` × `variant`. Nút mặc định viết hoa (`uppercase` prop); `link` bỏ qua phần nền và hoạt động như văn bản nội tuyến.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxButton, HxFlex} from '@hxbl/components';

const model = ERO.reactive({locked: true});

export default () => (
	<HxFlex direction="dir-x" gapX="sm">
		<HxButton $model={model} text="Save" $disabled={{on: 'locked', handle: (_event, m) => Boolean((m as {locked?: boolean}).locked), default: (m) => Boolean((m as {locked?: boolean}).locked)}}/>
		<HxButton text="Force save" variant="outline"/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxButton} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', flexWrap: 'wrap', gap: 8}}>
		<HxButton text="Primary"/>
		<HxButton text="Danger" color="danger" variant="outline"/>
		<HxButton text="Ghost" variant="ghost"/>
		<HxButton text="Link" variant="link"/>
		<HxButton text="Disabled" $disabled/>
	</div>
);
```


#### Demo: styles

```tsx
import {Fragment} from 'react';
import {HxButton, HxLabel} from '@hxbl/components';

const colors = ['primary', 'success', 'danger', 'warn', 'info', 'waive'] as const;
const variants = ['solid', 'outline', 'ghost', 'link'] as const;

export default () => (
	<div style={{display: 'grid', gridTemplateColumns: '80px repeat(4, auto)', gap: 8, alignItems: 'center'}}>
		<span/>
		{variants.map(variant => <HxLabel key={variant} text={variant}/>)}
		{colors.map(color => { return <Fragment key={color}>
			<HxLabel text={color}/>
			{variants.map(variant => (
				<HxButton key={variant} text={color} color={color} variant={variant}/>
			))}
		</Fragment>; })}
	</div>
);
```
