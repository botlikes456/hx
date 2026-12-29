# Khái niệm chung

Các mẫu dùng chung áp dụng cho mọi thành phần Hx: cấu hình toàn cục, context, quy ước styling, chuyển tiếp sự kiện gốc và các kiểu tùy chọn dùng chung.

---

## Cấu hình toàn cục

Mỗi nhóm thành phần phơi bày một hàm `configHx*()`. Giá trị mặc định được đọc lúc render (không bị bắt trong closure), nên cấu hình áp dụng toàn cục và ngay lập tức.

```ts
import {
  configHxRoot,
  configHxCallout,
  configHxButton,
  configHxInput,
  configHxFormatInput,
  configHxSelect,
  configHxTextarea,
  configHxCheckbox,
  configHxMCheckbox,
  configHxMRadio,
  configHxMSelect,
  configHxRadio,
  configHxOptionsLabel,
  configHxBadge,
  configHxBox,
  configHxFlex,
  configHxGrid,
  configHxLabel,
  configHxSeparator,
  configHxPanel,
  configHxPagination,
  configHxTabs,
  configHxTable,
  configHxDateTimePicker,
  configHxUpload,
  configHxOverlay,
  configHxWithCheck,
  configHxWithCheckContext,
  configHxActions,
  configHxButtonBar,
  configHxTooltip,
  configHxWithPopup,
} from '@hxbl/components';
```

Để có một điểm vào duy nhất, `HxSettings.setup(settings)` chấp nhận một đối tượng có khóa theo tên nhóm (`root`, `overlay`, `tooltip`, `withCheck`, `withCheckContext`, `withPopup`, …) và gọi các hàm `configHx*` tương ứng.

### Định dạng model

`configHxRoot()` cũng đặt các mẫu định dạng toàn cục cho việc hiển thị giá trị model:

```ts
configHxRoot({
  datetimeValueFormat: 'y/m/dTh:n:s',  // default: year-month-day Thour:min:sec
  dateValueFormat: 'y/m/d',            // default: year-month-day
  timeValueFormat: 'h:n:s',            // default: hour:min:sec
});
```

---

## Context và giao diện

