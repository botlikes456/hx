# Upload

## 기본 사용법

여러 표시 변형, 진행 상황 추적, 이미지 미리보기가 있는 파일 업로드입니다.

RTL 방향에서는 갤러리 전체 화면 미리보기가 미러링됩니다. 배경에서 썸네일로의 전환과 하단 액션 바 중앙 정렬이 트리거 썸네일의 인라인 시작 가장자리를 따릅니다.

`HxWithCheckUpload`는 검증을 추가합니다([WithCheck](/components/with-check) 참고).

## 업로드 계약

`upload`는 브라우저 `File` 객체를 받고 파일당 하나의 `HxUploadingFile`로 resolve해야 합니다. 자체적으로 아무것도 업로드하지 않으며, 컴포넌트가 반환된 각 `upload` 콜백을 호출합니다.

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

| Prop | Type | 기본값 | 설명 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | 반응형 모델 |
| `$field` | `ModelPath<T> \| HxDataPath` | — | 모델 필드 경로 |
| `color` | `HxColor` | `'primary'` | 버튼과 하이라이트의 테마 색상 |
| `variant` | `HxButtonVariant \| 'dnd' \| 'gallery'` | `'solid'` | 표시 변형 (`solid`, `outline`, `ghost`, `link`, `dnd`, `gallery`) |
| `maxFileCount` | `number` | `Infinity` | 최대 파일 수. `1` = 단일 파일 모드; `<= 0`은 `Infinity`가 됨 |
| `maxFileSize` | `number` | `Infinity` | 최대 파일 크기(바이트), 파일별로 검사됨; `<= 0`은 `Infinity`가 됨 |
| `accept` | `string \| string[]` | — | MIME 유형(`'image/*'`) 또는 확장자(`['.pdf', '.docx']`) |
| `capture` | `boolean \| 'environment' \| 'user'` | — | 모바일에서 카메라 캡처 모드 |
| `read` | `($model, $field, value, context) => HxUploadFile[]` | — | 사용자 지정 모델 리더 |
| `write` | `($model, $field, data, context) => void` | — | 사용자 지정 모델 라이터 |
| `upload` | `(files: File[], $model, context) => Promise<HxUploadingFile[]>` | **필수** | 파일별 업로드 핸들러 빌드. 반환된 promise는 거부되어서는 안 됨 |
| `download` | `(file, $model, context) => Promise<void>` | **필수** | 다운로드 자체를 수행 |
| `preview` | `(file, $model, context) => Promise<Uint8Array \| undefined>` | — | 전체 이미지 바이트(갤러리 모드) |
| `thumbnail` | `(file, $model, context) => Promise<Uint8Array \| undefined>` | — | 썸네일 바이트(갤러리 모드); `preview`로 폴백 |
| `buttonUploadKey` | `ReactNode` | `'~HxCommon.ButtonUpload'` | 버튼 변형의 트리거 레이블 |
| `galleryUploadKey` | `ReactNode` | `'~HxCommon.GalleryUpload'` | 갤러리 모드의 트리거 레이블 |
| `dndUploadKey` | `ReactNode` | `'~HxCommon.DndUpload'` | DnD 모드의 트리거 레이블 |
| `dndDescKey` | `ReactNode` | — | DnD 모드의 설명 텍스트 |

`upload`와 `download`는 모두 필수입니다.

## 파일 유형

### HxUploadFile

```ts
interface HxUploadFile {
  name: string;
  size?: number;   // bytes, copy it from the browser File.size
  mimeType?: string;
}
```

`size`는 `maxFileSize` 검사가 읽는 값입니다. `upload` 구현이 이를 생략하면 해당 파일은 측정되지 않은 것으로 취급되어 `maxFileSize`와 관계없이 업로드됩니다.

### HxUploadingFile

```ts
interface HxUploadingFile {
  details: HxUploadFile & {bytes?: Uint8Array};  // required
  upload: (callback: (percentage: number) => void) => Promise<HxUploadFile | string>;
  percentageSupport?: boolean;
  abort?: AbortController;
}
```

