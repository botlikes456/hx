# Hệ thống styling

Style của hx là các thuộc tính CSS tùy chỉnh thuần, được tổ chức thành token, slot theo phần tử và trạng thái điều khiển bởi thuộc tính data. Không có CSS-in-JS, không sinh style lúc runtime và không có API tên lớp: bề mặt styling công khai của một thành phần là **thuộc tính data** của nó cộng với **các thuộc tính tùy chỉnh mà chúng đọc**.

Trang này giải thích cơ chế. Để biết giá trị màu và tệp giao diện, xem [Theming](/components/theming).

---

## Cascade và phạm vi

Mọi stylesheet trong thư viện được nhập bên trong một cascade layer:

```css
@layer hx;
```

Bên trong layer, `src/styles/` được chia thành bốn phần:

| Phần | Vai trò |
|------|------|
| `variables/` | Design token được khai báo trên `div[data-hx-root], div[data-hx-portal-root]` |
| `common/` | Quy tắc slot theo phần tử được mọi thành phần dùng chung (màu, nền, viền, padding, margin, gap, width, height, transition, hiển thị) |
| `components/<name>/` | Các module theo thành phần (`base`, `hover`, `active`, `focus`, `disabled`, `readonly`, ...) |
| `reset/` | Reset có phạm vi cho hai gốc, cộng với tùy chọn reset trang được bật bởi `data-hx-reset-styles` |

Vì thư viện sống trong `@layer hx`, bất kỳ quy tắc ứng dụng **không nằm trong layer** nào cũng thắng mọi quy tắc hx mà không cần thủ thuật độ đặc hiệu hay `!important`. Nếu ứng dụng của bạn cũng dùng layer, hãy khai báo chúng sau `hx` để có cùng kết quả.

Không có gì ngoài `div[data-hx-root]` và `div[data-hx-portal-root]` được thư viện style, và các portal được tô theo giao diện cùng với gốc.

---

## Token

Mọi quyết định thiết kế đều là token. Chúng là các thuộc tính tùy chỉnh thuần được khai báo trên hai gốc, nên chúng kế thừa mọi nơi và có thể được đọc hoặc ghi đè từ bất kỳ tổ tiên nào.

| Nhóm | Ví dụ |
|-------|----------|
| Màu giao diện ×6 (`primary` `success` `danger` `warn` `info` `waive`) | `--hx-color-primary`, `--hx-color-hover-danger`, `--hx-color-contrast-warn`, `--hx-border-color-focus-info` |
| Bề mặt | `--hx-bg-color`, `-hover`, `-active`, `-disabled`, `-readonly`, `-empty-table-cell`, `-shade` |
| Văn bản | `--hx-text-color`, `-strong`, `-placeholder`, `-assistant`, `-disabled`, `-readonly`, `-weekend` |
| Viền và bán kính | `--hx-border-color`, `-light`, `-fix`, `--hx-border-radius-*`, `--hx-border-width-*` |
| Khoảng cách | `--hx-padding-x-*`, `--hx-padding-y-*`, `--hx-margin-*`, `--hx-gap-*` |
| Kích thước | `--hx-size-*`, `--hx-width-*`, `--hx-height-*` |
| Kiểu chữ | `--hx-font-*`, `--hx-line-height-*`, `--hx-text-height-*` |
| Chuyển động | `--hx-transition-*`, `--hx-animation-*` |
| Overlay | `--hx-bg-color-backdrop`, `--hx-color-backdrop-contrast`, `--hx-color-box-shadow` |

Các token dẫn xuất tự động theo đầu vào của chúng: `--hx-border-color-hover` được định nghĩa là `var(--hx-border-color-hover-primary)`, và màu viền disabled/readonly được trộn từ `--hx-border-color` và `--hx-text-color-disabled` lúc runtime.

---

## Slot: `--hx-*-this` và `--hx-*-this-default`

Mỗi phần tử tham gia một slot styling suy dẫn slot từ ba cấp, được kiểm tra theo thứ tự này:

```css
color: var(--hx-color-this, var(--hx-color-this-default, revert));
```

1. `--hx-color-this` — **ghi đè của bên tiêu thụ**. Đặt nó trên phần tử (inline hoặc qua một lớp) để ghi đè một phần tử mà không động tới CSS của thành phần.
2. `--hx-color-this-default` — **mặc định của thành phần**. Được đặt bởi các quy tắc của chính thành phần; đây là thứ khiến một nút `primary` có màu xanh.
3. Phương án dự phòng — `revert` cho màu (kế thừa), `transparent` cho nền, `0` cho khoảng cách, v.v.

Mẫu tương tự tồn tại cho nền (`--hx-bg-color-this`), màu viền (`--hx-border-color-this`), padding, margin, gap, width, height, bán kính viền, độ rộng viền, transition và hiển thị. Các nội bộ giống biểu tượng dùng slot kích thước.

Hai hệ quả đáng nhớ:

- Một biến thể của thành phần chỉ là một quy tắc gán `-this-default`; ghi đè `-this` trên phần tử sẽ thắng bất kể biến thể.
- Trạng thái disabled dùng cặp riêng của nó, `--hx-color-disabled-this` / `-default`, nên việc vô hiệu hóa một phần tử không bao giờ làm mất các màu khi bật.

---

## Trạng thái đến từ thuộc tính data

Props được biên dịch thành thuộc tính `data-hx-*` bởi `HxDataPropToAttrValueComputer` theo từng thành phần. CSS không bao giờ đọc tên lớp; nó dùng khóa là thuộc tính:

