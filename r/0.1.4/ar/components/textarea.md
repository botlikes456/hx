# Textarea

## الاستخدام الأساسي

حقل إدخال نصي متعدد الأسطر. يعرض `<textarea>`.

يضيف `HxWithCheckTextarea` التحقق (انظر [WithCheck](/components/with-check)).

```tsx
// Fixed rows
<HxTextarea $model={form} $field="desc" rows={8} placeholder="Enter description" />

// Auto-growing height, capped at 10 rows
<HxTextarea $model={form} $field="notes" autoRows={10} />

// With character counter
<HxTextarea $model={form} $field="bio" charLimit={500} />

// Resizable (dir-x is horizontal, dir-y is vertical)
<HxTextarea $model={form} $field="content" resize="dir-y" />

// Deferred update
<HxTextarea $model={form} $field="summary" emitChangeOnBlur />
```

## الخصائص

| الخاصية | النوع | الافتراضي | الوصف |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | النموذج التفاعلي |
| `$field` | `ModelPath<T> \| HxDataPath` | — | مسار حقل النموذج |
| `selectAll` | `boolean` | `true` | تحديد كل النص عند التركيز |
| `autoRows` | `boolean \| number` | — | النمو التلقائي لملاءمة المحتوى. `true` ينمو بلا حد؛ والعدد يقيّد الارتفاع بذلك العدد من الأسطر ويسري فقط عندما يكون أكبر من `rows` (وإلا فالنمو التلقائي معطّل). ولا يزال `max-height` في CSS ساريًا في وضع `true` |
| `rows` | `number` | `5` | عدد الأسطر المرئية الأولية. لا يُقيَّد لكل نسخة؛ والافتراضي العام يُقيَّد إلى `1` على الأقل |
| `resize` | `'none' \| 'dir-x' \| 'dir-y' \| 'both'` | `'none'` | سلوك تغيير الحجم من قبل المستخدم؛ `dir-x` أفقي و`dir-y` عمودي |
| `placeholder` | `ReactNode` | — | نائب متراكب يُعرض داخل الصندوق، وليس سمة `placeholder` الأصلية. يُعرض أيضًا في حالتي التعطيل والقراءة فقط عندما تكون القيمة فارغة |
| `charLimit` | `number` | — | يعرض عدّاد `<count> / <limit>` إلى جانب مربع النص. للعرض فقط، ولا يُقصّ الإدخال. يُخفى عند التعطيل أو القراءة فقط |
| `$domBox` | HTML attributes | — | سمات إضافية على `<div>` الغلاف |
| `emitChangeOnBlur` | `boolean` | `false` | يُكتب النموذج بصمت عند كل تغيير؛ ويُطلق حدث التغيير عند فقد التركيز أو Enter |
| `emitChangeDelay` | `number` | `150` | عندما تكون `emitChangeOnBlur` بقيمة `false`، التأخير قبل إطلاق حدث التغيير. تُقصّ القيم السالبة إلى 0 |

القيمة الافتراضية لـ `name` هي مسار النموذج عند حذفه.

## أحداث DOM الأصلية

**شائعة الاستخدام**: `onFocus`، `onBlur`، `onKeyDown` (مثلًا Ctrl+Enter للإرسال).

**متاحة لكنها عادة غير ضرورية**: `onChange`، `onInput` — يُعالَج تغيّر القيم عبر الربط التفاعلي `$model`/`$field`.

**متاحة عند الحاجة**: `onBeforeInput`، `onKeyUp`، `onKeyPress`، `onClick`، `onMouseDown`، `onMouseUp`، `onMouseEnter`، `onMouseLeave`، `onCompositionStart`، `onCompositionEnd`، `onCompositionUpdate` (أحداث IME تُعالَج داخليًا)، `onTouchStart`، `onTouchEnd`، `onPointerDown`، `onPointerUp`.

**سمات أصلية مستبعدة**: `disabled` (استخدم `$disabled`)، `value`، `placeholder` (استخدم خاصية `placeholder` للمكوّن)، `readOnly` (استخدم `$readonly`)، `rows` (استخدم خاصية `rows` للمكوّن)، `cols`، `wrap`، `children`، `minLength`، `maxLength`، `required`، `color`.

تُمرَّر جميع سمات `<textarea>` القياسية الأخرى (بما في ذلك `autoFocus`، `spellCheck`).

## التكوين العام

```ts
import { configHxTextarea } from '@hxbl/components';
configHxTextarea({ rows: 5, resize: 'none', selectAll: true });
```

## النمو التلقائي

## مع التحقق

يُشغَّل التحقق عند التغيير. احذف نصًا كافيًا للهبوط دون 10 أحرف.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxTextarea} from '@hxbl/components';

const model = ERO.reactive({notes: ''});

export default () => (
	<div style={{width: 300}}>
		<HxTextarea $model={model} $field="notes" autoRows={10} charLimit={500} placeholder="Type more…"/>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxTextarea} from '@hxbl/components';

const model = ERO.reactive({desc: '', bio: ''});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 10, width: 300}}>
		<HxTextarea $model={model} $field="desc" rows={4} placeholder="Enter description"/>
		<HxTextarea $model={model} $field="bio" charLimit={200} autoRows={6}/>
	</div>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckTextarea} from '@hxbl/components';

const model = ERO.reactive({bio: 'Hello there'});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckTextarea
			$model={model}
			$field="bio"
			rows={3} placeholder="Tell us about yourself"
			$check={{handle: (_event, m) => ((m as {bio?: string}).bio?.length ?? 0) >= 10 ? void 0 : 'Write at least 10 characters'}}
		/>
	</div>
);
```