- `upload`는 업로드된 세부 정보로 resolve하거나 비어 있지 않은 문자열로 resolve하여 파일별 사용자 지정 오류를 표시합니다. 문자열 `'over-max-size'`, `'not-acceptable'`, `'error'`는 예약되어 있으며 리터럴로 표시되지 않고 내장 i18n 메시지에 매핑됩니다. **거부된** promise는 잡혀 일반 `'error'` 메시지로 표시됩니다. 도메인 오류를 보고하려고 거부하지 마세요.
- `percentageSupport`는 진행 콜백(및 진행 바)이 활성화되려면 `true`여야 합니다. 그렇지 않으면 콜백은 no-op이고 바가 렌더링되지 않습니다.
- `abort`는 사용자가 진행 중인 파일을 삭제할 때와 단일 파일 업로드가 새 선택으로 교체될 때 중단됩니다.

### HxUploadedFile

```ts
interface HxUploadedFile {
  details: HxUploadFile;
}
```

#### 업로드 후 파일 세부 정보 교체

파일별 `upload` 함수는 자신이 속한 `HxUploadingFile`을 소유하므로 요청이 실행되는 동안 `file.details`를 재작성할 수 있습니다. 업로드가 성공한 시점에 `file.details`가 가리키는 것이 모델에 기록됩니다:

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

기존 `details` 객체를 제자리에서 변경해도 작동합니다. 새 객체를 할당하면 이를 참조하는 코드를 위해 업로드 전 세부 정보가 유지됩니다.

## 파일 크기 검증

`maxFileSize`는 선택 후 파일별로 강제됩니다:

- 선택된 모든 파일이 목록에 들어가며 크기 초과 파일도 포함됩니다. 크기 초과 파일은 필터링되지 않습니다.
- 크기 초과 파일은 업로드를 시작하지 않습니다. 진행 바 대신 `fileOverMaxSizeKey` 메시지와 함께 재시도 및 삭제 버튼 옆에 렌더링됩니다. 재시도 버튼은 같은 검사를 다시 실행합니다.
- 초기 업로드와 재시도에 같은 검사가 실행됩니다.
- 단일 파일 모드에서는 새 파일이 선택되는 즉시 이전 파일이 지워집니다(진행 중인 업로드는 중단됨). 따라서 크기 초과 대체 파일을 선택하면 모델은 비어 있고 목록에 오류 항목 하나가 남습니다.
- 선택이 `maxFileCount`를 초과하면 `filesOverMaxCountKey`와 함께 **전체 선택이 거부**됩니다(아무것도 추가되지 않음). 기존 파일은 유지됩니다.
- `upload` prop의 promise 자체가 거부되면(읽기 실패) 전체 선택이 지워지고 전역 오류 `fileReadErrorKey`가 발생합니다.

## 변형

| 변형 | 트리거 |
|---------|---------|
| `solid` / `outline` / `ghost` / `link` | 버튼 — 네이티브 파일 선택기 열기 |
| `dnd` | 파일 선택기 폴백이 있는 드래그 앤 드롭 영역 |
| `gallery` | 전체 화면 미리보기 포털이 있는 이미지 썸네일 그리드(확대, 다운로드, 애니메이션 배경으로 닫기) |

갤러리 모드에는 이미지 `accept`가 필요합니다. 없으면 `useAcceptCheck`가 콘솔 경고/테이블을 로그합니다. 지원되는 이미지 형식은 매직 바이트에서 감지됩니다: JPEG, PNG, GIF, WEBP, BMP, APNG, AVIF.

## 내보내기

`HxUpload`와 `HxWithCheckUpload` 외에 진입점(barrel)은 `configHxUpload`, `HxUploadSettings` 타입, props/파일 타입을 내보냅니다. 내부 항목/트리거 컴포넌트(`UploadButton`, `UploadDnd`, `UploadGallery`, `UploadItemGallery`, `UploadItemList`, `UploadItemGalleryPreview`, `UploadError`)는 공개되지 않습니다.

## 네이티브 DOM 이벤트

파일 입력, 드롭 영역, 갤러리 요소는 표준 DOM 이벤트를 전달하지만 주요 상호작용은 콜백 `upload`, `download`, `preview`, `thumbnail`을 통합니다. DnD 이벤트는 내부적으로 처리됩니다.

## 전역 설정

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

## 드래그 앤 드롭

## 검증 포함

검증은 변경 시 실행됩니다. 파일을 업로드한 다음 제거하세요.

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