| Xuất khẩu | Mục đích |
|--------|---------|
| `HxRoot` / `useHxContext` | Gốc ứng dụng; cung cấp hỗ trợ chèn `$model`, giao diện, ngôn ngữ, overlay, tooltip, phân cấp, registry kiểm tra `checks`, và các cờ reset toàn cục; render `data-hx-root` với một `data-hx-root-handle` duy nhất |
| `HxThemeProvider` / `useHxTheme` | Điều khiển giao diện: `initialize`, `switchTo`, `light`, `dark`, `system`, `clear`, `current`, `currentForDOM`. Chuyển đổi ghi `data-hx-theme` lên các nút gốc/portal và không render lại các thành phần con |
| `HxLanguageProvider` / `useHxLanguage` | Điều khiển ngôn ngữ (xem [I18n](/components/i18n)) |
| `HxOverlayProvider` / `useHxOverlay` | `show(id, $model, callback)` cho mẫu overlay (xem [Overlay](/components/overlay)) |
| `HxOverlayTemplateProvider` / `useHxOverlayTemplate` | Đăng ký phiên bản theo mẫu và hoàn tất ẩn |
| `HxOverlayInstanceProvider` / `useHxOverlayInstance` | `getHandle()` và `hide` theo phiên bản; từ bất kỳ context nào qua `findClosestHxOverlayInstance(useHxContext())` |
| `HxHierarchyProvider` | Bọc một context thành phần vào chuỗi tổ tiên (phản chiếu cây React); cùng với `useHxHierarchy` / `useHxHierarchyBound` và các bộ tìm DOM (xem [Hooks](/components/hooks#usehxhierarchy)) |
| `HxTooltipProvider` / `useHxTooltip` | Portal và vòng đời tooltip (xem [Tooltip](/components/tooltip)) |

`HxRoot` đã lồng sẵn các provider giao diện, ngôn ngữ, overlay và tooltip; chỉ render các provider riêng lẻ khi xây dựng bên ngoài nó.

## Tooltip (Phụ kiện)

Tooltip là một phụ kiện, không phải thành phần độc lập. Bất kỳ thành phần nào chấp nhận props chung đều có thể gắn một tooltip qua prop `tooltip` dùng chung; `usePropsToDomExpose` nối `onMouseEnter` / `onMouseLeave` (chỉ hover, không focus). Để kiểm soát hoàn toàn, các thành phần dùng context tooltip (`useHxTooltip`).

```tsx
<HxButton text="Hover" tooltip="A short hint" />
<HxButton text="Hover" tooltip={{ content: 'Below', position: 'bottom' }} />
```

Xem [Tooltip](/components/tooltip) cho 12 vị trí, API context và mặc định của `configHxTooltip`.

---

## Quy ước styling

Các thành phần dùng thuộc tính `data-*` để styling — không CSS-in-JS. Mọi design token nằm trong `src/styles/variables/`, chia theo hạng mục và được tổng hợp bởi `variables/index.css`. Style của thành phần được tổ chức thành các quy tắc dùng chung trong `src/styles/common/` cộng với các module theo thành phần trong `src/styles/components/<name>/`; mỗi module đặt các biến slot styling (`--hx-*-this` / `--hx-*-this-default`) mà các quy tắc dùng chung tiêu thụ, nên cha hoặc bên tiêu thụ chỉ cần đặt một slot để ghi đè một khía cạnh của thành phần thay vì restyle nội bộ của nó.

```html
<button data-hx-button data-hx-color="primary" data-hx-variant="solid">...</button>
```

Các giá trị như `HxColor`, `HxSize`, `HxDirection` v.v. là các union chuỗi hằng ánh xạ trực tiếp tới thuộc tính CSS tùy chỉnh.

### Lớp Cascade

Mọi stylesheet được nhập vào layer `hx`: `src/styles/index.css` nhập mỗi tệp với `layer(hx)`, và tệp `hx-components.css` đã build được xuất dưới dạng một khối `@layer hx { ... }` duy nhất. Do đó các style ứng dụng không nằm trong layer luôn thắng style của hx, bất kể độ đặc hiệu của selector — ghi đè một quy tắc thành phần không cần `!important` hay selector mạnh hơn.

```css
/* Unlayered rule, wins over any hx rule of the same property */
.my-button {
  text-transform: none;
}
```

Design token cũng theo cùng quy tắc: khai báo một token trong CSS không nằm trong layer sẽ ghi đè mặc định của hx. Các token font của thành phần (`--hx-button-font-family`, `--hx-input-font-family`, ...) mặc định là `--hx-font-family`, và mỗi khai báo `font-family` tiêu thụ token của nó như toàn bộ font stack, nên hãy đưa vào giá trị token một họ chung (như `system-ui`) khi ghi đè nó.

### Reset toàn cục

Thư viện chỉ reset những gì nó sở hữu. `box-sizing: border-box` và `div { position: relative }` được giới hạn trong các cây `[data-hx-root]` và `[data-hx-portal-root]`, nên trang chủ giữ nguyên mô hình hộp của riêng nó.

Việc reset `html` và `body` được điều khiển bởi thuộc tính `data-hx-reset-styles`:

| Phần tử | Thuộc tính | Điều khiển bởi |
|---------|-----------|------------|
| `<html>` | `data-hx-reset-styles` | Prop `resetHtmlStyles` của `HxRoot` |
| `<body>` | `data-hx-reset-styles` | Prop `resetBodyStyles` của `HxRoot` |

Cả hai mặc định là `true`. Chọn không dùng theo từng provider hoặc toàn cục:

```tsx
<HxRoot resetHtmlStyles={false} resetBodyStyles={false}>
  <App />
</HxRoot>
```

```ts
configHxRoot({ resetHtmlStyles: false, resetBodyStyles: false });
```

---

## Chuyển tiếp sự kiện DOM gốc

Mọi thành phần chuyển tiếp sự kiện DOM gốc tới phần tử HTML bên dưới. Các sự kiện không được tiêu thụ nội bộ được truyền qua. Các hạng mục sự kiện được hỗ trợ theo loại phần tử:

| Phần tử | Sự kiện |
|---------|--------|
| `<button>` | `onClick`, `onMouseDown/Up/Enter/Leave/Move/Over/Out`, `onKeyDown/Up/Press`, `onFocus`, `onBlur`, `onTouchStart/End/Move`, `onPointerDown/Up/Enter/Leave` |
| `<input>` | Tất cả các sự kiện trên + `onChange`, `onInput`, `onBeforeInput`, `onCompositionStart/End/Update` |
| `<textarea>` | Giống như `<input>` |
| `<div>`, `<span>` | `onClick`, `onMouseDown/Up/Enter/Leave/Move/Over/Out`, `onKeyDown/Up`, `onFocus`, `onBlur`, `onScroll`, `onTouchStart/End/Move`, `onPointerDown/Up/Enter/Leave` |
| `<svg>` | Mọi sự kiện con trỏ/focus SVG tiêu chuẩn |

---

## Tê liệt tạm thời

Một tên thuộc tính cố ý kỳ lạ dùng để khóa một điều khiển trong một thao tác ngắn:

```tsx
el.setAttribute('data-hx-temporary-paralysis', '');
```

Chỉ `HxSelect` hiện tôn trọng nó. Trong khi thuộc tính hiện diện,
ô nhập select bỏ qua kích hoạt bằng con trỏ, kích hoạt bằng bàn phím và nút xóa,
nên dropdown không thể mở được. Đây không phải trạng thái `disabled` trực quan —
điều khiển giữ nguyên hình thức và focus — và nó chỉ chặn các điểm vào: một popup đã mở sẵn nằm ngoài tầm với của nó.

`HxPagination` đặt thuộc tính lên cả hai select của nó trong khi một yêu cầu trang hoặc kích thước trang đang chạy, nên một select không thể bắt đầu yêu cầu thứ hai. Chỉ dùng nó khi một điều khiển cần bị khóa mà không thay đổi trạng thái `$disabled` của nó; việc vô hiệu hóa thông thường vẫn nên dùng `$disabled`.

---

## Tùy chọn Select

Hệ thống tùy chọn (`HxSelectOptions`) được dùng chung bởi `HxSelect`, `HxMSelect`, `HxMCheckbox` và `HxMRadio`.

### HxSelectOption

```ts
interface HxSelectOption<V = any, T extends object = object> {
  value: V;
  label: ReactNode;
  selectedLabel?: ReactNode;          // label shown after selection
  $visible?: VisiblePropValue<T>;     // boolean, function, or monitor — same forms as $visible; invisible options don't render
  $disabled?: DisabledPropValue<T>;   // boolean, function, or monitor — same forms as $disabled
}
```

Không có trường `disabled` và không có index signature mở.

### HxSelectOptions (kiểu union)

```ts
type HxSelectOptions<T extends object, V = any> =
  | Array<HxSelectOption<V>>
  | ((model: HxObject<T> | null | undefined, context: HxContext) => Array<HxSelectOption<V>>)
  | ((model: HxObject<T> | null | undefined, context: HxContext) => Promise<Array<HxSelectOption<V>>>);
```

Dạng hàm nhận model và context, **không** phải chuỗi tìm kiếm. Khi tùy chọn đã tải, việc lọc diễn ra phía client trên các nhãn; thay đổi bộ lọc không truy vấn lại.

```tsx
const opts = [
  { value: 'us', label: 'United States' },
  { value: 'cn', label: 'China' },
];

<HxSelect options={opts} />
<HxMCheckbox options={async (model, context) => fetchOptions(model, context)} />
<HxMRadio options={opts} />
```

Các props liên quan được các bên tiêu thụ này dùng chung: `optionsDependsOn` (làm mới khi các đường dẫn đã cho thay đổi) và `onOptionsChange` (`'none' | 'clear' | (options) => HxSelectOption | undefined`, mặc định `'clear'`).
