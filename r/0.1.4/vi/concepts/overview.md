# Tại sao dùng dữ liệu reactive

Các thành phần HX không theo mẫu thành phần có điều khiển. Một điều khiển biểu mẫu không được điều khiển bởi prop `value` cộng callback `onChange`; nó liên kết trực tiếp với một model dựa trên proxy, có thể thay đổi, từ [`@hxbl/data`](/data/overview). Model là nguồn sự thật duy nhất, được chia sẻ bởi mọi thành phần trỏ tới nó.

Đây là khác biệt kiến trúc chính giữa HX và hầu hết các thư viện thành phần React, và nó định hình cách các ứng dụng dùng HX được viết.

## Đường cơ sở thành phần có điều khiển

Với một thư viện thành phần có điều khiển, ứng dụng sở hữu state biểu mẫu trong React state. Mỗi trường cần một giá trị và một trình xử lý thay đổi, và các trường liên quan cần trình xử lý đọc và cập nhật lẫn nhau:

```tsx
const [user, setUser] = useState({name: '', email: ''});

<Input
  value={user.name}
  onChange={event => setUser({...user, name: event.target.value})}
/>
<Input
  value={user.email}
  onChange={event => setUser({...user, email: event.target.value})}
/>
```

Cùng dữ liệu đó thường phải được đưa lên cha, truyền xuống lại, sao chép vào thư viện biểu mẫu, và giữ đồng bộ với cache máy chủ. Mỗi bản sao là một chỗ nữa nơi giá trị có thể bị lệch.

## Giải pháp reactive

Với HX, ứng dụng sở hữu một đối tượng reactive. Các thành phần đọc và ghi nó theo đường dẫn:

```tsx
import {reactive} from '@hxbl/data';

const user = reactive({name: '', email: ''});

<HxInput $model={user} $field="name"/>
<HxInput $model={user} $field="email"/>
<HxLabel $model={user} $field="name"/>
```

Không có trình xử lý thay đổi để viết, không có spread đối tượng mỗi lần nhấn phím, và không có bản sao thứ hai của các giá trị trường. Gõ vào một input cập nhật model; bất kỳ thứ gì khác liên kết với cùng đường dẫn đều thấy giá trị mới. Logic nghiệp vụ có thể đọc trực tiếp `user.name`, vào bất kỳ lúc nào, mà không phải hỏi React state hiện tại.

Sự đánh đổi là có chủ đích: model sống ngoài vòng render của React. Thay đổi nó không tự render lại cây — các thành phần đăng ký theo dõi các đường dẫn chúng quan tâm, như mô tả trong [Liên kết model](/concepts/model-binding).
