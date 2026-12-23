# Textarea

## Grundlegende Verwendung

Mehrzeilige Texteingabe. Rendert `<textarea>`.

`HxWithCheckTextarea` ergänzt die Validierung (siehe [WithCheck](/components/with-check)).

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

| Prop | Typ | Standard | Beschreibung |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Reaktives Modell |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Pfad des Modellfelds |
| `selectAll` | `boolean` | `true` | Bei Fokus den gesamten Text auswählen |
| `autoRows` | `boolean \| number` | — | Automatisch an den Inhalt anpassen. `true` wächst ohne Obergrenze; eine Zahl begrenzt die Höhe auf diese Zeilenzahl und wirkt nur, wenn sie größer als `rows` ist (andernfalls ist das automatische Wachsen aus). Ein CSS-`max-height` gilt im `true`-Modus weiterhin |
| `rows` | `number` | `5` | Anfängliche Anzahl sichtbarer Zeilen. Wird pro Instanz nicht begrenzt; der globale Standardwert wird auf mindestens `1` begrenzt |
| `resize` | `'none' \| 'dir-x' \| 'dir-y' \| 'both'` | `'none'` | Größenänderungsverhalten für Benutzer; `dir-x` ist horizontal, `dir-y` ist vertikal |
| `placeholder` | `ReactNode` | — | Platzhalter-Overlay, das innerhalb der Box gerendert wird, nicht das native `placeholder`-Attribut. Wird auch im deaktivierten und schreibgeschützten Zustand angezeigt, solange der Wert leer ist |
| `charLimit` | `number` | — | Zeigt einen Zähler `<count> / <limit>` neben der Textarea. Nur Anzeige, die Eingabe wird nicht abgeschnitten. Wird ausgeblendet, wenn deaktiviert oder schreibgeschützt |
| `$domBox` | HTML-Attribute | — | Zusätzliche Attribute am Wrapper-`<div>` |
| `emitChangeOnBlur` | `boolean` | `false` | Das Modell wird bei jeder Änderung still geschrieben; das Change-Event feuert bei Blur oder Enter |
| `emitChangeDelay` | `number` | `150` | Wenn `emitChangeOnBlur` `false` ist, Verzögerung, bevor das Change-Event ausgelöst wird. Negative Werte werden auf 0 begrenzt |

`name` fällt standardmäßig auf den Modellpfad zurück, wenn es weggelassen wird.

## Native DOM-Events

**Häufig verwendet**: `onFocus`, `onBlur`, `onKeyDown` (z. B. Strg+Enter zum Absenden).

**Verfügbar, aber meist unnötig**: `onChange`, `onInput` — Wertänderungen werden über die reaktive `$model`/`$field`-Bindung behandelt.

**Bei Bedarf verfügbar**: `onBeforeInput`, `onKeyUp`, `onKeyPress`, `onClick`, `onMouseDown`, `onMouseUp`, `onMouseEnter`, `onMouseLeave`, `onCompositionStart`, `onCompositionEnd`, `onCompositionUpdate` (IME-Events werden intern behandelt), `onTouchStart`, `onTouchEnd`, `onPointerDown`, `onPointerUp`.

**Ausgeschlossene native Attribute**: `disabled` (verwende `$disabled`), `value`, `placeholder` (verwende die `placeholder`-Prop der Komponente), `readOnly` (verwende `$readonly`), `rows` (verwende die `rows`-Prop der Komponente), `cols`, `wrap`, `children`, `minLength`, `maxLength`, `required`, `color`.

Alle anderen Standard-`<textarea>`-Attribute (einschließlich `autoFocus`, `spellCheck`) werden weitergeleitet.

## Globale Konfiguration

```ts
import { configHxTextarea } from '@hxbl/components';
configHxTextarea({ rows: 5, resize: 'none', selectAll: true });
```

## Automatisches Wachsen

## Mit Validierung

Die Validierung läuft bei Änderungen. Lösche genügend Text, um unter 10 Zeichen zu fallen.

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
