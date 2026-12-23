# Button

## Basisgebruik

Rendert `<button type="button">`. De primaire actietrigger in formulieren en dialogen.

```tsx
// Basic click handler
<HxButton text="Submit" onClick={() => submit()} />

// Variants
<HxButton text="Delete" color="danger" variant="outline" onClick={remove} />
<HxButton text="Cancel" variant="ghost" onClick={close} />
<HxButton text="Learn More" variant="link" />

// i18n: static text only resolves with the ~ prefix
<HxButton text="~Common.Save" />

// Model value translated (valueUseI18N only applies when the text comes from $field)
<HxButton $model={form} $field="label" valueUseI18N />

// Reactive disabled
<HxButton text="Save"
          $disabled={{on: 'dirty', handle: (_ev, m) => !m.dirty, default: (m) => !m.dirty}} />

// Model-bound text
<HxButton $model={form} $field="submitLabel" onClick={submit} />
```

## Props

| Prop | Type | Standaard | Beschrijving |
|------|------|---------|-------------|
| `text` | `ReactNode` | — | Knoplabelinhoud |
| `color` | `HxColor` | `'primary'` | Kleurenschema |
| `variant` | `'solid' \| 'outline' \| 'ghost' \| 'link'` | `'solid'` | Visuele stijl |
| `uppercase` | `boolean` | `true` | CSS `text-transform: uppercase`. Wanneer de tekst uit `$field` komt, wordt dit geforceerd uitgeschakeld tenzij `valueUseI18N` is ingesteld |
| `valueUseI18N` | `boolean` | `false` | i18n-vertaling toepassen op de modelfeldwaarde wanneer `$field` is ingesteld. Heeft geen effect wanneer `text` wordt gebruikt |
| `$model` | `HxObject<T>` | — | Reactief model voor binding van waarde/uitgeschakeld |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Wanneer ingesteld, wordt de knoptekst uit dit modelfeld gelezen en wordt `text` genegeerd; `uppercase` wordt geforceerd uitgeschakeld tenzij `valueUseI18N` is ingesteld |
| `$visible` | `VisiblePropValue<T>` | `true` | Dezelfde drie vormen als `$disabled` |
| `$disabled` | `DisabledPropValue<T>` | — | Booleaanse waarde, functie die wordt geëvalueerd bij mount / opnieuw renderen van de parent, of `{on, handle}`-monitor voor modelgestuurde status |
| `$change` | `ChangePropValue<T>` | — | Listener(s) die met `(event, model, context)` worden aangeroepen wanneer een bewaakt pad verandert |

## Native DOM-events

`onClick` is het primaire event voor Button. Alle andere standaard `<button>`-events worden doorgegeven maar zijn zelden nodig:

`onClick` wordt beschermd door het herhaalde-eventmechanisme (AEMT): terwijl een handler nog bezig is, wordt een tweede `click` op dezelfde knop genegeerd. Een synchrone handler geeft de bewaking vrij wanneer deze terugkeert; een handler die een promise teruggeeft, houdt deze vast tot die promise is afgerond. Zie [Utilities](/components/utilities#repeated-event-guard) voor de bewakingsregels.

**Vaak gebruikt**: `onClick`.

**Beschikbaar maar meestal overbodig** (component handelt deze intern af): waarde/uitgeschakeld via `$model`/`$disabled`.

**Beschikbaar indien nodig**: `onFocus`, `onBlur`, `onKeyDown`, `onKeyUp`, `onMouseEnter`, `onMouseLeave`, `onMouseDown`, `onMouseUp`, `onMouseMove`, `onMouseOver`, `onMouseOut`, `onTouchStart`, `onTouchEnd`, `onTouchMove`, `onPointerDown`, `onPointerUp`, `onPointerEnter`, `onPointerLeave`.

**Uitgesloten native attributen**: `disabled` (gebruik `$disabled`), `type` (hardgecodeerd op `"button"`), `value`, `color`, `children`, `defaultValue`, `defaultChecked`, `radioGroup`, `prefix`.

Alle andere standaard `<button>`-attributen (inclusief `autoFocus`, `form`, `name`) worden doorgegeven.

## Globale configuratie

```ts
import { configHxButton } from '@hxbl/components';
configHxButton({ color: 'primary', variant: 'solid', uppercase: true });
```

## Reactieve status

## Alle stijlen

Elke combinatie van `color` × `variant`. Knoppen zijn standaard hoofdletter (`uppercase`-prop); `link` negeert de vulling en gedraagt zich als inline tekst.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxButton, HxFlex} from '@hxbl/components';

const model = ERO.reactive({locked: true});

export default () => (
	<HxFlex direction="dir-x" gapX="sm">
		<HxButton $model={model} text="Save" $disabled={{on: 'locked', handle: (_event, m) => Boolean((m as {locked?: boolean}).locked), default: (m) => Boolean((m as {locked?: boolean}).locked)}}/>
		<HxButton text="Force save" variant="outline"/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxButton} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', flexWrap: 'wrap', gap: 8}}>
		<HxButton text="Primary"/>
		<HxButton text="Danger" color="danger" variant="outline"/>
		<HxButton text="Ghost" variant="ghost"/>
		<HxButton text="Link" variant="link"/>
		<HxButton text="Disabled" $disabled/>
	</div>
);
```


#### Demo: styles

```tsx
import {Fragment} from 'react';
import {HxButton, HxLabel} from '@hxbl/components';

const colors = ['primary', 'success', 'danger', 'warn', 'info', 'waive'] as const;
const variants = ['solid', 'outline', 'ghost', 'link'] as const;

export default () => (
	<div style={{display: 'grid', gridTemplateColumns: '80px repeat(4, auto)', gap: 8, alignItems: 'center'}}>
		<span/>
		{variants.map(variant => <HxLabel key={variant} text={variant}/>)}
		{colors.map(color => { return <Fragment key={color}>
			<HxLabel text={color}/>
			{variants.map(variant => (
				<HxButton key={variant} text={color} color={color} variant={variant}/>
			))}
		</Fragment>; })}
	</div>
);
```