| Thuộc tính | Được ghi bởi | Được tiêu thụ như |
|-----------|------------|-------------|
| `data-hx-color`, `data-hx-variant` | Props `color` / `variant` | Ánh xạ `--hx-color-polychrome-this` tới các token vai trò tương ứng |
| `data-hx-padding-x`, `-padding-y`, `-padding-t`, `-padding-b`, `-margin-*`, `-gap-*` | Props khoảng cách | Gán giá trị slot cho phần tử đó |
| `data-hx-disabled`, `data-hx-readonly` | `$disabled` / `$readonly` | Tráo vào giá trị slot disabled/readonly |
| `data-hx-visible` | `$visible` | Ẩn mà không unmount |
| `data-hx-focus` | Quản lý focus | Quy tắc vòng focus |
| `data-hx-theme` | Context giao diện | Chọn khối token của tệp giao diện |

Hợp đồng thuộc tính là một chiều: thư viện đặt chúng, và CSS ứng dụng có thể khớp chúng. Đừng đổi tên chúng trong mã ứng dụng.

Các trạng thái tương tác được điều khiển bởi thuộc tính hoặc lớp giả: `:hover`, `:focus`, `:active`, `[data-hx-disabled]`, `[data-hx-readonly]`, `[data-hx-focus]`. Các module trạng thái theo thành phần nằm cạnh `base.css` (`hover.css`, `active.css`, `focus.css`, `disabled.css`, `readonly.css`).

---

## Ghi đè: Ba cấp

Hãy chọn cấp hẹp nhất làm được việc.

**1. Cấp token (toàn cục hoặc cây con).** Thuộc tính tùy chỉnh kế thừa, nên một wrapper tô lại mọi thứ bên trong nó:

```tsx
<div style={{'--hx-color-primary': '#7c3aed'}}>
  <HxButton text="Solid" />
  <HxButton text="Outline" variant="outline" />
</div>
```

**2. Cấp slot (một phần tử).** Ghi đè trực tiếp slot `-this` khi chỉ một phần tử nên thay đổi:

```tsx
<HxButton text="Solid" style={{'--hx-color-primary': '#7c3aed'}} />
```

**3. Cấp quy tắc (cấu trúc).** Với những thứ token không bao phủ, hãy viết CSS không nằm trong layer khớp các thuộc tính data:

```css
div[data-hx-root] div[data-hx-table] div[data-hx-table-header-cell] {
  font-size: 13px;
}
```

Ưu tiên hai cấp đầu: token và slot sống sót qua thay đổi markup nội bộ, selector cấp quy tắc thì có thể không.

---

## Mặc định toàn cục qua `configHx*`

Mặc định của thành phần cũng có thể cấu hình mà không cần CSS. Mỗi thành phần xuất khẩu một hàm `configHx<Name>`; mặc định bố cục/style được áp dụng cho máy tính thuộc tính:

```ts
import {configHxButton, configHxBox} from '@hxbl/components';

configHxButton({variant: 'outline', uppercase: false});
configHxBox({border: true});
```

Dùng điều này cho quy ước toàn dự án, và token/slot cho giá trị trực quan.

---

## RTL và thuộc tính logic

Mọi quy tắc khoảng cách và định vị dùng thuộc tính logic (`margin-inline-start`, `padding-block-end`, `inset-inline-end`, ...). Cùng một stylesheet điều khiển cả LTR lẫn RTL; hướng viết đến từ tài liệu (`dir`) và portal kế thừa nó. Các tệp giao diện và quy tắc thành phần không bao giờ hardcode trái/phải.

---

## Điểm nối Theming

Một giao diện là một khối ghi đè token được chặn bởi `data-hx-theme`. Vì các slot đọc token một cách lười, việc đổi thuộc tính sẽ tô lại mọi thành phần mà không render lại React. Xem [Theming](/components/theming) cho các giao diện tích hợp, bộ khung giao diện tùy chỉnh và `HxThemeContext`.

---

## Cạm bẫy

- Đừng dùng `!important`; cascade layer đã cho các quy tắc không nằm trong layer của bạn quyền ưu tiên.
- Đừng dựa vào cấu trúc DOM nội bộ (lớp, độ sâu lồng); hãy nhắm thuộc tính data thay vào đó.
- Các prop tắt `paddingY` / `marginY` bị che khuất ở nơi một thành phần khai báo mặc định trên/dưới của riêng nó — với `HxBox` hãy dùng `paddingT` cộng `paddingB`.
- Các tệp token giao diện chỉ ghi đè giá trị; nếu một thành phần hardcode giá trị cụ thể ngoài `variables/`, giao diện không thể chạm tới nó. Hãy báo cáo các rò rỉ như vậy thay vì vá theo từng giao diện.


#### Demo: token-override

```tsx
import type {CSSProperties} from 'react';
import {HxButton, HxFlex, HxLabel} from '@hxbl/components';

const brand = {'--hx-color-primary': '#7c3aed'} as CSSProperties;

export default () => (
	<HxFlex direction="dir-y" gapY="sm" alignItems="start">
		<HxLabel text="Default primary"/>
		<HxFlex direction="dir-x" gapX="sm">
			<HxButton text="Solid"/>
			<HxButton text="Outline" variant="outline"/>
		</HxFlex>
		<HxLabel text="Same buttons inside a wrapper with --hx-color-primary overridden"/>
		<div style={brand}>
			<HxFlex direction="dir-x" gapX="sm">
				<HxButton text="Solid"/>
				<HxButton text="Outline" variant="outline"/>
			</HxFlex>
		</div>
	</HxFlex>
);
```
