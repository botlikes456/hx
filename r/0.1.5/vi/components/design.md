# Thiết kế thành phần

Trang này nói về cách `@hxbl/components` được **kỹ thuật hóa thành mã** — các mẫu lặp lại đằng sau mọi thành phần — và những lợi ích mà các mẫu đó mang lại. Nó không nói về thiết kế trực quan (xem [Khái niệm chung](/components/common) cho design token và tài liệu tham khảo [Data-Attributes](/components/data-attributes)). Khi đã thấy chín ý tưởng dưới đây, ~35 thành phần sẽ cảm giác như một hệ thống chứ không phải một mớ widget.

---

## 1. Kiểu prop có thể kết hợp — một API, mọi nơi

Các thành phần không bao giờ định nghĩa lại cùng một khái niệm hai lần. Một tập nhỏ giao diện dùng chung được kết hợp trong `src/types/`:

- `HxStdProps` = `$visible` + các prop thay đổi; `HxEditProps` thêm `$disabled`; `HxEditSingleFieldProps` thêm `$model`/`$field`.
- Các thành phần chỉ *có thể* mang model dùng `HxComponentMightHaveDataProps` (`$model` tùy chọn) hoặc `HxComponentMightHaveDataSingleFieldProps` (`$model` + `$field` tùy chọn) thay vì khai báo props trực tiếp; các vùng chứa bố cục (box/flex/grid/panel/tabs), label, button, separator, actions, và các prop chuyển tiếp tooltip/toast đều kết hợp các kiểu này.
- `HxCommonProps<ExDAT, T>` gói các prop width/height, padding/margin, border, flex-cell, và grid-cell **cộng với** một index signature chuyển tiếp `data-hx-*` có kiểu. Mỗi thành phần khai báo các thuộc tính `data-hx-*` mà nó sở hữu trong một union `Excluded…DataAttrNames` và truyền nó làm `ExDAT`, nên các thuộc tính nó tự ghi không nằm trong props công khai của nó.
- Việc định kích thước dùng các union token chặt chẽ (`HxColor`, `HxSize`, `HxPadding`, `HxBorderRadius`, …) ánh xạ 1:1 tới design token. Độ dài CSS thô đi qua `style`, không qua các prop này.

**Lợi ích — học một lần, dùng mọi nơi.** `color`, `variant`, `paddingX`, `border`, `$visible`, `$disabled` có cùng ý nghĩa trên mọi thành phần. Các đội ngừng đọc lại bảng props và bắt đầu đoán được API. Việc ghi đè và bổ sung nằm trong index signature `data-hx-*` có kiểu, nên các thành phần luôn mở cho việc mở rộng mà không phình to bề mặt prop của chúng.

## 2. Styling qua thuộc tính data — không CSS-in-JS

Các thành phần render DOM thuần và ghi các thuộc tính `data-hx-*` làm bề mặt styling/trạng thái của chúng:

```html
<button data-hx-button data-hx-color="danger" data-hx-button-variant="solid" data-hx-disabled="">Delete</button>
```

- **Dấu đánh loại thành phần** (`data-hx-button`, `data-hx-label`, …) luôn nằm trên phần tử gốc — một selector ổn định mà CSS dùng làm khóa cho mọi quy tắc.
- Trạng thái (hover, active, focus, disabled, checked, …) cũng là một thuộc tính, nên **CSS phản ứng với trạng thái một cách tự nhiên** — không cần tung hứng lớp JavaScript hay so sánh khác biệt style inline.
- Ánh xạ từ props sang thuộc tính được tập trung trong `HxDataPropToAttrValueComputer` theo từng thành phần (xem [Tiện ích](/components/utilities)); `DOMUtils.exposePropsToDOM()` chạy máy tính, **cắt bỏ các prop nó đã tiêu thụ** (`trimOffKeys`) để chúng không bao giờ rò ra DOM, rồi spread phần còn lại. Giá trị thuộc tính có thể là hàm của `($model, context)`, và được chuẩn hóa (`true` → `''`, `false`/`null` → không có thuộc tính).

