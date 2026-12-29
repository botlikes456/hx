# Upload

## الاستخدام الأساسي

رفع الملفات مع عدة أنماط عرض، وتتبع التقدم، ومعاينة الصور.

في اتجاه RTL، تنعكس معاينة المعرض بملء الشاشة: انتقال الخلفية إلى الصورة المصغّرة وتمركز شريط الإجراءات السفلي يتبعان الحافة الأولى المضمّنة للصورة المصغّرة للمشغّل.

يضيف `HxWithCheckUpload` التحقق (انظر [WithCheck](/components/with-check)).

## عقد الرفع

تتلقى `upload` كائنات `File` الخاصة بالمتصفح ويجب أن تُحلَّ إلى `HxUploadingFile` واحد لكل ملف. لا ترفع شيئًا بنفسها؛ يستدعي المكوّن كل دالة رد نداء `upload` مُعادة.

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

## الخصائص

| الخاصية | النوع | الافتراضي | الوصف |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | النموذج التفاعلي |
| `$field` | `ModelPath<T> \| HxDataPath` | — | مسار حقل النموذج |
| `color` | `HxColor` | `'primary'` | لون السمة للأزرار والتمييزات |
| `variant` | `HxButtonVariant \| 'dnd' \| 'gallery'` | `'solid'` | نمط العرض (`solid`، `outline`، `ghost`، `link`، `dnd`، `gallery`) |
| `maxFileCount` | `number` | `Infinity` | الحد الأقصى للملفات. `1` = وضع الملف الواحد؛ `<= 0` يصبح `Infinity` |
| `maxFileSize` | `number` | `Infinity` | الحد الأقصى لحجم الملف بالبايت، يُفحص لكل ملف؛ `<= 0` يصبح `Infinity` |
| `accept` | `string \| string[]` | — | أنواع MIME (`'image/*'`) أو الامتدادات (`['.pdf', '.docx']`) |
| `capture` | `boolean \| 'environment' \| 'user'` | — | وضع التقاط الكاميرا على الجوال |
| `read` | `($model, $field, value, context) => HxUploadFile[]` | — | قارئ نموذج مخصّص |
| `write` | `($model, $field, data, context) => void` | — | كاتب نموذج مخصّص |
| `upload` | `(files: File[], $model, context) => Promise<HxUploadingFile[]>` | **مطلوب** | يبني معالجات الرفع لكل ملف. يجب ألا يرفض الـ Promise المُعاد |
| `download` | `(file, $model, context) => Promise<void>` | **مطلوب** | يُجري التنزيل بنفسه |
| `preview` | `(file, $model, context) => Promise<Uint8Array \| undefined>` | — | بايتات الصورة الكاملة (وضع المعرض) |
| `thumbnail` | `(file, $model, context) => Promise<Uint8Array \| undefined>` | — | بايتات الصورة المصغّرة (وضع المعرض)؛ يتراجع إلى `preview` |
| `buttonUploadKey` | `ReactNode` | `'~HxCommon.ButtonUpload'` | تسمية المشغّل لأنماط الأزرار |
| `galleryUploadKey` | `ReactNode` | `'~HxCommon.GalleryUpload'` | تسمية المشغّل لوضع المعرض |
| `dndUploadKey` | `ReactNode` | `'~HxCommon.DndUpload'` | تسمية المشغّل لوضع DnD |
| `dndDescKey` | `ReactNode` | — | نص الوصف لوضع DnD |

كل من `upload` و`download` مطلوبان.

## أنواع الملفات

### HxUploadFile

```ts
interface HxUploadFile {
  name: string;
  size?: number;   // bytes, copy it from the browser File.size
  mimeType?: string;
}
```

`size` هو ما يقرؤه فحص `maxFileSize`. إذا حذف تنفيذ `upload` هذا الحقل، يُعامَل ذلك الملف على أنه غير مقيس ويُرفع بغض النظر عن `maxFileSize`.

### HxUploadingFile

```ts
interface HxUploadingFile {
  details: HxUploadFile & {bytes?: Uint8Array};  // required
  upload: (callback: (percentage: number) => void) => Promise<HxUploadFile | string>;
  percentageSupport?: boolean;
  abort?: AbortController;
}
```

