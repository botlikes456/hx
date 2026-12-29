# Upload

## Cách dùng cơ bản

Tải tệp lên với nhiều biến thể hiển thị, theo dõi tiến độ và xem trước ảnh.

Theo hướng RTL, phần xem trước toàn màn hình của gallery được lật ngược: chuyển tiếp từ nền mờ sang ảnh thu nhỏ và căn giữa thanh hành động dưới cùng đi theo cạnh inline-start của ảnh thu nhỏ kích hoạt.

`HxWithCheckUpload` bổ sung kiểm tra hợp lệ (xem [WithCheck](/components/with-check)).

## Hợp đồng Upload

`upload` nhận các đối tượng `File` của trình duyệt và phải phân giải thành một `HxUploadingFile` cho mỗi tệp. Nó không tự tải lên gì cả; thành phần gọi từng callback `upload` được trả về.

```tsx
// Button-style, single file
<HxUpload
  $model={form} $field="resume"
  maxFileCount={1}
  accept={['.pdf', '.docx']}
  maxFileSize={10 * 1024 * 1024}
  upload={async files => files.map(raw => ({
    details: {name: raw.name, size: raw.size},
    percentageSupport: true,
    upload: async onProgress => api.upload(raw, onProgress)
  }))}
  download={async (file) => downloadFile(file)}
/>

// Drag-and-drop zone
<HxUpload
  $model={form} $field="docs"
  variant="dnd"
  upload={uploadFn}
  download={downloadFn}
  dndUploadKey="Drop files here"
  dndDescKey="Max 10MB per file"
/>

// Image gallery with preview
<HxUpload
  $model={form} $field="photos"
  variant="gallery"
  accept="image/*"
  maxFileCount={5}
  upload={uploadFn}
  download={downloadFn}
  preview={async (file) => fetchFullImage(file)}
  thumbnail={async (file) => fetchThumbnail(file)}
/>

// Camera capture on mobile
<HxUpload
  $model={form} $field="idPhoto"
  maxFileCount={1}
  capture="environment"
  accept="image/*"
  upload={uploadFn}
  download={downloadFn}
/>
```

## Props

| Prop | Kiểu | Mặc định | Mô tả |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Model reactive |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Đường dẫn trường model |
| `color` | `HxColor` | `'primary'` | Màu theme cho nút và điểm nhấn |
| `variant` | `HxButtonVariant \| 'dnd' \| 'gallery'` | `'solid'` | Biến thể hiển thị (`solid`, `outline`, `ghost`, `link`, `dnd`, `gallery`) |
| `maxFileCount` | `number` | `Infinity` | Số tệp tối đa. `1` = chế độ một tệp; `<= 0` trở thành `Infinity` |
| `maxFileSize` | `number` | `Infinity` | Kích thước tệp tối đa tính bằng byte, kiểm tra theo từng tệp; `<= 0` trở thành `Infinity` |
| `accept` | `string \| string[]` | — | Kiểu MIME (`'image/*'`) hoặc phần mở rộng (`['.pdf', '.docx']`) |
| `capture` | `boolean \| 'environment' \| 'user'` | — | Chế độ chụp ảnh trên di động |
| `read` | `($model, $field, value, context) => HxUploadFile[]` | — | Trình đọc model tùy chỉnh |
| `write` | `($model, $field, data, context) => void` | — | Trình ghi model tùy chỉnh |
| `upload` | `(files: File[], $model, context) => Promise<HxUploadingFile[]>` | **bắt buộc** | Xây dựng trình xử lý upload cho từng tệp. Promise được trả về không được reject |
| `download` | `(file, $model, context) => Promise<void>` | **bắt buộc** | Thực hiện việc tải xuống |
| `preview` | `(file, $model, context) => Promise<Uint8Array \| undefined>` | — | Byte ảnh đầy đủ (chế độ gallery) |
| `thumbnail` | `(file, $model, context) => Promise<Uint8Array \| undefined>` | — | Byte ảnh thu nhỏ (chế độ gallery); quay lại `preview` |
| `buttonUploadKey` | `ReactNode` | `'~HxCommon.ButtonUpload'` | Nhãn kích hoạt cho các biến thể nút |
| `galleryUploadKey` | `ReactNode` | `'~HxCommon.GalleryUpload'` | Nhãn kích hoạt cho chế độ gallery |
| `dndUploadKey` | `ReactNode` | `'~HxCommon.DndUpload'` | Nhãn kích hoạt cho chế độ DnD |
| `dndDescKey` | `ReactNode` | — | Văn bản mô tả cho chế độ DnD |

