# So sánh

HX không phải là bản thay thế thả vào cho một thư viện thành phần có điều khiển. Sự khác biệt dễ thấy nhất ở ba tầng: so với các thư viện thành phần nói chung, so với các thư viện React cụ thể, và so với các thư viện Vue/Angular mà framework của chúng vốn đã có reactivity.

## Khác biệt so với các thư viện thành phần thông thường

Hầu hết thư viện thành phần là tập hợp các widget: mỗi thành phần nhận props và phát sự kiện, và ứng dụng quyết định state nằm ở đâu và di chuyển giữa các thành phần thế nào. HX có quan điểm riêng về câu hỏi đó — nó cung cấp một lớp dữ liệu cùng với các thành phần và biến liên kết thành một phần của API thành phần.

| Concern | Component libraries in general | HX |
|---------|-------------------------------|----|
| Quyền sở hữu state | Vấn đề của ứng dụng; các thành phần chủ yếu không trạng thái | `@hxbl/data` thuộc cùng họ gói với các thành phần |
| Liên kết dữ liệu | Props và sự kiện; liên kết hai chiều để cho ứng dụng hoặc thư viện biểu mẫu lo | `$model` + `$field` trên chính thành phần |
| Đồng bộ giữa các thành phần | Ứng dụng truyền dữ liệu xuống hoặc đưa vào một store dùng chung | Model phát sự kiện thay đổi theo đường dẫn; mọi thành phần đăng ký theo dõi đường dẫn đó đều cập nhật |
| Styling | Đa dạng: CSS/SCSS, tên class, CSS-in-JS | Thuộc tính `data-hx-*` và CSS custom property trong một cascade layer |
| Runtime bổ sung | Thường có runtime styling và/hoặc thư viện biểu mẫu | Không có runtime CSS-in-JS, không có thư viện biểu mẫu |
| Tính quan điểm | Thường để bạn chọn cách quản lý state | Quy định rõ model và phong cách liên kết |

Đồng bộ giữa các thành phần không phải tính năng riêng xếp chồng lên liên kết; nó tự nảy sinh từ hệ thống sự kiện của model. Một lần ghi qua proxy phát sự kiện thay đổi mang theo đường dẫn, giá trị cũ và giá trị mới. Mọi thành phần đăng ký theo dõi đường dẫn đó — hoặc đường dẫn wildcard khớp — đều nhận sự kiện và tự cập nhật, bất kể nó nằm ở đâu trong cây React:

```tsx
const model = reactive({user: {name: 'Ada'}});

<HxInput $model={model} $field="user.name"/>   // writes through the proxy
<HxLabel $model={model} $field="user.name"/>   // subscribed with ERO.on
<HxButton
    $model={model}
    text="Save"
    $disabled={{on: 'user.name', handle: (_event, m) => m.user.name === '', default: m => m.user.name === ''}}
/>
```

Không có ngữ cảnh dùng chung, event bus hay việc render lại của cha nào liên quan. Đó chính là phần mà một thư viện thành phần thông thường để lại cho ứng dụng: nó định nghĩa nơi một giá trị được lưu, nhưng không định nghĩa cách phần còn lại của UI nghe về thay đổi đó.

Hệ quả là một thư viện hẹp hơn, thiên về quan điểm hơn. Các điều khiển, nhãn, bảng và picker luôn nhất quán miễn phí, nhưng ứng dụng phải tiếp nhận hệ thống model thay vì cắm HX vào một vùng chứa state tùy ý.

## Khác biệt so với các thư viện thành phần React

Các thư viện thành phần React thường theo quy ước thành phần có điều khiển: thành phần nhận `value` và gọi `onChange`, còn ứng dụng lưu giá trị trong React state hoặc một store. HX thay thế hợp đồng đó bằng một model proxy có thể thay đổi.

