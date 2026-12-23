# Tùy biến giao diện (Theming)

Mọi màu sắc trong các thành phần hx là các thuộc tính CSS tùy chỉnh được khai báo trên `div[data-hx-root]` và `div[data-hx-portal-root]`. Một giao diện chỉ là một tập giá trị cho các thuộc tính đó, được kích hoạt bởi thuộc tính `data-hx-theme` trên các phần tử gốc. Không có CSS-in-JS và không tính toán style lúc runtime — chuyển giao diện chỉ ghi một thuộc tính và mọi thứ đi theo.

> **Các giao diện đi kèm là ví dụ, không phải một tuyên ngôn thiết kế.** Các bảng màu `dark` và `fresh` tồn tại để chứng minh hệ thống token hoạt động đầu cuối. Token mới là sản phẩm; hãy coi mọi màu được cung cấp là placeholder và restyle theo khẩu vị của bạn — một bảng màu tùy chỉnh đầy đủ chỉ là một tệp CSS.

---

## Giao diện tích hợp

| Mã | Bảng màu | Ghi chú |
|------|---------|-------|
| `light` | Cơ sở | Mặc định; không cần tệp giao diện, token nằm trong `styles/variables/` |
| `dark` | "Graphite" | Bề mặt graphite, điểm nhấn độ đậm 400, mực tối trên nền điểm nhấn |
| `fresh` | "Mint" | Primary xanh ngọc, trung tính xám-xanh lá, bề mặt gần trắng |
| `system` | — | Theo `prefers-color-scheme`, phân giải thành `light` hoặc `dark` |

### Chuyển đổi

```ts
import { HxThemeContext } from '@hxbl/components';

HxThemeContext.switchTo('dark');   // explicit code, stops system monitor
HxThemeContext.dark();             // shorthand for switchTo('dark')
HxThemeContext.light();
HxThemeContext.system();           // follow the OS setting
HxThemeContext.clear();            // back to the configured default
HxThemeContext.current();          // 'light' | 'dark' | 'system' | custom code
```

`switchTo` chấp nhận mọi chuỗi, nên một mã giao diện tùy chỉnh hoạt động theo cùng cách. Việc chuyển đổi cập nhật thuộc tính `data-hx-theme` trên **mọi** `div[data-hx-root]` và `div[data-hx-portal-root]` trong tài liệu — kể cả portal — mà không render lại bất cứ thứ gì. Lựa chọn được lưu vào `localStorage` (khóa `HX-THEME`) và đồng bộ giữa các tab trình duyệt.

Giá trị mặc định có thể đặt toàn cục:

```ts
import { configHxRoot } from '@hxbl/components';

configHxRoot({ themeCode: 'dark' });
```

Bên trong cây React, `useHxTheme()` phơi bày cùng các phương thức đó.

---

## Giao diện tùy chỉnh

Một tệp giao diện là một tệp CSS thuần được chặn bởi thuộc tính. Sao chép `styles/variables/theme-dark.css` làm bộ khung và thay thế giá trị:

```css
/* my-theme.css */
div[data-hx-root][data-hx-theme="my-brand"],
div[data-hx-portal-root][data-hx-theme="my-brand"] {
    --hx-color-primary: #7c5cff;
    --hx-color-hover-primary: #9b7dff;
    --hx-color-focus-primary: #6a48e8;
    --hx-color-contrast-primary: #ffffff;
    --hx-bg-color: #ffffff;
    /* override as many or as few tokens as you like */
}
```

Nhập nó vào bất kỳ đâu sau style của thành phần và chuyển đổi: `HxThemeContext.switchTo('my-brand')`.

Chỉ ghi đè các token lá mà bạn muốn thay đổi — các token dẫn xuất tự động theo. Ví dụ `--hx-border-color-hover` dẫn xuất từ `--hx-border-color-hover-primary`, và màu viền disabled/readonly được trộn từ `--hx-border-color` + `--hx-text-color-disabled` lúc runtime.

