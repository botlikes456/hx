# Textarea

## Utilizzo base

Input di testo multilinea. Renderizza `<textarea>`.

`HxWithCheckTextarea` aggiunge la validazione (vedi [WithCheck](/components/with-check)).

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

| Prop | Tipo | Predefinito | Descrizione |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modello reattivo |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Percorso del campo del modello |
| `selectAll` | `boolean` | `true` | Seleziona tutto il testo al focus |
| `autoRows` | `boolean \| number` | — | Espansione automatica per adattarsi al contenuto. `true` cresce senza limite; un numero limita l'altezza a quel numero di righe e ha effetto solo quando è maggiore di `rows` (altrimenti l'espansione automatica è disattivata). Un `max-height` CSS si applica comunque in modalità `true` |
| `rows` | `number` | `5` | Numero iniziale di righe visibili. Non limitato per istanza; il valore predefinito globale è limitato ad almeno `1` |
| `resize` | `'none' \| 'dir-x' \| 'dir-y' \| 'both'` | `'none'` | Comportamento di ridimensionamento da parte dell'utente; `dir-x` è orizzontale, `dir-y` verticale |
| `placeholder` | `ReactNode` | — | Overlay del segnaposto renderizzato dentro il box, non l'attributo `placeholder` nativo. Mostrato anche negli stati disabilitato e sola lettura quando il valore è vuoto |
| `charLimit` | `number` | — | Mostra un contatore `<count> / <limit>` accanto alla textarea. Solo visualizzazione, l'input non viene troncato. Nascosto quando disabilitato o in sola lettura |
| `$domBox` | attributi HTML | — | Attributi extra sul wrapper `<div>` |
| `emitChangeOnBlur` | `boolean` | `false` | Il modello viene scritto silenziosamente a ogni cambiamento; l'evento di cambiamento scatta su blur o Invio |
| `emitChangeDelay` | `number` | `150` | Quando `emitChangeOnBlur` è `false`, ritardo prima dell'emissione dell'evento di cambiamento. I valori negativi vengono limitati a 0 |

`name` usa come predefinito il percorso del modello quando è omesso.

## Eventi DOM nativi

**Usati di frequente**: `onFocus`, `onBlur`, `onKeyDown` (ad esempio, Ctrl+Invio per inviare).

**Disponibili ma di solito non necessari**: `onChange`, `onInput` — i cambiamenti di valore sono gestiti dal binding reattivo `$model`/`$field`.

**Disponibili se necessario**: `onBeforeInput`, `onKeyUp`, `onKeyPress`, `onClick`, `onMouseDown`, `onMouseUp`, `onMouseEnter`, `onMouseLeave`, `onCompositionStart`, `onCompositionEnd`, `onCompositionUpdate` (eventi IME gestiti internamente), `onTouchStart`, `onTouchEnd`, `onPointerDown`, `onPointerUp`.

**Attributi nativi esclusi**: `disabled` (usa `$disabled`), `value`, `placeholder` (usa la prop `placeholder` del componente), `readOnly` (usa `$readonly`), `rows` (usa la prop `rows` del componente), `cols`, `wrap`, `children`, `minLength`, `maxLength`, `required`, `color`.

Tutti gli altri attributi standard di `<textarea>` (inclusi `autoFocus`, `spellCheck`) vengono inoltrati.

## Configurazione globale

```ts
import { configHxTextarea } from '@hxbl/components';
configHxTextarea({ rows: 5, resize: 'none', selectAll: true });
```

## Espansione automatica

## Con validazione

La validazione viene eseguita al cambiamento. Elimina abbastanza testo da scendere sotto i 10 caratteri.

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
