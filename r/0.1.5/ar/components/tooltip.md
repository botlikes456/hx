# Tooltip

## الاستخدام الأساسي

ملحق — وليس مكوّناً مستقلاً — يمكن لأي مكوّن يقبل الخصائص الشائعة إرفاقه عبر الخاصية المشتركة `tooltip`. يدعم 12 موضعاً، والانعكاس الواعي بإطار العرض، والانعكاس في RTL. يُعرض في portal عبر `HxTooltipProvider`، الذي يتضمنه `HxRoot` بالفعل.

## الاستخدام

يمكن لأي مكوّن يقبل الخصائص الشائعة إرفاق الخاصية `tooltip`؛ ويصل `usePropsToDomExpose` `onMouseEnter` / `onMouseLeave` تلقائياً. لا يوجد ربط للتلميحة قائم على التركيز.

```tsx
// Plain string content, default position 'top'
<HxButton text="Hover" tooltip="A short hint" />

// Any ReactNode as the content
<HxButton text="Hover" tooltip={<em>A short hint</em>} />

// Explicit options as an object
<HxButton text="Hover" tooltip={{ content: 'Below the button', position: 'bottom' }} />
```

تقبل `tooltip` نصاً أو أي `ReactNode` أو كائن خيارات. حقول الكائن: `content` (مطلوب)، `position`، `zIndex`، `showDelay`، `hideDelay`. التأخيرات تجاوزات لكل نسخة؛ و`showDelay` تُثبَّت على الأقل عند 100 ms. تخفي التلميحة المعروضة نفسها تلقائياً بعد `hideDelay` (الافتراضي 5 s)، وعند أي تمرير أو تغيير حجم لعنصر جد.

## المواضع

`HxTooltipPosition` — 12 موضعاً:

| العائلة | المواضع |
|--------|-----------|
| أعلى | `top` `top-left` `top-right` |
| أسفل | `bottom` `bottom-left` `bottom-right` |
| يسار | `left` `left-top` `left-bottom` |
| يمين | `right` `right-top` `right-bottom` |

إذا لم يكن للموضع المطلوب مساحة متاحة، تنعكس التلميحة مرة واحدة إلى موضعها المقابل (`top`↔`bottom`، `left`↔`right`)؛ وعندما لا يتسع أي منهما تبقى في الموضع المطلوب. تفحص متغيرات أعلى/أسفل المساحة العمودية فقط، ومتغيرات يسار/يمين المساحة الأفقية فقط.

## واجهة السياق (Context API)

يمكن للمكوّنات التي تحتاج تحكماً كاملاً استخدام سياق التلميحة (المقدَّم من `HxTooltipProvider` أو المتداخل داخل `HxRoot`).

```tsx
const TooltipDemo = () => {
	const tooltip = useHxTooltip();
	const handleRef = useRef<HxTooltipInstanceHandle | undefined>(void 0);

	const show = (ev: MouseEvent<HTMLElement>) => {
		tooltip.show(
			{targetEl: ev.currentTarget, props: {content: 'Hello', position: 'top'}},
			handle => { handleRef.current = handle; }
		);
	};
	const hide = () => {
		if (handleRef.current != null) {
			tooltip.hide(handleRef.current);
			handleRef.current = (void 0);
		}
	};

	return <div onMouseEnter={show} onMouseLeave={hide}>Hover me</div>;
};
```

يكشف السياق أيضاً دوال `emit(type, ...args)` / `on(type, listener)` / `off(type, listener)` العامة، إضافةً إلى `onShow` / `offShow` و`onHide` / `offHide` لملاحظة دورة حياة التلميحة.

## التكوين

تضبط `configHxTooltip` القيم الافتراضية العامة:

| الإعداد | الافتراضي | ملاحظات |
|---------|---------|-------|
| `zIndex` | `1500` | بحد أدنى 15 |
| `showDelay` | `300` | ms، بحد أدنى 100 |
| `hideDelay` | `5000` | ms، بحد أدنى 1000 |
| `paddingX` / `paddingY` | `'sm'` / `'xs'` | رموز الحشوة في نظام التصميم |
| `arrowSize` | `8` | px، بحد أدنى 0 |
| `minTriggerSize` | `40` | px، بحد أدنى 0؛ يوجّه الأسهم المحاذية للكتف |
| `animationGapSize` | `16` | px، بحد أدنى 0؛ الفراغ في حركة ready/located |
| `gapToEdge` | `0` | px، بحد أدنى 0؛ الحد الأدنى للمسافة إلى حافة إطار العرض |

## الموضع

#### Demo: advanced

```tsx
import {HxButton, HxFlex} from '@hxbl/components';

export default () => (
	<HxFlex direction="dir-x" gapX="sm">
		<HxButton text="Top" tooltip={{content: 'Top side', position: 'top'}}/>
		<HxButton text="Right" tooltip={{content: 'Right side', position: 'right'}}/>
		<HxButton text="Bottom" tooltip={{content: 'Bottom side', position: 'bottom'}}/>
		<HxButton text="Left" tooltip={{content: 'Left side', position: 'left'}}/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxButton, HxFlex} from '@hxbl/components';

export default () => (
	<HxFlex direction="dir-x" gapX="sm">
		<HxButton text="Top" tooltip="A short hint"/>
		<HxButton text="Bottom" tooltip={{content: 'Below the button', position: 'bottom'}}/>
	</HxFlex>
);
```