`upload` và `download` đều bắt buộc.

## Kiểu tệp

### HxUploadFile

```ts
interface HxUploadFile {
  name: string;
  size?: number;   // bytes, copy it from the browser File.size
  mimeType?: string;
}
```

`size` là thứ mà phép kiểm tra `maxFileSize` đọc. Nếu phần cài đặt `upload` bỏ qua nó, tệp đó được coi là chưa đo và được tải lên bất kể `maxFileSize`.

### HxUploadingFile

```ts
interface HxUploadingFile {
  details: HxUploadFile & {bytes?: Uint8Array};  // required
  upload: (callback: (percentage: number) => void) => Promise<HxUploadFile | string>;
  percentageSupport?: boolean;
  abort?: AbortController;
}
```

- `upload` phân giải với chi tiết đã tải lên, hoặc với một chuỗi không rỗng để hiển thị lỗi theo từng tệp tùy chỉnh. Các chuỗi `'over-max-size'`, `'not-acceptable'` và `'error'` được dành riêng: chúng ánh xạ tới các thông báo i18n tích hợp thay vì hiển thị theo nghĩa đen. Một promise bị **reject** được bắt và hiển thị dưới dạng thông báo `'error'` chung; đừng reject để báo lỗi miền nghiệp vụ.
- `percentageSupport` phải là `true` để callback tiến độ (và thanh tiến độ) hoạt động. Ngược lại callback là no-op và không có thanh nào được render.
- `abort` bị hủy khi người dùng xóa một tệp đang trong tiến trình, và khi upload một tệp bị thay thế bởi lựa chọn mới.

### HxUploadedFile

```ts
interface HxUploadedFile {
  details: HxUploadFile;
}
```

#### Thay thế chi tiết tệp sau khi upload

Hàm `upload` theo từng tệp sở hữu `HxUploadingFile` mà nó thuộc về, nên nó có thể ghi lại `file.details` trong khi yêu cầu đang chạy. Bất cứ thứ gì `file.details` trỏ tới khi upload thành công sẽ được ghi vào model:

```tsx
upload={async files => files.map(raw => {
  const uploading: HxUploadingFile = {
    details: {name: raw.name, size: raw.size},
    upload: async () => {
      const saved = await api.save(raw);
      // replace the local details with what the server returned
      uploading.details = {name: saved.name, size: saved.size, mimeType: saved.mimeType};
      return saved;
    }
  };
  return uploading;
})}
```

Sửa đổi trực tiếp đối tượng `details` hiện có cũng hoạt động; gán một đối tượng mới giữ chi tiết trước khi upload nguyên vẹn cho mã còn giữ tham chiếu tới chúng.

## Kiểm tra hợp lệ kích thước tệp

`maxFileSize` được thực thi theo từng tệp, sau khi chọn:

- Mọi tệp được chọn đều vào danh sách, kể cả tệp quá lớn. Tệp quá lớn không bị lọc ra.
- Tệp quá lớn không bao giờ bắt đầu tải lên. Nó được render với thông báo `fileOverMaxSizeKey` thay cho thanh tiến độ, bên cạnh nút thử lại và xóa; nút thử lại chạy lại cùng phép kiểm tra.
- Phép kiểm tra tương tự chạy cho lần tải lên ban đầu và cho lần thử lại.
- Ở chế độ một tệp, tệp trước đó được xóa ngay khi một tệp mới được chọn (một upload đang trong tiến trình bị hủy), nên chọn một tệp thay thế quá lớn để lại model rỗng với một mục lỗi trong danh sách.
- Nếu lựa chọn vượt quá `maxFileCount`, **toàn bộ lựa chọn bị từ chối** (không thêm gì) với `filesOverMaxCountKey`; các tệp hiện có được giữ nguyên.
- Nếu promise của prop `upload` tự reject (lỗi đọc), toàn bộ lựa chọn bị xóa và lỗi toàn cục `fileReadErrorKey` được phát.

## Biến thể

