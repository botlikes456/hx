# Pagination

## Cách dùng cơ bản

Điều khiển điều hướng trang với bộ chọn kích thước trang tùy chọn.

```tsx
// With page size selector
<HxPagination
  $model={form}
  $field="pagination"
  allowedPageSizes={[10, 20, 50]}
  showPageSize
  onPageNumberChange={async () => await fetchData()}
  onPageSizeChange={async (_, data) => { data.pageNumber = 1; await fetchData(); }}
/>

// Minimal — just page navigation
<HxPagination
  $model={form}
  $field="pagination"
  onPageNumberChange={async () => await loadPage()}
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | **Bắt buộc.** Model reactive; một bản sao chuẩn hóa nội bộ điều khiển việc render và các thay đổi được ghi lại vào nó (hoặc qua `write`) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Đường dẫn trường model cho `HxPaginationData` |
| `allowedPageSizes` | `[number, ...Array<number>]` | `[20]` | Các tùy chọn kích thước trang khả dụng. `pageSize` hiện tại được gộp vào và danh sách được sắp xếp |
| `showPageSize` | `boolean` | `false` | Chỉ có ý nghĩa với một kích thước duy nhất: render kích thước dưới dạng văn bản chỉ đọc. Với nhiều hơn một kích thước, bộ chọn luôn render |
| `gapX` | `HxGap` | `'xs'` | Khoảng cách ngang giữa các điều khiển |
| `read` | `($model, value, context) => Partial<HxPaginationData>` | — | Ánh xạ hình dạng model không chuẩn thành dữ liệu phân trang |
| `write` | `($model, data, context) => void` | — | Ghi lại tùy chỉnh (thay thế cách ghi model mặc định) |
| `ofTotalPagesKey` | `ReactNode` | `'~HxCommon.OfTotalPages'` | Văn bản hoặc khóa i18n sau số trang, ví dụ dấu `/` trong `1 / 5` |
| `perPageKey` | `ReactNode` | `'~HxCommon.PerPage'` | Văn bản hoặc khóa i18n sau số kích thước trang, ví dụ `/ Page` |
| `totalItemsKey1` | `ReactNode` | `'~HxCommon.TotalItems1'` | Văn bản hoặc khóa i18n trước tổng số mục, ví dụ `Total` |
| `totalItemsKey2` | `ReactNode` | `'~HxCommon.TotalItems2'` | Văn bản hoặc khóa i18n sau tổng số mục, ví dụ `Items` |
| `totalCommaKey` | `ReactNode` | `'~HxCommon.TotalComma'` | Văn bản hoặc khóa i18n giữa tổng số đếm và kích thước trang, ví dụ `,` |
| `loading` | `'none' \| 'start' \| 'end'` | `'none'` | Hiển thị chỉ báo xoay trên điều khiển trong khi callback thay đổi đang chạy (vị trí `start` / `end`) |
| `onPageNumberChange` | `($model, data, context) => Promise<void>` | — | Callback bất đồng bộ khi đổi trang; thay đổi bị hoàn tác nếu promise bị từ chối |
| `onPageSizeChange` | `($model, data, context) => Promise<void>` | — | Callback bất đồng bộ khi đổi kích thước trang; thay đổi bị hoàn tác nếu promise bị từ chối |
| `onPageChanged` | `($model, data, context) => Promise<void>` | — | Được gọi một lần sau khi thay đổi số trang/kích thước đã được áp dụng và ghi lại; lỗi được ghi log và không bao giờ hoàn tác thay đổi |

## Ghi chú render

Nút trang trước bị vô hiệu hóa ở trang 1; nút trang sau không được render ở trang cuối. Tổng số mục được render với định dạng phân cách hàng nghìn `nf0`.

## Callback thay đổi

`onPageNumberChange` / `onPageSizeChange` nhận một **bản chụp thuần** của dữ liệu phân trang nội bộ làm `data`. Thay đổi `totalPages` / `totalItems` trên bản chụp bên trong callback là cách được hỗ trợ để phản ánh kết quả từ máy chủ — các trường đã thay đổi được ghi lại vào `$model` tự động và điều khiển vẽ lại. Callback kích thước trang cũng có thể đặt lại `pageNumber` (ví dụ nhảy về trang 1 sau khi đổi kích thước); thay đổi chính trường đã kích hoạt thay đổi không có tác dụng. Khi promise trả về bị từ chối, trường kích hoạt hoàn tác về giá trị trước đó ở cả model nội bộ lẫn `$model`.

Trong khi callback đang chạy, điều khiển chặn tương tác tiếp theo bằng một lớp phủ toàn kích thước (bao gồm click chuột). Prop `loading` chỉ điều khiển việc chỉ báo xoay có hiển thị trong khoảng đó hay không — chặn tương tác áp dụng ở mọi chế độ. Nhập bàn phím trên popup đang mở không được lớp phủ bao phủ.

`onPageChanged` được gọi sau khi `onPageNumberChange` / `onPageSizeChange` đã resolve và bản chụp (có thể đã bị thay đổi) đã được ghi lại vào `$model`, một lần cho mỗi tương tác thành công. Khác với hai callback kia, việc nó bị từ chối không hoàn tác gì — thay đổi vẫn được áp dụng và lỗi được ghi log ra console. Dùng nó cho công việc tiếp theo không nên phủ quyết thay đổi, chẳng hạn làm mới thân bảng gắn với cùng model phân trang (`HxTable` nối việc làm mới thân bảng qua callback này).

## Render có điều kiện

- Các nút trước/sau và menu thả xuống số trang chỉ render khi `totalPages > 1`.
- Bộ chọn kích thước trang render khi danh sách kích thước đã gộp có hơn một mục. Với đúng một mục, `showPageSize` hiển thị văn bản kích thước chỉ đọc thay thế.
- Nhãn total-comma chỉ render khi có phần tử kích thước trang.

## Model nội bộ (`HxPaginationData`)

| Field | Type | Description |
|-------|------|-------------|
| `pageSize` | `number` | Số mục mỗi trang |
| `pageNumber` | `number` | Trang hiện tại (bắt đầu từ 1) |
| `totalPages` | `number` | Tổng số trang |
| `totalItems` | `number` | Tổng số mục |

> **Không gắn trình lắng nghe `ERO.on` vào các trường dữ liệu phân trang.** Thành phần đồng bộ trạng thái trang nội bộ và model qua nhiều bước ở mỗi thay đổi, nên trình lắng nghe trường sẽ nhận nhiều sự kiện mỗi tương tác và quan sát giá trị trung gian. Hãy phản ứng với thay đổi phân trang qua `onPageNumberChange` / `onPageSizeChange` thay thế — chúng được gọi một lần mỗi tương tác, sau khi model đã được ghi, và việc bị từ chối sẽ kích hoạt hoàn tác về giá trị trước đó.

## Tiện ích

```ts
import { readPaginationData } from '@hxbl/components';

// Reads $model.$field (with the optional `read` mapper) and normalizes it
readPaginationData({ $model, $field: 'pagination', allowedPageSizes: [20] }, context);
// => { pageSize: 20, pageNumber: 1, totalPages: 1, totalItems: ... }
```

## Cấu hình toàn cục

```ts
import { configHxPagination } from '@hxbl/components';
configHxPagination({ allowedPageSizes: [20], showPageSize: false, gapX: 'xs' });
```

## Bộ chọn kích thước trang

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxPagination} from '@hxbl/components';

const model = ERO.reactive({pageNumber: 1, pageSize: 10, totalPages: 20, totalItems: 200});

export default () => (
	<HxPagination
		$model={model}
		allowedPageSizes={[10, 20, 50]}
		showPageSize
		onPageNumberChange={async () => void 0}
	/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxPagination} from '@hxbl/components';

const model = ERO.reactive({pageNumber: 1, pageSize: 10, totalPages: 8, totalItems: 80});

export default () => (
	<HxPagination $model={model} onPageNumberChange={async () => void 0}/>
);
```
