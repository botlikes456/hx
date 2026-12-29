# Upload

## 基本的な使い方

複数の表示バリアント、進捗追跡、画像プレビューを備えたファイルアップロード。

RTL 方向では、ギャラリーの全画面プレビューがミラーリングされます: 背景からサムネイルへのトランジションと下部アクションバーの中央揃えは、トリガーサムネイルのインライン開始端に従います。

`HxWithCheckUpload` はバリデーションを追加します（[WithCheck](/components/with-check) を参照）。

## アップロード契約

`upload` はブラウザの `File` オブジェクトを受け取り、ファイルごとに 1 つの `HxUploadingFile` に解決する必要があります。自身では何もアップロードしません; コンポーネントが返された各 `upload` コールバックを呼び出します。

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

| Prop | 型 | デフォルト | 説明 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | リアクティブモデル |
| `$field` | `ModelPath<T> \| HxDataPath` | — | モデルフィールドパス |
| `color` | `HxColor` | `'primary'` | ボタンとハイライトのテーマ色 |
| `variant` | `HxButtonVariant \| 'dnd' \| 'gallery'` | `'solid'` | 表示バリアント（`solid`、`outline`、`ghost`、`link`、`dnd`、`gallery`） |
| `maxFileCount` | `number` | `Infinity` | 最大ファイル数。`1` = 単一ファイルモード; `<= 0` は `Infinity` になります |
| `maxFileSize` | `number` | `Infinity` | 最大ファイルサイズ（バイト）、ファイルごとにチェック; `<= 0` は `Infinity` になります |
| `accept` | `string \| string[]` | — | MIME タイプ（`'image/*'`）または拡張子（`['.pdf', '.docx']`） |
| `capture` | `boolean \| 'environment' \| 'user'` | — | モバイルでのカメラキャプチャモード |
| `read` | `($model, $field, value, context) => HxUploadFile[]` | — | カスタムモデルリーダー |
| `write` | `($model, $field, data, context) => void` | — | カスタムモデルライター |
| `upload` | `(files: File[], $model, context) => Promise<HxUploadingFile[]>` | **必須** | ファイルごとのアップロードハンドラーを構築します。返される promise は reject してはいけません |
| `download` | `(file, $model, context) => Promise<void>` | **必須** | ダウンロード自体を実行します |
| `preview` | `(file, $model, context) => Promise<Uint8Array \| undefined>` | — | フル画像のバイト列（ギャラリーモード） |
| `thumbnail` | `(file, $model, context) => Promise<Uint8Array \| undefined>` | — | サムネイルのバイト列（ギャラリーモード）; `preview` にフォールバック |
| `buttonUploadKey` | `ReactNode` | `'~HxCommon.ButtonUpload'` | ボタンバリアントのトリガーラベル |
| `galleryUploadKey` | `ReactNode` | `'~HxCommon.GalleryUpload'` | ギャラリーモードのトリガーラベル |
| `dndUploadKey` | `ReactNode` | `'~HxCommon.DndUpload'` | DnD モードのトリガーラベル |
| `dndDescKey` | `ReactNode` | — | DnD モードの説明テキスト |

`upload` と `download` は両方とも必須です。

## ファイルタイプ

### HxUploadFile

```ts
interface HxUploadFile {
  name: string;
  size?: number;   // bytes, copy it from the browser File.size
  mimeType?: string;
}
```

`size` は `maxFileSize` チェックが読む値です。`upload` 実装がそれを省略すると、そのファイルは未測定として扱われ、`maxFileSize` に関係なくアップロードされます。

### HxUploadingFile

```ts
interface HxUploadingFile {
  details: HxUploadFile & {bytes?: Uint8Array};  // required
  upload: (callback: (percentage: number) => void) => Promise<HxUploadFile | string>;
  percentageSupport?: boolean;
  abort?: AbortController;
}
```

