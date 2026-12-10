# Upload

## 基本用法

文件上传，支持多种显示变体、进度跟踪和图片预览。

在 RTL 方向下，画廊全屏预览会镜像：背景到缩略图的过渡以及底部操作栏的居中会跟随触发器缩略图的行内起始边缘。

`HxWithCheckUpload` 增加校验（见 [WithCheck](/components/with-check)）。

## 上传契约

`upload` 接收浏览器 `File` 对象，并且每个文件必须解析为一个 `HxUploadingFile`。它本身不执行任何上传；组件会调用每个返回的 `upload` 回调。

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

| 属性 | 类型 | 默认值 | 描述 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | 响应式模型 |
| `$field` | `ModelPath<T> \| HxDataPath` | — | 模型字段路径 |
| `color` | `HxColor` | `'primary'` | 按钮和高亮的主题颜色 |
| `variant` | `HxButtonVariant \| 'dnd' \| 'gallery'` | `'solid'` | 显示变体（`solid`、`outline`、`ghost`、`link`、`dnd`、`gallery`） |
| `maxFileCount` | `number` | `Infinity` | 最大文件数。`1` = 单文件模式；`<= 0` 会变为 `Infinity` |
| `maxFileSize` | `number` | `Infinity` | 最大文件大小（字节），按文件检查；`<= 0` 会变为 `Infinity` |
| `accept` | `string \| string[]` | — | MIME 类型（`'image/*'`）或扩展名（`['.pdf', '.docx']`） |
| `capture` | `boolean \| 'environment' \| 'user'` | — | 移动端相机捕获模式 |
| `read` | `($model, $field, value, context) => HxUploadFile[]` | — | 自定义模型读取器 |
| `write` | `($model, $field, data, context) => void` | — | 自定义模型写入器 |
| `upload` | `(files: File[], $model, context) => Promise<HxUploadingFile[]>` | **必填** | 构建每个文件的上传处理器。返回的 promise 不得 reject |
| `download` | `(file, $model, context) => Promise<void>` | **必填** | 执行下载本身 |
| `preview` | `(file, $model, context) => Promise<Uint8Array \| undefined>` | — | 完整图片字节（画廊模式） |
| `thumbnail` | `(file, $model, context) => Promise<Uint8Array \| undefined>` | — | 缩略图字节（画廊模式）；回退到 `preview` |
| `buttonUploadKey` | `ReactNode` | `'~HxCommon.ButtonUpload'` | 按钮变体的触发标签 |
| `galleryUploadKey` | `ReactNode` | `'~HxCommon.GalleryUpload'` | 画廊模式的触发标签 |
| `dndUploadKey` | `ReactNode` | `'~HxCommon.DndUpload'` | DnD 模式的触发标签 |
| `dndDescKey` | `ReactNode` | — | DnD 模式的描述文本 |

`upload` 和 `download` 都是必填的。

## 文件类型

### HxUploadFile

```ts
interface HxUploadFile {
  name: string;
  size?: number;   // bytes, copy it from the browser File.size
  mimeType?: string;
}
```

`size` 是 `maxFileSize` 检查读取的内容。如果 `upload` 实现省略了它，该文件会被视为未测量，并无论 `maxFileSize` 如何都会上传。

### HxUploadingFile

```ts
interface HxUploadingFile {
  details: HxUploadFile & {bytes?: Uint8Array};  // required
  upload: (callback: (percentage: number) => void) => Promise<HxUploadFile | string>;
  percentageSupport?: boolean;
  abort?: AbortController;
}
```

- `upload` 解析为上传后的详情，或解析为非空字符串以显示自定义的按文件错误。字符串 `'over-max-size'`、`'not-acceptable'` 和 `'error'` 是保留的：它们会映射到内置的 i18n 消息，而不是按字面显示。**被拒绝的** promise 会被捕获并显示为通用的 `'error'` 消息；不要通过 reject 来报告领域错误。
- 进度回调（以及进度条）要生效，`percentageSupport` 必须为 `true`。否则回调是无操作，不会渲染进度条。
- 当用户删除进行中的文件，以及单文件上传被新选择替换时，`abort` 会被中止。

### HxUploadedFile

```ts
interface HxUploadedFile {
  details: HxUploadFile;
}
```

#### 上传后替换文件详情

每个文件的 `upload` 函数拥有它所属的 `HxUploadingFile`，因此它可以在请求运行期间重写 `file.details`。上传成功时 `file.details` 指向什么，就会写入模型什么：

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

就地修改现有的 `details` 对象也可以；赋值为新对象会为持有引用的代码保留上传前的详情不变。

## 文件大小校验

`maxFileSize` 在选择后按文件强制执行：

- 每个选择的文件都会进入列表，包括超大文件。超大文件不会被过滤掉。
- 超大文件永远不会开始上传。它会显示 `fileOverMaxSizeKey` 消息而不是进度条，旁边有重试和删除按钮；重试按钮会重新运行相同的检查。
- 初始上传和重试都会运行相同的检查。
- 在单文件模式下，一旦选择新文件，前一个文件就会被清除（进行中的上传会被中止），因此选择超大的替换文件会留下空模型，并在列表中留下一个错误项。
- 如果选择超过 `maxFileCount`，**整个选择会被拒绝**（不会添加任何内容），并给出 `filesOverMaxCountKey`；现有文件保留。
- 如果 `upload` 属性返回的 promise 本身被拒绝（读取失败），整个选择会被清除，并引发全局错误 `fileReadErrorKey`。

## 变体

| 变体 | 触发器 |
|---------|---------|
| `solid` / `outline` / `ghost` / `link` | 按钮——打开原生文件选择器 |
| `dnd` | 拖放区域，回退到文件选择器 |
| `gallery` | 图片缩略图网格，带全屏预览传送门（缩放、下载、带动画背景关闭） |

画廊模式需要图片 `accept`；没有的话，`useAcceptCheck` 会记录控制台警告/表格。支持的图片格式从 magic bytes 检测：JPEG、PNG、GIF、WEBP、BMP、APNG、AVIF。

## 导出

除 `HxUpload` 和 `HxWithCheckUpload` 外，barrel 还导出 `configHxUpload`、`HxUploadSettings` 类型以及 props/文件类型。内部 item/trigger 组件（`UploadButton`、`UploadDnd`、`UploadGallery`、`UploadItemGallery`、`UploadItemList`、`UploadItemGalleryPreview`、`UploadError`）不是公开的。

## 原生 DOM 事件

文件输入框、拖放区域和画廊元素转发标准 DOM 事件，但主要交互通过回调进行：`upload`、`download`、`preview`、`thumbnail`。DnD 事件在内部处理。

## 全局配置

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

## 拖放

## 配合校验

校验在变化时运行。上传一个文件，然后移除它。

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