- تُحلّ `upload` إلى تفاصيل الملف المرفوع، أو إلى سلسلة غير فارغة لإظهار خطأ مخصّص لكل ملف. السلاسل `'over-max-size'` و`'not-acceptable'` و`'error'` محجوزة: فهي تُعيَّن إلى رسائل التدويل المدمجة بدلًا من عرضها حرفيًا. تُلتقط الـ Promise **المرفوضة** وتُعرض كرسالة `'error'` العامة؛ لا ترفضها للإبلاغ عن خطأ مجال.
- يجب أن تكون `percentageSupport` بقيمة `true` ليصبح استدعاء التقدم (وشريط التقدم) نشطًا. وإلا فسيكون استدعاء رد النداء بلا أثر ولن يُعرض أي شريط.
- يُلغى `abort` عندما يحذف المستخدم ملفًا قيد الرفع، وعندما يُستبدل رفع ملف واحد بتحديد جديد.

### HxUploadedFile

```ts
interface HxUploadedFile {
  details: HxUploadFile;
}
```

#### استبدال تفاصيل الملف بعد الرفع

تملك دالة `upload` الخاصة بكل ملف كائن `HxUploadingFile` الذي تنتمي إليه، لذا يمكنها إعادة كتابة `file.details` أثناء تنفيذ الطلب. أي شيء تشير إليه `file.details` عند نجاح الرفع هو ما يُكتب في النموذج:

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

يعمل تعديل كائن `details` الموجود في مكانه أيضًا؛ أما إسناد كائن جديد فيُبقي تفاصيل ما قبل الرفع سليمة للكود الذي يحمل مرجعًا إليها.

## التحقق من حجم الملف

يُفرَض `maxFileSize` لكل ملف، بعد التحديد:

- كل ملف مُحدَّد يدخل القائمة، بما في ذلك الملفات المتجاوزة للحجم. لا تُستبعد الملفات المتجاوزة للحجم.
- لا يبدأ ملف متجاوز للحجم الرفع أبدًا. يُعرض برسالة `fileOverMaxSizeKey` بدلًا من شريط التقدم، إلى جانب زرَّي إعادة المحاولة والحذف؛ ويعيد زر إعادة المحاولة تشغيل الفحص نفسه.
- يُشغَّل الفحص نفسه للرفع الأولي ولإعادة المحاولة.
- في وضع الملف الواحد يُمسح الملف السابق بمجرد تحديد ملف جديد (ويُلغى الرفع الجاري)، لذا فإن تحديد بديل متجاوز للحجم يترك نموذجًا فارغًا مع عنصر واحد في حالة خطأ في القائمة.
- إذا تجاوز التحديد `maxFileCount`، يُرفض **التحديد كله** (لا يُضاف شيء) مع `filesOverMaxCountKey`؛ وتبقى الملفات الحالية.
- إذا رُفض Promise الخاص بخاصية `upload` نفسه (فشل قراءة)، يُمحى التحديد كله وتُثار الخطأ العامة `fileReadErrorKey`.

## الأنماط

| النمط | المشغّل |
|---------|---------|
| `solid` / `outline` / `ghost` / `link` | زر — يفتح منتقي الملفات الأصلي |
| `dnd` | منطقة السحب والإفلات مع بديل منتقي الملفات |
| `gallery` | شبكة صور مصغّرة مع بوابة معاينة بملء الشاشة (تكبير، تنزيل، إغلاق بخلفية متحركة) |

يتطلب وضع المعرض قيمة `accept` للصور؛ بدونها تسجّل `useAcceptCheck` تحذيرًا/جدولًا في لوحة الطرفية. تُكتشف صيغ الصور المدعومة من بايتات السحر: JPEG وPNG وGIF وWEBP وBMP وAPNG وAVIF.

## الصادرات

إضافةً إلى `HxUpload` و`HxWithCheckUpload`، تُصدِّر الحزمة الرئيسية `configHxUpload` ونوع `HxUploadSettings` وأنواع الخصائص/الملفات. أما المكوّنات الداخلية للعناصر/المشغّلات (`UploadButton`، `UploadDnd`، `UploadGallery`، `UploadItemGallery`، `UploadItemList`، `UploadItemGalleryPreview`، `UploadError`) فليست عامة.

## أحداث DOM الأصلية

تمرّر عناصر حقل الملف ومنطقة الإفلات والمعرض أحداث DOM القياسية، لكن التفاعل الأساسي يجري عبر دوال رد النداء: `upload`، `download`، `preview`، `thumbnail`. تُعالَج أحداث DnD داخليًا.

## التكوين العام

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

## السحب والإفلات

## مع التحقق

يُشغَّل التحقق عند التغيير. ارفع ملفًا، ثم أزله.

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