| Biến thể | Kích hoạt |
|---------|---------|
| `solid` / `outline` / `ghost` / `link` | Nút — mở trình chọn tệp gốc |
| `dnd` | Vùng kéo và thả với phương án dự phòng trình chọn tệp |
| `gallery` | Lưới ảnh thu nhỏ với portal xem trước toàn màn hình (thu phóng, tải xuống, đóng với nền mờ có animation) |

Chế độ gallery yêu cầu `accept` là ảnh; không có nó, `useAcceptCheck` ghi cảnh báo/bảng ra console. Các định dạng ảnh được hỗ trợ được phát hiện từ magic bytes: JPEG, PNG, GIF, WEBP, BMP, APNG, AVIF.

## Xuất khẩu

Ngoài `HxUpload` và `HxWithCheckUpload`, barrel xuất khẩu `configHxUpload`, kiểu `HxUploadSettings`, và các kiểu props/tệp. Các thành phần mục/trigger nội bộ (`UploadButton`, `UploadDnd`, `UploadGallery`, `UploadItemGallery`, `UploadItemList`, `UploadItemGalleryPreview`, `UploadError`) không công khai.

## Sự kiện DOM gốc

Ô nhập tệp, vùng thả và các phần tử gallery chuyển tiếp các sự kiện DOM tiêu chuẩn, nhưng tương tác chính là qua các callback: `upload`, `download`, `preview`, `thumbnail`. Sự kiện DnD được xử lý bên trong.

## Cấu hình toàn cục

```ts
import { configHxUpload } from '@hxbl/components';
configHxUpload({
  color: 'primary',
  variant: 'solid',
  previewZIndex: 1000,  // min 10
  // i18n message keys used by the built-in checks and errors
  filesOverMaxCountKey: '~HxCommon.UploadOverMaxCount',
  fileOverMaxSizeKey: '~HxCommon.UploadOverMaxSize',
  fileNotAcceptableKey: '~HxCommon.UploadNotAcceptable',
  fileReadErrorKey: '~HxCommon.UploadReadFileError',
  fileUploadErrorKey: '~HxCommon.UploadError'
});
```

## Kéo và thả

## Có kiểm tra hợp lệ

Kiểm tra hợp lệ chạy khi thay đổi. Tải một tệp lên, rồi xóa nó.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxUpload} from '@hxbl/components';

const upload = async (files: Array<File>) => files.map(file => ({
	details: {name: file.name, size: file.size},
	percentageSupport: true,
	upload: async (onProgress: (percent: number) => void) => {
		for (let percent = 0; percent <= 100; percent += 20) {
			await new Promise(resolve => setTimeout(resolve, 80));
			onProgress(percent);
		}
		return {name: file.name, size: file.size};
	}
}));
const download = async () => void 0;
const model = ERO.reactive({files: []});

export default () => (
	<HxUpload $model={model} $field="files" variant="dnd" upload={upload} download={download}/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxUpload} from '@hxbl/components';

const upload = async (files: Array<File>) => files.map(file => ({
	details: {name: file.name, size: file.size},
	percentageSupport: true,
	upload: async (onProgress: (percent: number) => void) => {
		for (let percent = 0; percent <= 100; percent += 20) {
			await new Promise(resolve => setTimeout(resolve, 80));
			onProgress(percent);
		}
		return {name: file.name, size: file.size};
	}
}));

const download = async () => void 0;
const model = ERO.reactive({files: []});

export default () => (
	<HxUpload $model={model} $field="files" upload={upload} download={download}/>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckUpload} from '@hxbl/components';

const upload = async (files: Array<File>) => files.map(file => ({
	details: {name: file.name, size: file.size},
	percentageSupport: true,
	upload: async (onProgress: (percent: number) => void) => {
		for (let percent = 0; percent <= 100; percent += 20) {
			await new Promise(resolve => setTimeout(resolve, 80));
			onProgress(percent);
		}
		return {name: file.name, size: file.size};
	}
}));
const download = async () => void 0;
const model = ERO.reactive({files: []});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckUpload
			$model={model}
			$field="files"
			upload={upload}
			download={download}
			$check={{handle: (_event, m) => ((m as {files?: unknown[]}).files?.length ?? 0) > 0 ? void 0 : 'Upload at least one file'}}
		/>
	</div>
);
```
