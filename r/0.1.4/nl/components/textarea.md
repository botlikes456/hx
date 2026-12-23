# Textarea

## Basisgebruik

Tekstinvoer over meerdere regels. Rendert `<textarea>`.

`HxWithCheckTextarea` voegt validatie toe (zie [WithCheck](/components/with-check)).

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

## Props

| Prop | Type | Standaard | Beschrijving |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Reactief model |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Pad naar een modelfeld |
| `selectAll` | `boolean` | `true` | Alle tekst selecteren bij focus |
| `autoRows` | `boolean \| number` | — | Automatisch groeien om inhoud te passen. `true` groeit zonder limiet; een getal beperkt de hoogte tot dat aantal rijen en heeft alleen effect wanneer het groter is dan `rows` (anders is automatisch groeien uit). Een CSS `max-height` blijft nog steeds van toepassing in de modus `true` |
| `rows` | `number` | `5` | Initieel zichtbaar aantal rijen. Niet per instantie afgekapt; de globale standaard wordt afgekapt op minstens `1` |
| `resize` | `'none' \| 'dir-x' \| 'dir-y' \| 'both'` | `'none'` | Gedrag voor door de gebruiker aanpassen van de grootte; `dir-x` is horizontaal, `dir-y` is verticaal |
| `placeholder` | `ReactNode` | — | Overlay-placeholder gerenderd in het vak, niet het native `placeholder`-attribuut. Ook getoond in uitgeschakelde en alleen-lezen-status terwijl de waarde leeg is |
| `charLimit` | `number` | — | Toont een teller `<count> / <limit>` naast de textarea. Alleen weergave, de invoer wordt niet afgekapt. Verborgen wanneer uitgeschakeld of alleen-lezen |
| `$domBox` | HTML attributes | — | Extra attributen op de wrapper-`<div>` |
| `emitChangeOnBlur` | `boolean` | `false` | Model wordt stil geschreven bij elke wijziging; het change-event wordt afgevuurd bij blur of Enter |
| `emitChangeDelay` | `number` | `150` | Wanneer `emitChangeOnBlur` `false` is, vertraging voordat het change-event wordt afgevuurd. Negatieve waarden worden afgekapt op 0 |

`name` staat standaard op het modelpad wanneer weggelaten.

## Native DOM-events

**Vaak gebruikt**: `onFocus`, `onBlur`, `onKeyDown` (bijv. Ctrl+Enter om te verzenden).

**Beschikbaar maar meestal overbodig**: `onChange`, `onInput` — waardewijzigingen worden afgehandeld door `$model`/`$field` reactieve binding.

**Beschikbaar indien nodig**: `onBeforeInput`, `onKeyUp`, `onKeyPress`, `onClick`, `onMouseDown`, `onMouseUp`, `onMouseEnter`, `onMouseLeave`, `onCompositionStart`, `onCompositionEnd`, `onCompositionUpdate` (IME-events worden intern afgehandeld), `onTouchStart`, `onTouchEnd`, `onPointerDown`, `onPointerUp`.

**Uitgesloten native attributen**: `disabled` (gebruik `$disabled`), `value`, `placeholder` (gebruik de componentprop `placeholder`), `readOnly` (gebruik `$readonly`), `rows` (gebruik de componentprop `rows`), `cols`, `wrap`, `children`, `minLength`, `maxLength`, `required`, `color`.

Alle andere standaard `<textarea>`-attributen (inclusief `autoFocus`, `spellCheck`) worden doorgegeven.

## Globale configuratie

```ts
import { configHxTextarea } from '@hxbl/components';
configHxTextarea({ rows: 5, resize: 'none', selectAll: true });
```

## Automatisch groeien

## Met validatie

Validatie wordt uitgevoerd bij wijziging. Verwijder genoeg tekst om onder 10 tekens te komen.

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
