# @hxbl/components

HX là một thư viện thành phần React nhẹ, định hướng theo hệ thống thiết kế cho các ứng dụng doanh nghiệp, cùng với lớp dữ liệu reactive mà nó được xây dựng trên đó. Khu vực này tài liệu hóa `@hxbl/components`; lớp dữ liệu nằm dưới [`@hxbl/data`](/data/overview).

## Các gói

| Gói | Mô tả |
|---|---|
| [`@hxbl/data`](/data/overview) | Model dữ liệu reactive dựa trên Proxy với sự kiện thay đổi theo đường dẫn và không có phụ thuộc runtime |
| [`@hxbl/components`](/components/overview) | Thư viện thành phần React: điều khiển biểu mẫu, bố cục, overlay, bảng, tabs, upload, và bộ chọn ngày giờ đa lịch |
| [`@hxbl/page`](/page/overview) | DSL trang dạng cây dễ đọc để xây dựng các trang HX từ dữ liệu thuần |

## Bắt đầu nhanh

```bash
pnpm add @hxbl/components
```

```tsx
// Import the stylesheet first, so application styles can override it.
import '@hxbl/components/hx-components.css';
import { HxButton, HxInput, HxFlex } from '@hxbl/components';
import { reactive } from '@hxbl/data';

const form = reactive({ username: '', password: '' });

<HxFlex direction="dir-y" gapY="md" paddingX="lg">
  <HxInput $model={form} $field="username" placeholder="Username" />
  <HxInput $model={form} $field="password" type="password" />
  <HxButton text="Login" onClick={() => login(form)} />
</HxFlex>
```

Các nhãn tích hợp (nút hộp thoại, thông báo upload, placeholder) là khóa i18n. Thư viện không cài đặt gói ngôn ngữ mặc định: hãy cài một gói trước khi render, ví dụ `StdHxLanguages.install('en', HxI18NDefaults)`. Xem [I18n](/components/i18n).

## Chỉ mục thành phần

