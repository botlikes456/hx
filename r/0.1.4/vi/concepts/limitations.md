# Giới hạn

Liên kết reactive được cố ý giữ nhỏ: nó di chuyển giá trị, không thay thế React state hay hệ thống kiểm tra hợp lệ. Đây là các ràng buộc cần thiết kế xoay quanh.

## Ràng buộc của model

- **Gốc phải là một đối tượng.** `reactive([])` ném lỗi; hãy bọc mảng trong một đối tượng (`reactive({items: []})`).
- **`.` và `*` là ký tự đường dẫn dành riêng.** Một thuộc tính có tên chứa `.` bị tách thành các đoạn, và thuộc tính tên `*` được xử lý như wildcard, nên không cái nào có thể được địa chỉ hóa nguyên văn.
- **Thay đổi qua proxy.** `ERO.revoke()` trả về đối tượng thuần bên dưới; thay đổi thực hiện trên đối tượng đó không phát sự kiện. Điều tương tự áp dụng cho bất kỳ bản sao tách rời nào.
- **Đường dẫn dài là chuỗi.** Đường dẫn không được kiểm tra so với kiểu model lúc runtime. Đọc một đường dẫn gõ sai trả về `undefined`; ghi một đường dẫn gõ sai sẽ hiện thực hóa đường dẫn đã cho, nên một lỗi gõ có thể tạo ra cấu trúc ngoài ý muốn thay vì thất bại.

## Ghi âm thầm

`ERO.setValueSilent()` mặc định là `mute-all`: lần ghi được áp dụng nhưng không phát sự kiện thay đổi nào. Truyền `'loud'` hoặc `'mute-leaf'` khi một số trình lắng nghe vẫn phải chạy. Các thành phần input dùng dạng âm thầm cho việc gõ có hoãn, nên logic liên kết không được giả định mỗi lần nhấn phím đều tạo sự kiện.

## Tích hợp React

- **Đừng sao chép model vào React state.** Giữ một bản sao `useState` của cùng dữ liệu tái tạo lại vấn đề đồng bộ mà model tồn tại để tránh. Dùng React state cho các mối quan tâm chỉ thuộc UI (`open`, `hovered`, bản nháp cục bộ) và model reactive cho dữ liệu nghiệp vụ.
- **Model không phải engine kiểm tra hợp lệ.** Liên kết cho bạn lan truyền giá trị, không phải quy tắc. Dùng [`HxWithCheck`](/components/with-check) và các API ngữ cảnh biểu mẫu để kiểm tra hợp lệ.
- **Thay đổi không phải yêu cầu render.** Một thành phần render lại khi một đường dẫn nó đăng ký theo dõi thay đổi. Ghi vào một đường dẫn không gì hiển thị là đúng và rẻ, nhưng nó sẽ không cập nhật các thành phần React tùy ý đọc model khi render.
