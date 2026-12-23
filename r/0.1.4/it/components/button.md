# Button

## Utilizzo base

Renderizza `<button type="button">`. Il trigger di azione principale in form e finestre di dialogo.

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

| Prop | Tipo | Predefinito | Descrizione |
|------|------|---------|-------------|
| `text` | `ReactNode` | — | Contenuto dell'etichetta del bottone |
| `color` | `HxColor` | `'primary'` | Schema di colore |
| `variant` | `'solid' \| 'outline' \| 'ghost' \| 'link'` | `'solid'` | Stile visivo |
| `uppercase` | `boolean` | `true` | CSS `text-transform: uppercase`. Quando il testo proviene da `$field`, viene forzato su off a meno che `valueUseI18N` non sia impostato |
| `valueUseI18N` | `boolean` | `false` | Applica la traduzione i18n al valore del campo del modello quando `$field` è impostato. Non ha effetto quando si usa `text` |
| `$model` | `HxObject<T>` | — | Modello reattivo per il binding di valore/disabilitazione |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Quando impostato, il testo del bottone viene letto da questo campo del modello e `text` viene ignorato; `uppercase` viene forzato su off a meno che `valueUseI18N` non sia impostato |
| `$visible` | `VisiblePropValue<T>` | `true` | Stesse tre forme di `$disabled` |
| `$disabled` | `DisabledPropValue<T>` | — | Booleano, funzione valutata al mount / ri-render del padre o monitor `{on, handle}` per lo stato guidato dal modello |
| `$change` | `ChangePropValue<T>` | — | Listener invocato con `(event, model, context)` quando un percorso monitorato cambia |

## Eventi DOM nativi

`onClick` è l'evento principale per Button. Tutti gli altri eventi standard di `<button>` vengono inoltrati ma raramente necessari:

`onClick` è protetto dal meccanismo di eventi ripetuti (AEMT): mentre un gestore è
ancora in esecuzione, un secondo `click` sullo stesso bottone viene ignorato. Un gestore
sincrono rilascia la guardia al ritorno; un gestore che restituisce una promise
la mantiene fino al completamento di quella promise. Vedi
[Utilità](/components/utilities#repeated-event-guard) per le regole della guardia.

**Usati di frequente**: `onClick`.

**Disponibili ma di solito non necessari** (il componente li gestisce internamente): valore/disabilitazione tramite `$model`/`$disabled`.

**Disponibili se necessario**: `onFocus`, `onBlur`, `onKeyDown`, `onKeyUp`, `onMouseEnter`, `onMouseLeave`, `onMouseDown`, `onMouseUp`, `onMouseMove`, `onMouseOver`, `onMouseOut`, `onTouchStart`, `onTouchEnd`, `onTouchMove`, `onPointerDown`, `onPointerUp`, `onPointerEnter`, `onPointerLeave`.

**Attributi nativi esclusi**: `disabled` (usa `$disabled`), `type` (forzato a `"button"`), `value`, `color`, `children`, `defaultValue`, `defaultChecked`, `radioGroup`, `prefix`.

Tutti gli altri attributi standard di `<button>` (inclusi `autoFocus`, `form`, `name`) vengono inoltrati.

## Configurazione globale

```ts
import { configHxButton } from '@hxbl/components';
configHxButton({ color: 'primary', variant: 'solid', uppercase: true });
```

## Stato reattivo

## Tutti gli stili

Ogni combinazione `color` × `variant`. I bottoni sono in maiuscolo per impostazione predefinita (prop `uppercase`); `link` ignora il riempimento e si comporta come testo inline.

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