| Concern | Typical React component libraries | HX |
|---------|-----------------------------------|----|
| Giá trị trường | `value` + `onChange` mỗi trường | `$model` + `$field`; thành phần đọc và ghi model |
| Quyền sở hữu state | Đưa lên React state, thường bị sao chép trong thư viện biểu mẫu và cache máy chủ | Một đối tượng reactive; mọi thành phần đã liên kết chia sẻ nó |
| Cập nhật | Ghi state render lại cây con của thành phần sở hữu | Đăng ký theo đường dẫn; chỉ các thành phần liên kết với đường dẫn đã thay đổi mới cập nhật |
| Trường liên quan | Trình xử lý đọc và cập nhật các lát state khác | Mọi thành phần có thể đọc mọi đường dẫn vào mọi lúc |
| Biểu mẫu | Formik, React Hook Form hoặc trình xử lý viết tay thường được thêm vào | `HxWithCheck` và các API ngữ cảnh biểu mẫu được tích hợp sẵn |
| Styling | CSS-in-JS hoặc tên class được sinh thường gặp | Thuộc tính `data-hx-*` và CSS custom property |
| Mức ghép nối | Gói UI độc lập với bất kỳ thư viện state nào | Các thành phần được thiết kế xoay quanh `@hxbl/data` |

Mô hình render của React không thay đổi: model không phải React state, và React không tự động theo dõi nó. Các thành phần đăng ký theo dõi các đường dẫn chúng dùng bằng `ERO.on` và tự cập nhật khi những đường dẫn đó thay đổi. Mô hình mental gần nhất trong React là store có thể thay đổi của một thư viện biểu mẫu — nhưng cùng model đó còn đỡ bảng, picker, panel và label thuần, không chỉ việc gửi biểu mẫu.

## Khác biệt so với các thư viện Vue và Angular

Vue và Angular vốn đã cung cấp reactivity ở cấp framework, và các thư viện thành phần của chúng được xây trên đó. HX mang một ý tưởng tương đương tới React, nhưng dưới dạng một model tường minh, địa chỉ theo đường dẫn, thay vì một phần ngầm định của hệ thống render.

| Concern | Vue / Angular component libraries | HX |
|---------|-----------------------------------|----|
| Nguồn reactivity | Vue: `reactive()` / `ref()`; Angular: observable RxJS, form control và signal | Model proxy từ `@hxbl/data` với sự kiện thay đổi theo đường dẫn |
| Cú pháp liên kết | Vue: `v-model`; Angular: `[(ngModel)]` hoặc `formControlName` | `$model` + `$field` với đường dẫn chuỗi |
| Theo dõi cập nhật | Vue theo dõi phụ thuộc khi render; Angular dùng change detection, observable hoặc signal | Các thành phần đăng ký theo dõi đường dẫn rõ ràng bằng `ERO.on`; React state không liên quan |
| Kiểm tra hợp lệ | Module biểu mẫu của framework hoặc validator bên thứ ba | `HxWithCheck` và các API ngữ cảnh biểu mẫu, tách khỏi model |
| Mức ghép nối framework | Gắn với runtime của framework (trình biên dịch template, DI, change detection) | Lớp dữ liệu không phụ thuộc framework; các thành phần chỉ dành cho React |

Một lập trình viên Vue sẽ nhận ra model dựa trên proxy, nhưng HX không tự theo dõi phụ thuộc khi render: thành phần phải đăng ký theo dõi các đường dẫn nó hiển thị. Một lập trình viên Angular đến từ Reactive Forms sẽ nhận ra các đường dẫn tường minh và sự tách biệt giữa model và kiểm tra hợp lệ, nhưng không có đối tượng `FormGroup`, đường ống observable hay dependency injection nào để học.

Sợi dây chung: Vue và Angular biến reactivity thành một nguyên thủy của framework; HX đóng gói nó thành một lớp dữ liệu tường minh mà các thành phần React chọn tham gia, từng đường dẫn một.