**Lợi ích — styling không cần JS.** Không có runtime CSS-in-JS trong bundle, không so sánh khác biệt thẻ style ở mỗi lần đổi trạng thái, và không phải đoán độ đặc hiệu trong mã ứng dụng: bên tiêu thụ nhắm trực tiếp `[data-hx-button][data-hx-color="danger"]`. Vì trạng thái nằm trong thuộc tính, cùng một quy tắc CSS bao phủ cả focus bằng chuột lẫn bàn phím.

## 3. Biến slot + Cascade Layer — ghi đè không cần đấu tranh

Mọi phần tử trong cây hx suy dẫn styling từ **thuộc tính CSS tùy chỉnh slot** (`--hx-*-this` / `--hx-*-this-default`):

- Các quy tắc dùng chung trong `src/styles/common/` tiêu thụ các slot; các module theo thành phần trong `src/styles/components/<name>/` cung cấp mặc định của slot.
- Để ghi đè một khía cạnh của thành phần, bạn đặt **một slot** (`--hx-button-font-family`, `--hx-bg-color-this-default`, …) thay vì restyle nội bộ.

Mọi stylesheet hx được nhập vào cascade layer `hx` (`@layer hx`). Vì vậy CSS ứng dụng không nằm trong layer **luôn thắng quy tắc hx bất kể độ đặc hiệu** — không `!important`, không cần các thủ thuật `:where()` (xem [Common](/components/common#cascade-layer)).

**Lợi ích — bên tiêu thụ thắng theo mặc định.** Một quy tắc một dòng không nằm trong layer có thể lật toàn bộ hình thức của một thành phần. Nó cũng giúp thư viện không đấu tranh với trang chủ: markup của bạn, giao diện của bạn, tiếng nói cuối cùng là của bạn.

## 4. Design token là thước đo duy nhất

Mọi khoảng cách, kích thước, màu sắc và kiểu chữ đến từ các module token theo hạng mục trong `src/styles/variables/` (xem [Common](/components/common#styling-convention)). Vì các union prop ánh xạ trực tiếp tới token, `paddingX="md"` và `--hx-padding-x-…` là cùng một ngôn ngữ.

**Lợi ích — nhịp điệu nhất quán và chuyển giao diện dễ dàng.** Đổi da là hoán đổi token, không phải một chiến dịch từng thành phần, và các thành phần không bao giờ trôi dạt sang giá trị pixel tùy hứng.

## 5. Liên kết reactive — `$model` / `$field`

Các thành phần có khả năng biểu mẫu liên kết đọc/ghi qua hệ thống reactive `ERO`, và `$model` **tự động lan truyền tới các thành phần con** (`DOMUtils.interposeToChildren()`), nên bạn chỉ đặt nó một lần ở vùng chứa cấp cao nhất. `$visible` / `$disabled` / `$readonly` chấp nhận một boolean, một hàm được đánh giá khi mount / khi cha render lại, hoặc một monitor `{on, handle}` chạy lại khi đường dẫn được theo dõi thay đổi; các trình xử lý sự kiện được chuyển tiếp nhận `(event, model, context)`.

Nếu `$field` của một vùng chứa phân giải thành `null`/`undefined`, `resolveChildModel` ghi `{}` vào slot đó trong lúc render để các con nhận được model có thể ghi. Việc ghi là âm thầm (`mute-all`) vì nó xảy ra trong lúc render.

```ts
const form = reactive<{profile: {name?: string} | null}>({profile: null});
```

```tsx
<HxPanel $model={form} $field="profile">
    <HxInput $field="name"/>
</HxPanel>
```

Lần render đầu biến `form.profile` thành `{}`; việc gõ ghi `form.profile.name`. Không có sự kiện thay đổi nào được phát cho việc khởi tạo này. Việc xóa slot (`ERO.setValue(form, 'profile', null)`) khởi tạo lại nó ở lần render tiếp theo.

Chỉ đối tượng được khởi tạo — một khóa số là chuỗi lúc runtime, nên không thể suy ra `[]`. Do đó `resolveChildModel` chỉ dành cho đối tượng: các thành phần Hx hiện tại chỉ lan truyền `$model` là đối tượng, trong khi các thành phần lá như `HxMCheckbox` liên kết trực tiếp **giá trị** mảng. Các vùng chứa và thành phần bên thứ ba không được dùng nó cho slot mảng; nó sẽ tạo ra `{}`. `HxObject` cũng từ chối mảng làm `$model` ở cấp kiểu.

**Lợi ích — không prop drilling, không dây nối trạng thái dẫn xuất.** Một biểu mẫu lớn khai báo `$model` một lần; các trường con tự khai báo `$field`. Hiển thị/vô hiệu hóa phụ thuộc dữ liệu được biểu đạt bằng monitor `{on, handle}`, không bằng đồng bộ trạng thái `useEffect` tùy hứng.

## 6. Cấu hình toàn cục đọc lúc render

Mỗi nhóm thành phần phơi bày một hàm `configHx*()`. Giá trị mặc định sống ở cấp module và được **đọc lúc render** (không bị bắt trong closure), nên cấu hình áp dụng toàn cục và tức thì; một prop rõ ràng luôn thắng.

**Lợi ích — mặc định cấp thư viện, ghi đè cấp ứng dụng, không đau đớn khi nâng cấp.** Bạn có thể phát cùng mặc định thành phần cho mọi bên tiêu thụ, và bên tiêu thụ vẫn có thể tinh chỉnh một phiên bản mà không động tới cấu hình.

## 7. Event bus theo phạm vi provider

Popup, select, datetime-picker, actions và upload giao tiếp trong cây nội bộ của chúng qua các phiên bản `EventEmitter` có phạm vi provider (tên kênh `EvtHx*`), thay vì nâng trạng thái lên một gốc dùng chung hoặc buộc callback prop đi qua mọi tầng.

**Lợi ích — nội bộ tách rời, render lại có chọn lọc.** Một popup đang mở có thể đẩy sự kiện focus/hover/selection tới con của nó mà không render lại toàn bộ cây trang; cha giữ yên vì không có gì toàn cục thay đổi.

## 8. Reset an toàn khi nhúng

Thư viện chỉ reset những gì nó sở hữu: `box-sizing` và `position: relative` chỉ áp dụng bên trong các cây con `[data-hx-root]` / `[data-hx-portal-root]`, và việc reset `html`/`body` là tùy chọn qua `data-hx-reset-styles` (xem [Common](/components/common#global-reset)).

**Lợi ích — thả vào mà không làm hỏng trang chủ.** Nhúng thành phần hx vào một ứng dụng hiện có không thể phá mô hình hộp của trang chủ, và cascade layer giữ cho style hx không vượt quá style của ứng dụng.

## 9. Bàn phím và con trỏ dùng chung một trạng thái

Các popup có thể focus điều khiển lưới bằng một điểm sáng duy nhất: focus thực nằm trên vùng chứa, các ô là dấu trực quan, và hover bằng chuột đưa vào cùng điểm sáng đó (hover-follow). Xem [DateTimePicker](/components/date-time-picker#keyboard-navigation).

**Lợi ích — ngang bằng khả năng tiếp cận gần như miễn phí.** Đường đi bằng bàn phím và đường đi bằng chuột không thể tách rời, vì chúng là cùng một trạng thái.

---

## Đánh đổi

- **CSS là một phần của API.** Việc tùy biến giao diện và ghi đè đòi hỏi viết CSS với selector thuộc tính; không có prop `sx` thân thiện với JS để quay về.
- **Thuộc tính trong DOM.** Bề mặt `data-hx-*` hiển thị trong devtools và thêm vài byte cho mỗi phần tử — cái giá của việc giữ styling trong CSS thuần.
- **Kỷ luật giữ selector trong phạm vi.** Nó chỉ hoạt động vì các thành phần đồng ý ghi dấu loại trên gốc và đăng ký các thuộc tính sở hữu của chúng trong danh sách loại trừ; một thành phần phá vỡ hợp đồng đó sẽ âm thầm rò rỉ các điểm lạ trong styling.

Gộp lại, đây là những thuộc tính tích lũy theo vòng đời của một thư viện: **nhất quán khi xây dựng, tùy biến giao diện bằng token, ghi đè bằng CSS thuần, liên kết bằng một model duy nhất, và nội bộ chỉ render lại những gì đã thay đổi.**
