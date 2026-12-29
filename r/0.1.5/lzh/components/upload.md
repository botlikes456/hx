# 上传

## 基本用法

文件上传，具多种显示变体、进度追踪及图像预览。

RTL 方向，画廊全屏预览镜像：由背景至缩略图之过渡，及底动作栏之居中，皆随触发缩略图之内联起缘。

`HxWithCheckUpload` 益以校验（见 [WithCheck](/components/with-check)）。

## 上传之约

`upload` 受浏览器之 `File` 对象，须逐文件各解为一 `HxUploadingFile`。其自身不传何物；组件呼各所返之 `upload` 回调。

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

## 属性

| 属性 | 类型 | 默认 | 释义 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | 响应式模型 |
| `$field` | `ModelPath<T> \| HxDataPath` | — | 模型字段路径 |
| `color` | `HxColor` | `'primary'` | 按钮及高亮之主题色 |
| `variant` | `HxButtonVariant \| 'dnd' \| 'gallery'` | `'solid'` | 显示之变体（`solid`、`outline`、`ghost`、`link`、`dnd`、`gallery`） |
| `maxFileCount` | `number` | `Infinity` | 至多文件数。`1` = 单文件之式；`<= 0` 则为 `Infinity` |
| `maxFileSize` | `number` | `Infinity` | 至多文件大小（字节），逐文件检之；`<= 0` 则为 `Infinity` |
| `accept` | `string \| string[]` | — | MIME 类型（`'image/*'`）或扩展名（`['.pdf', '.docx']`） |
| `capture` | `boolean \| 'environment' \| 'user'` | — | 移动端之相机摄取之式 |
| `read` | `($model, $field, value, context) => HxUploadFile[]` | — | 自定之模型读取器 |
| `write` | `($model, $field, data, context) => void` | — | 自定之模型写入器 |
| `upload` | `(files: File[], $model, context) => Promise<HxUploadingFile[]>` | **必填** | 构逐文件之上传处理器。所返之 promise 不可拒 |
| `download` | `(file, $model, context) => Promise<void>` | **必填** | 自任其下载 |
| `preview` | `(file, $model, context) => Promise<Uint8Array \| undefined>` | — | 全图之字节（画廊之式） |
| `thumbnail` | `(file, $model, context) => Promise<Uint8Array \| undefined>` | — | 缩略图之字节（画廊之式）；退而用 `preview` |
| `buttonUploadKey` | `ReactNode` | `'~HxCommon.ButtonUpload'` | 按钮变体之触发题字 |
| `galleryUploadKey` | `ReactNode` | `'~HxCommon.GalleryUpload'` | 画廊式之触发题字 |
| `dndUploadKey` | `ReactNode` | `'~HxCommon.DndUpload'` | 拖放式之触发题字 |
| `dndDescKey` | `ReactNode` | — | 拖放式之说明文 |

`upload` 与 `download` 皆必填。

## 文件类型

### HxUploadFile

```ts
interface HxUploadFile {
  name: string;
  size?: number;   // bytes, copy it from the browser File.size
  mimeType?: string;
}
```

`size` 乃 `maxFileSize` 之检所读者。若 `upload` 之实现略之，则该文件视为未量，不问 `maxFileSize` 而径传。

### HxUploadingFile

```ts
interface HxUploadingFile {
  details: HxUploadFile & {bytes?: Uint8Array};  // required
  upload: (callback: (percentage: number) => void) => Promise<HxUploadFile | string>;
  percentageSupport?: boolean;
  abort?: AbortController;
}
```

- `upload` 以所传之详情而解，或以非空字符串示逐文件之自定义错误。字符串 `'over-max-size'`、`'not-acceptable'` 及 `'error'` 为保留：皆映射内置之 i18n 消息，而不直显。**被拒**之 promise 见捕，示为通用 `'error'` 消息；勿以拒报领域之误。
- `percentageSupport` 须为 `true`，进度回调（及进度条）乃活。否则回调为空操作，条亦不渲。
- 用户删在途之文件，或以新选替单文件之上传时，`abort` 见中止。

### HxUploadedFile

```ts
interface HxUploadedFile {
  details: HxUploadFile;
}
```

#### 上传后替换文件详情

逐文件之 `upload` 函数有其所属之 `HxUploadingFile`，故请求行时可改 `file.details`。上传成功之际，`file.details` 所指者，即写入模型者：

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

即于原 `details` 对象上改之亦可；赋以新对象，则上传前之详情，于持其引用之代码仍完。

## 文件大小之校验

`maxFileSize` 逐文件施之，于选择之后：

- 所选之文件尽入其列，逾大者亦与焉。逾大者不滤。
- 逾大之文件终不启传。渲时以 `fileOverMaxSizeKey` 之消息代进度条，旁列重试及删除之钮；重试之钮复行同检。
- 初传与重试，皆行同检。
- 单文件之式，新者一选则旧者即清（在途之上传见止），故择逾大之替者，模型空而列中存一误项。
- 所选若逾 `maxFileCount`，则**尽拒其选**（一无所加），以 `filesOverMaxCountKey` 示之；已有之文件仍存。
- 若 `upload` 属性之 promise 自拒（读取之败），则尽清其选，而发全局之误 `fileReadErrorKey`。

## 变体

| 变体 | 触发 |
|---------|-------|
| `solid` / `outline` / `ghost` / `link` | 按钮——开原生文件选择器 |
| `dnd` | 拖放之区，退可开文件选择器 |
| `gallery` | 图像缩略网格，具全屏预览之门（缩放、下载、依动画背景而闭） |

画廊之式须图像之 `accept`；无之，则 `useAcceptCheck` 录控制台之警与表。所支之图像格式，自幻数探之：JPEG、PNG、GIF、WEBP、BMP、APNG、AVIF。

## 导出

除了 `HxUpload` 与 `HxWithCheckUpload`，包之出口亦出 `configHxUpload`、`HxUploadSettings` 类型，及属性与文件之类型。内部之项与触发器组件（`UploadButton`、`UploadDnd`、`UploadGallery`、`UploadItemGallery`、`UploadItemList`、`UploadItemGalleryPreview`、`UploadError`）不为公开。

## 原生 DOM 事件

文件输入、拖放之区及画廊诸元，转发标准 DOM 事件，然主交互在于回调：`upload`、`download`、`preview`、`thumbnail`。拖放之事内理。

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

## 附校验

校验随变而运。上传一文件，次去之。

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
