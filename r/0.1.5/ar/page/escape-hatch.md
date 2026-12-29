# مخارج الطوارئ

معظم مكوّنات HX لها عقدة صفحة مخصصة. يغطي مخرجا طوارئ الباقي: `hxc` لمكوّنات HX التي تتبع اصطلاحات خصائص HX، و`rc` لمكوّنات React القياسية أو الوسوم الأصلية.

## `hxc`

المُنشئ: `hxc(component, options?, children?)`.

يعرض مكوّن HX React مع الخصائص المشتركة للصفحة. `component` مطلوب (نوع مكوّن أو اسم وسم). تُقسّم الخيارات تلقائيًا:

- حقول HX المشتركة المخزنة على العقدة: `$model`، `$field`، `$visible`، `$change`، `$disabled`، `$readonly`، `minWidth`/`width`/`maxWidth`/`minHeight`/`height`/`maxHeight`، `paddingX`/`paddingY`/`paddingT`/`paddingB`، `marginX`/`marginY`/`marginT`/`marginR`/`marginB`/`marginL`، `border`، `borderRadius`، `flexGrow`/`flexAlignSelf`، `gridRow`/`gridRowSpan`/`gridColumn`/`gridColumnSpan`/`gridJustifySelf`/`gridAlignSelf`، `$attrs`، `$style`، `$events` و`$tooltip`.
- كل خيار آخر يبقى في `props` ويُمرر إلى المكوّن دون تغيير.

يتلقى المكوّن خصائص بنمط HX: `$model`/`$field`، والحالة التفاعلية، ورموز تخطيط HX المشتركة، ومجموعات DOM، والتلميح المُعرض. تُعرض `$children` كمحتوى صفحة وتُمرر كأبناء React. عند حذف `$model`، يمكن لحاويات تخطيط HX الأصلية توفيره عبر انتشار النموذج العادي. `hxc` نفسه ليس حدود انتشار، لكنه لا يضيف انتشارًا من تلقاء نفسه أيضًا.

```ts
import {HxInput} from '@hxbl/components';
import {hxc, page} from '@hxbl/page';

const tree = page.flex.vertical({$model: form}, [
	hxc(HxInput, {$field: 'name', placeholder: 'Name', paddingX: 'sm'})
]);
```

استخدم `hxc` فقط لمكوّنات HX التي ليس لها مُنشئ دلالي. يتحقق `hxc` من الحقول المشتركة ووجود المكوّن وشكل `props` ومجموعات DOM. المُنشئ الدلالي مثل `input(...)` مفضّل دائمًا: فهو يوثّق العقدة، ويختار الغلاف الصحيح، ويعرض الخصائص الخاصة بالمكوّن في المستوى الأعلى.

## `rc`

المُنشئ: `rc(component, props?, children?)`.

مخرج الطوارئ المتقدم لمكوّن React قياسي أو وسم أصلي دون معالجة خصائص HX. تُمرر `props` كما هي؛ وتُعرض الأبناء كمحتوى صفحة وتُمرر كأبناء موضعية. `component` مطلوب (نوع مكوّن، أو مكوّن `forwardRef`/`memo`، أو اسم وسم).

```ts
import {button, rc, page} from '@hxbl/page';

const tree = page.flex.vertical([
	rc('span', {className: 'muted', 'data-testid': 'muted-text'}, ['Rendered by React']),
	button(rc('strong', null, ['Bold label']))
]);
```

`rc` لا يحل خصائص HX أو `$model`/`$field` أو `$attrs` أو `$style` أو `$events` أو `$tooltip`؛ بل يمرر `props` والأبناء المعروضين فقط. استخدم `hxc` لمكوّنات HX، وفضّل مُنشئًا دلاليًا لمكوّنات HX التي تملك واحدًا.

#### Demo: escape

```tsx
import {ERO} from '@hxbl/data';
import {HxInput} from '@hxbl/components';
import {flex, hxc, label, page, rc, renderPage} from '@hxbl/page';

const model = ERO.reactive({name: 'Ada Lovelace'});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		hxc(HxInput, {
			$field: 'name',
			placeholder: 'Name',
			paddingX: 'sm',
			$attrs: {'data-testid': 'escape-hx-input'}
		}),
		flex.horizontal({gapX: 'xs', alignItems: 'center'}, [
			label('Rendered by rc:'),
			rc('strong', {'data-testid': 'escape-rc-text'}, ['rich React content'])
		])
	])
);
```