| Thành phần | Trang | Mô tả |
|-----------|------|-------------|
| **Form** | | |
| Button | [→](/components/button) | Nút kích hoạt hành động với hệ thống màu/biến thể |
| Input | [→](/components/input) | Ô nhập văn bản/mật khẩu với prefix/suffix |
| FormatInput | [→](/components/format-input) | Ô nhập số/ngày/giờ có định dạng |
| Textarea | [→](/components/textarea) | Văn bản nhiều dòng với tự động giãn |
| Checkbox | [→](/components/checkbox) | Một checkbox với cặp giá trị |
| Radio | [→](/components/radio) | Một radio hỗ trợ bỏ chọn |
| MCheckbox | [→](/components/mcheckbox) | Nhóm nhiều checkbox |
| MRadio | [→](/components/mradio) | Nhóm nút radio |
| Select | [→](/components/select) | Dropdown với lọc/sắp xếp/xóa |
| MSelect | [→](/components/mselect) | Dropdown chọn nhiều với badge có thể gỡ |
| DateTimePicker | [→](/components/date-time-picker) | Bộ chọn ngày/giờ với popup lịch và hỗ trợ nhiều lịch |
| Upload | [→](/components/upload) | Tải tệp lên với theo dõi tiến độ |
| Table | [→](/components/table) | Lưới dữ liệu với sắp xếp, lọc, chọn |
| WithLabel | [→](/components/with-label) | HOC hàng nhãn cho mọi thành phần |
| **Layout** | | |
| Box | [→](/components/box) | Vùng chứa với viền/padding |
| Flex | [→](/components/flex) | Flexbox với hướng/căn chỉnh/gap |
| Grid | [→](/components/grid) | CSS Grid với 12/15/16 cột |
| Separator | [→](/components/separator) | Đường phân cách ngang/dọc |
| PenetrableBasic | [→](/components/penetrable-basic) | Wrapper HTML ngữ nghĩa (HxDiv, HxH1, ...) |
| **Display** | | |
| Badge | [→](/components/badge) | Nhãn/thẻ trạng thái |
| Label | [→](/components/label) | Văn bản có style với trạng thái hover/active |
| Options Label | [→](/components/options-label) | Phân giải giá trị liên kết thành nhãn tùy chọn |
| Callout | [→](/components/callout) | Thông báo cảnh báo nội tuyến |
| Icons | [→](/components/icons) | 62 thành phần biểu tượng SVG |
| **Overlay** | | |
| Overlay | [→](/components/overlay) | Hệ thống modal/drawer/toast dựa trên portal |
| Alert | [→](/components/alert) | Hộp thoại cảnh báo modal |
| Toast | [→](/components/toast) | Thông báo không chặn |
| Popup | [→](/components/popup) | Overlay popup neo vào phần tử |
| Actions | [→](/components/actions) | Menu hành động thả xuống |
| **Structure** | | |
| Tabs | [→](/components/tabs) | Nội dung theo tab với điều hướng tiêu đề |
| Panel | [→](/components/panel) | Panel có thể thu gọn với tiêu đề |
| Pagination | [→](/components/pagination) | Điều hướng trang với bộ chọn kích thước |
| ButtonBar | [→](/components/button-bar) | Nhóm nút ngang |
| **Validation** | | |
| WithCheck | [→](/components/with-check) | HOC kiểm tra hợp lệ + các biến thể có sẵn |
| **Shared** | | |
| Common | [→](/components/common) | Cấu hình toàn cục, quy ước styling, chuyển tiếp sự kiện |
| Design | [→](/components/design) | Triết lý thiết kế mã của thành phần và các lợi ích |
| Styling | [→](/components/styling) | Token, slot và CSS điều khiển bởi thuộc tính data |
| Theming | [→](/components/theming) | Chuyển giao diện và bảng màu tùy chỉnh |
| I18n | [→](/components/i18n) | Hệ thống quốc tế hóa & các khóa tích hợp |
| Data Attributes | [→](/components/data-attributes) | Mọi thuộc tính `data-hx-*` theo từng thành phần |
| Hooks | [→](/components/hooks) | useHxPopup, usePopupVisibleRef, các hook nội bộ dùng chung |
| Utilities | [→](/components/utilities) | readPaginationData, parseFileName, bản địa hóa ngày, ... |
| Tooltip | [→](/components/tooltip) | Prop `tooltip` dùng chung và context tooltip |

## Kiến trúc

- **Liên kết reactive** — mẫu `$model` + `$field` qua `ERO.getValue()`/`ERO.setValue()`. `$model` tự động lan truyền tới các con.
- **Design token** — Styling qua thuộc tính `data-*` (`data-hx-button`, `data-hx-color`). Không CSS-in-JS.
- **Cấu hình toàn cục** — Mỗi nhóm thành phần phơi bày `configHx*()` cho mặc định, được đọc lúc render.
- **Hướng sự kiện** — Popup, overlay, tabs, upload dùng `EventEmitter` nội bộ để giao tiếp giữa các thành phần.

## Giấy phép

Việc sử dụng phi thương mại được cấp phép theo các điều khoản MIT. Sử dụng thương mại yêu cầu đăng ký và chứng nhận miễn phí. Mỗi dự án thương mại phải được đăng ký riêng. Xem [LICENSE](https://github.com/botlikes456/hx/blob/main/LICENSE).

Để đăng ký, hãy chọn một trong hai cách:

- **WeChat (nhanh hơn)**: tìm tài khoản `bradwoo8621` và ghi "request for HXBL" trong lời mời kết bạn.
- **GitHub issue**: mở một issue tại [https://github.com/botlikes456/hx/issues](https://github.com/botlikes456/hx/issues). Issue được kiểm tra định kỳ, nên đường qua WeChat thường nhanh hơn.

Liên hệ cấp phép thương mại: [bradwoo8621](https://github.com/bradwoo8621).
