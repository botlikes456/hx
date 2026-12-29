# Ứng dụng khuyến nghị

## Phù hợp

HX hướng tới các ứng dụng nơi biểu mẫu và dữ liệu chính là sản phẩm:

- **Công cụ nội bộ doanh nghiệp và bảng điều khiển quản trị** — màn hình CRUD, luồng phê duyệt, cấu hình hậu trường.
- **Ứng dụng nhiều biểu mẫu** — biểu mẫu dài, bộ trường động và trình hướng dẫn nhiều bước nơi nhiều điều khiển đọc và ghi một model.
- **Không gian làm việc nhiều dữ liệu** — bảng, bộ lọc, bảng chi tiết và trình biên tập trên cùng các đối tượng; liên kết tránh việc sao chép hàng giữa các thành phần.
- **Phối hợp giữa các thành phần** — một picker trong một panel cập nhật bản tóm tắt ở panel khác, hoặc một bảng làm mới từ model biểu mẫu, mà không cần đưa state lên cha chung.
- **Bundle nhạy cảm về phụ thuộc** — ứng dụng không thể kham nổi một runtime CSS-in-JS hoặc một thư viện biểu mẫu chồng lên React.

## Ít phù hợp hơn

- **Trang tĩnh nhỏ** nơi một vài input có điều khiển còn đơn giản hơn việc tiếp nhận một lớp dữ liệu.
- **Kiến trúc cam kết dùng React state làm nguồn sự thật duy nhất** (ví dụ một store Redux bất biến có yêu cầu tua thời gian). HX vẫn có thể render dữ liệu như vậy, nhưng giữ một model reactive làm nguồn sự thật thứ hai làm mất đi mục đích.