- `upload` はアップロード後の詳細、または非空の文字列に解決され、カスタムのファイルごとのエラーを表示します。文字列 `'over-max-size'`、`'not-acceptable'`、`'error'` は予約されています: これらは文字通りに表示されるのではなく組み込みの i18n メッセージにマップされます。**rejected** な promise はキャッチされ汎用の `'error'` メッセージとして表示されます; ドメインエラーを報告するために reject しないでください。
- `percentageSupport` は進捗コールバック（と進捗バー）がアクティブになるために `true` である必要があります。そうでなければコールバックは no-op で、バーはレンダリングされません。
- `abort` はユーザーが処理中のファイルを削除したとき、および単一ファイルアップロードが新しい選択で置き換えられたときに abort されます。

### HxUploadedFile

```ts
interface HxUploadedFile {
  details: HxUploadFile;
}
```

#### アップロード後のファイル詳細の置き換え

ファイルごとの `upload` 関数は、それが属する `HxUploadingFile` を所有するため、リクエスト実行中に `file.details` を書き換えられます。アップロードが成功したときに `file.details` が指しているものがモデルに書き込まれます:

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

既存の `details` オブジェクトをその場で変更することもできます; 新しいオブジェクトを代入すると、それを参照しているコードのためにアップロード前の詳細がそのまま保たれます。

## ファイルサイズのバリデーション

`maxFileSize` は選択後、ファイルごとに強制されます:

- 選択されたすべてのファイル（サイズ超過を含む）がリストに入ります。サイズ超過のファイルはフィルターで除外されません。
- サイズ超過のファイルはアップロードを開始しません。進捗バーの代わりに `fileOverMaxSizeKey` メッセージ付きで、再試行と削除ボタンの隣にレンダリングされます; 再試行ボタンは同じチェックを再実行します。
- 同じチェックが初回アップロードと再試行の両方で実行されます。
- 単一ファイルモードでは、新しいファイルが選択されるとすぐに前のファイルがクリアされます（処理中のアップロードは abort されます）。そのためサイズ超過の置き換えを選択すると、モデルは空でリストにエラー項目が 1 つ残ります。
- 選択が `maxFileCount` を超える場合、**選択全体が拒否**され（何も追加されない）、`filesOverMaxCountKey` が返されます; 既存のファイルは残ります。
- `upload` prop の promise 自体が reject した場合（読み取り失敗）、選択全体がクリアされ、グローバルエラー `fileReadErrorKey` が発生します。

## バリアント

| バリアント | トリガー |
|---------|---------|
| `solid` / `outline` / `ghost` / `link` | ボタン — ネイティブのファイルピッカーを開く |
| `dnd` | ファイルピッカーのフォールバック付きドラッグ＆ドロップゾーン |
| `gallery` | 全画面プレビューポータル（ズーム、ダウンロード、アニメーション背景で閉じる）付きの画像サムネイルグリッド |

ギャラリーモードは画像の `accept` が必要です; ない場合、`useAcceptCheck` がコンソール警告/テーブルをログに記録します。サポートされる画像形式はマジックバイトから検出されます: JPEG、PNG、GIF、WEBP、BMP、APNG、AVIF。

## エクスポート

`HxUpload` と `HxWithCheckUpload` に加えて、barrel は `configHxUpload`、`HxUploadSettings` 型、および props/ファイル型をエクスポートします。内部の項目/トリガーコンポーネント（`UploadButton`、`UploadDnd`、`UploadGallery`、`UploadItemGallery`、`UploadItemList`、`UploadItemGalleryPreview`、`UploadError`）はパブリックではありません。

## ネイティブ DOM イベント

ファイル入力、ドロップゾーン、ギャラリー要素は標準 DOM イベントを転送しますが、主要な操作はコールバックを通じて行います: `upload`、`download`、`preview`、`thumbnail`。DnD イベントは内部的に処理されます。

## グローバル設定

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

## ドラッグ＆ドロップ

## バリデーション付き

バリデーションは変更時に実行されます。ファイルをアップロードしてから削除してみてください。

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