Nếu bề mặt của bạn tối, hãy nâng `--hx-opacity-muted` (mặc định ở light là `0.5`; dark cung cấp `0.75`). Độ mờ hòa trộn về phía bề mặt nằm sau, nên các thành phần mờ khi nghỉ (các biểu tượng xóa trong select / datetime-picker) trở nên khó đọc trên bề mặt tối trừ khi được nâng lên.

### Ghi đè theo cây con

Token là các thuộc tính tùy chỉnh kế thừa, nên bạn có thể đổi da một vùng mà không cần giao diện:

```css
aside.cool-region {
    --hx-bg-color: #f6f8fc;
    --hx-text-color: #4a5560;
}
```

Mọi phần tử hx bên trong `aside.cool-region` nhận các giá trị này. Lưu ý `--hx-bg-color` cũng vẽ chính canvas gốc, nên ghi đè nó ở gốc sẽ tô lại toàn bộ bề mặt.

---

## Tham chiếu token

| Nhóm | Token |
|-------|--------|
| Màu giao diện ×6 (`primary` `success` `danger` `warn` `info` `waive`) | `--hx-color-{role}`, `--hx-color-hover-{role}`, `--hx-color-focus-{role}`, `--hx-color-contrast-{role}`, `--hx-border-color-{role}`, `--hx-border-color-hover-{role}`, `--hx-border-color-focus-{role}` |
| Bề mặt | `--hx-bg-color`, `-hover`, `-active`, `-disabled`, `-readonly`, `-empty-table-cell`, `-shade`, `--hx-bg-color-toast-dismiss-bar-from` / `-to` |
| Văn bản | `--hx-text-color-strong`, `--hx-text-color`, `-placeholder`, `-assistant`, `-disabled`, `-readonly`, `-weekend` |
| Viền | `--hx-border-color`, `-light`, `-fix` (`-atomic` / `-container` / `-disabled` / `-readonly` dẫn xuất) |
| Độ mờ | `--hx-opacity-muted` |
| Nền mờ | `--hx-bg-color-backdrop`, `--hx-color-backdrop-contrast` |
| Bóng | `--hx-color-box-shadow` (`--hx-box-shadow` dẫn xuất) |

Các token tương phản tính theo từng vai trò màu, không phải một giá trị toàn cục — ví dụ warn cung cấp mực tối vì màu trắng không đạt trên màu hổ phách. Hãy chọn tương phản cho từng vai trò theo nền của chính nó.

---

## Thuộc tính data

| Thuộc tính | Đặt trên | Giá trị |
|-----------|--------|-------|
| `data-hx-theme` | `[data-hx-root]`, `[data-hx-portal-root]` | Mã giao diện đã phân giải (`"light"`, `"dark"`, hoặc mã tùy chỉnh) |

Dùng nó cho CSS của riêng bạn theo giao diện:

```css
div[data-hx-root][data-hx-theme="my-brand"] div[data-hx-button] {
    /* your styles */
}
```

## Ví dụ trực tiếp

Các thành phần hx thực đang chạy trên trang này, được restyle hoàn toàn bởi giao diện đang hoạt động. Hãy chuyển giữa các giao diện tích hợp và xem mọi màu sắc đi theo — đây chính là API `HxThemeContext.switchTo()` được mô tả ở trên, do chính demo điều khiển.

#### Demo: theme-toggle

```tsx
import {HxButton, HxThemeContext} from '@hxbl/components';
import {useEffect} from 'react';

const colors = ['primary', 'success', 'danger', 'warn', 'info', 'waive'] as const;

export default () => {
	// The docs site itself is rendered by hx components, so switching the theme restyles
	// this whole page. Restore the site default when the demo unmounts.
	useEffect(() => () => HxThemeContext.clear(), []);

	return (
		<div style={{display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center', alignItems: 'center'}}>
			{colors.map(color => (
				<HxButton key={color} color={color} text={color}/>
			))}
			<HxButton
				variant="outline"
				text="Mint theme"
				onClick={() => HxThemeContext.switchTo('fresh')}
			/>
			<HxButton
				variant="outline"
				text="Default theme"
				onClick={() => HxThemeContext.clear()}
			/>
		</div>
	);
};
```
