# Upload

## Базовое использование

Загрузка файлов с несколькими вариантами отображения, отслеживанием прогресса и предпросмотром изображений.

В направлении RTL полноэкранный предпросмотр галереи зеркалируется: переход от подложки к миниатюре и выравнивание нижней панели действий следуют за inline-start краем миниатюры-триггера.

`HxWithCheckUpload` добавляет валидацию (см. [WithCheck](/components/with-check)).

## Контракт загрузки

`upload` получает браузерные объекты `File` и должен разрешаться в один `HxUploadingFile` на файл. Он сам ничего не загружает; компонент вызывает каждый возвращённый колбэк `upload`.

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

## Пропсы

| Проп | Тип | По умолчанию | Описание |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Реактивная модель |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Путь поля модели |
| `color` | `HxColor` | `'primary'` | Цвет темы для кнопок и выделений |
| `variant` | `HxButtonVariant \| 'dnd' \| 'gallery'` | `'solid'` | Вариант отображения (`solid`, `outline`, `ghost`, `link`, `dnd`, `gallery`) |
| `maxFileCount` | `number` | `Infinity` | Максимум файлов. `1` = режим одного файла; `<= 0` становится `Infinity` |
| `maxFileSize` | `number` | `Infinity` | Максимальный размер файла в байтах, проверяется по каждому файлу; `<= 0` становится `Infinity` |
| `accept` | `string \| string[]` | — | MIME-типы (`'image/*'`) или расширения (`['.pdf', '.docx']`) |
| `capture` | `boolean \| 'environment' \| 'user'` | — | Режим захвата камерой на мобильных устройствах |
| `read` | `($model, $field, value, context) => HxUploadFile[]` | — | Пользовательское чтение модели |
| `write` | `($model, $field, data, context) => void` | — | Пользовательская запись модели |
| `upload` | `(files: File[], $model, context) => Promise<HxUploadingFile[]>` | **обязателен** | Создаёт обработчики загрузки для каждого файла. Возвращаемый промис не должен отклоняться |
| `download` | `(file, $model, context) => Promise<void>` | **обязателен** | Выполняет само скачивание |
| `preview` | `(file, $model, context) => Promise<Uint8Array \| undefined>` | — | Байты полноразмерного изображения (режим галереи) |
| `thumbnail` | `(file, $model, context) => Promise<Uint8Array \| undefined>` | — | Байты миниатюры (режим галереи); по умолчанию используется `preview` |
| `buttonUploadKey` | `ReactNode` | `'~HxCommon.ButtonUpload'` | Подпись триггера для кнопочных вариантов |
| `galleryUploadKey` | `ReactNode` | `'~HxCommon.GalleryUpload'` | Подпись триггера для режима галереи |
| `dndUploadKey` | `ReactNode` | `'~HxCommon.DndUpload'` | Подпись триггера для режима DnD |
| `dndDescKey` | `ReactNode` | — | Текст описания для режима DnD |

`upload` и `download` оба обязательны.

## Типы файлов

### HxUploadFile

```ts
interface HxUploadFile {
  name: string;
  size?: number;   // bytes, copy it from the browser File.size
  mimeType?: string;
}
```

`size` — именно это поле читает проверка `maxFileSize`. Если реализация `upload` его не указывает, файл считается неизмеренным и загружается без учёта `maxFileSize`.

### HxUploadingFile

```ts
interface HxUploadingFile {
  details: HxUploadFile & {bytes?: Uint8Array};  // required
  upload: (callback: (percentage: number) => void) => Promise<HxUploadFile | string>;
  percentageSupport?: boolean;
  abort?: AbortController;
}
```

- `upload` разрешается деталями загруженного файла или непустой строкой для показа пользовательской ошибки по файлу. Строки `'over-max-size'`, `'not-acceptable'` и `'error'` зарезервированы: они сопоставляются со встроенными сообщениями i18n вместо буквального отображения. **Отклонённый** промис перехватывается и показывается как общее сообщение `'error'`; не отклоняйте его, чтобы сообщить о прикладной ошибке.
- `percentageSupport` должен быть `true`, чтобы колбэк прогресса (и индикатор прогресса) работал. Иначе колбэк ничего не делает и индикатор не отрисовывается.
- `abort` прерывается, когда пользователь удаляет файл в процессе загрузки, а также когда загрузка одного файла заменяется новым выбором.

### HxUploadedFile

```ts
interface HxUploadedFile {
  details: HxUploadFile;
}
```

#### Замена деталей файла после загрузки

Функция `upload` для каждого файла владеет своим `HxUploadingFile`, поэтому она может перезаписать `file.details` во время запроса. В модель записывается то, на что указывает `file.details` в момент успешной загрузки:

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

Изменение существующего объекта `details` на месте тоже работает; присваивание нового объекта сохраняет детали до загрузки нетронутыми для кода, держащего ссылку на них.

## Валидация размера файла

`maxFileSize` применяется к каждому файлу после выбора:

- Каждый выбранный файл попадает в список, включая слишком большие. Слишком большие файлы не отфильтровываются.
- Слишком большой файл никогда не начинает загружаться. Он отрисовывается с сообщением `fileOverMaxSizeKey` вместо индикатора прогресса, рядом с кнопками повтора и удаления; кнопка повтора повторяет ту же проверку.
- Та же проверка выполняется при начальной загрузке и при повторе.
- В режиме одного файла предыдущий файл очищается, как только выбирается новый (загрузка в процессе прерывается), поэтому выбор слишком большого файла замены оставляет пустую модель с одним элементом с ошибкой в списке.
- Если выбор превышает `maxFileCount`, **весь выбор отклоняется** (ничего не добавляется) с `filesOverMaxCountKey`; существующие файлы остаются.
- Если сам промис пропа `upload` отклоняется (ошибка чтения), весь выбор очищается и поднимается глобальная ошибка `fileReadErrorKey`.

## Варианты

| Вариант | Триггер |
|---------|---------|
| `solid` / `outline` / `ghost` / `link` | Кнопка — открывает нативный выбор файлов |
| `dnd` | Зона перетаскивания с запасным выбором файлов |
| `gallery` | Сетка миниатюр изображений с полноэкранным порталом предпросмотра (масштабирование, скачивание, закрытие с анимированной подложкой) |

Режиму галереи нужен `accept` изображений; без него `useAcceptCheck` выводит предупреждение/таблицу в консоль. Поддерживаемые форматы изображений определяются по сигнатуре (магическим байтам): JPEG, PNG, GIF, WEBP, BMP, APNG, AVIF.

## Экспорты

Помимо `HxUpload` и `HxWithCheckUpload`, основной модуль экспортирует `configHxUpload`, тип `HxUploadSettings` и типы пропсов/файлов. Внутренние компоненты элементов/триггеров (`UploadButton`, `UploadDnd`, `UploadGallery`, `UploadItemGallery`, `UploadItemList`, `UploadItemGalleryPreview`, `UploadError`) не являются публичными.

## Нативные DOM-события

Элементы поля файла, зоны перетаскивания и галереи передают стандартные DOM-события, но основное взаимодействие идёт через колбэки: `upload`, `download`, `preview`, `thumbnail`. События DnD обрабатываются внутри.

## Глобальная конфигурация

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

## Перетаскивание

## С валидацией

Валидация запускается при изменении. Загрузите файл, затем удалите его.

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
