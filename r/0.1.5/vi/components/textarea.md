# Textarea

## Cách dùng cơ bản

Đầu vào văn bản nhiều dòng. Render `<textarea>`.

`HxWithCheckTextarea` bổ sung kiểm tra hợp lệ (xem [WithCheck](/components/with-check)).

```tsx
// Fixed rows
<HxTextarea $model={form} $field="desc" rows={8} placeholder="Enter description" />

// Auto-growing height, capped at 10 rows
<HxTextarea $model={form} $field="notes" autoRows={10} />

// With character counter
<HxTextarea $model={form} $field="bio" charLimit={500} />

// Resizable (dir-x is horizontal, dir-y is vertical)
<HxTextarea $model={form} $field="content" resize="dir-y" />

// Deferred update
<HxTextarea $model={form} $field="summary" emitChangeOnBlur />
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Model reactive |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Đường dẫn trường model |
| `selectAll` | `boolean` | `true` | Chọn toàn bộ văn bản khi focus |
| `autoRows` | `boolean \| number` | — | Tự động phát triển để vừa nội dung. `true` phát triển không giới hạn; một số giới hạn chiều cao ở bấy nhiêu dòng và chỉ có tác dụng khi nó lớn hơn `rows` (nếu không, tự động phát triển bị tắt). CSS `max-height` vẫn áp dụng ở chế độ `true` |
| `rows` | `number` | `5` | Số dòng hiển thị ban đầu. Không bị giới hạn theo từng instance; mặc định toàn cục được giới hạn tối thiểu `1` |
| `resize` | `'none' \| 'dir-x' \| 'dir-y' \| 'both'` | `'none'` | Hành vi thay đổi kích thước của người dùng; `dir-x` là ngang, `dir-y` là dọc |
| `placeholder` | `ReactNode` | — | Lớp phủ placeholder được render bên trong ô, không phải thuộc tính `placeholder` native. Cũng hiển thị ở trạng thái disabled và readonly khi giá trị rỗng |
| `charLimit` | `number` | — | Hiển thị bộ đếm `<count> / <limit>` cạnh textarea. Chỉ để hiển thị, input không bị cắt ngắn. Ẩn khi disabled hoặc readonly |
| `$domBox` | HTML attributes | — | Thuộc tính bổ sung trên `<div>` bọc ngoài |
| `emitChangeOnBlur` | `boolean` | `false` | Model được ghi âm thầm mỗi lần thay đổi; sự kiện thay đổi được phát khi blur hoặc Enter |
| `emitChangeDelay` | `number` | `150` | Khi `emitChangeOnBlur` là `false`, độ trễ trước khi sự kiện thay đổi được phát. Giá trị âm được giới hạn về 0 |

`name` mặc định là đường dẫn model khi bỏ trống.

## Sự kiện DOM gốc

**Thường dùng**: `onFocus`, `onBlur`, `onKeyDown` (ví dụ: Ctrl+Enter để gửi).

**Có sẵn nhưng thường không cần thiết**: `onChange`, `onInput` — thay đổi giá trị được xử lý bởi liên kết reactive `$model`/`$field`.

**Có sẵn nếu cần**: `onBeforeInput`, `onKeyUp`, `onKeyPress`, `onClick`, `onMouseDown`, `onMouseUp`, `onMouseEnter`, `onMouseLeave`, `onCompositionStart`, `onCompositionEnd`, `onCompositionUpdate` (sự kiện IME được xử lý nội bộ), `onTouchStart`, `onTouchEnd`, `onPointerDown`, `onPointerUp`.

**Thuộc tính native bị loại trừ**: `disabled` (dùng `$disabled`), `value`, `placeholder` (dùng prop `placeholder` của thành phần), `readOnly` (dùng `$readonly`), `rows` (dùng prop `rows` của thành phần), `cols`, `wrap`, `children`, `minLength`, `maxLength`, `required`, `color`.

Tất cả thuộc tính `<textarea>` chuẩn khác (bao gồm `autoFocus`, `spellCheck`) đều được chuyển tiếp.

## Cấu hình toàn cục

```ts
import { configHxTextarea } from '@hxbl/components';
configHxTextarea({ rows: 5, resize: 'none', selectAll: true });
```

## Tự động giãn

## Có kiểm tra hợp lệ

Kiểm tra hợp lệ chạy khi thay đổi. Xóa bớt văn bản để xuống dưới 10 ký tự.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxTextarea} from '@hxbl/components';

const model = ERO.reactive({notes: ''});

export default () => (
	<div style={{width: 300}}>
		<HxTextarea $model={model} $field="notes" autoRows={10} charLimit={500} placeholder="Type more…"/>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxTextarea} from '@hxbl/components';

const model = ERO.reactive({desc: '', bio: ''});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 10, width: 300}}>
		<HxTextarea $model={model} $field="desc" rows={4} placeholder="Enter description"/>
		<HxTextarea $model={model} $field="bio" charLimit={200} autoRows={6}/>
	</div>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckTextarea} from '@hxbl/components';

const model = ERO.reactive({bio: 'Hello there'});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckTextarea
			$model={model}
			$field="bio"
			rows={3} placeholder="Tell us about yourself"
			$check={{handle: (_event, m) => ((m as {bio?: string}).bio?.length ?? 0) >= 10 ? void 0 : 'Write at least 10 characters'}}
		/>
	</div>
);
```
