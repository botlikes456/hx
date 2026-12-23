# WithLabel

## Grundlegende Verwendung

Label-HOC, der eine Beschriftungszeile über jeder reaktiven Komponente platziert. Die Beschriftung wird über `HxLabel` gerendert, sodass Zeichenfolgen, die mit `~` beginnen, als i18n-Schlüssel übersetzt werden. Ein optionaler Tooltip hängt an einem Symbol neben der Beschriftung.

---

## HxWithLabel (HOC)

Umschließt jede reaktive Komponente mit einer Beschriftungszeile: Die erste Zeile enthält `$label` und das Tooltip-Symbol, die zweite Zeile die umschlossene Komponente. Der Wrapper ist ein vertikaler Flex-Container; die umschlossene Komponente nimmt die volle Breite ein. Das HOC löst `$visible`, `$disabled` und `$readonly` auf und übergibt die aufgelösten Booleans an die umschlossene Komponente; die Layout-Props (`fGrow`, `fAlignSelf`, `gRow`, `gRows`, `gCol`, `gCols`, `gJustifySelf`, `gAlignSelf`) konsumiert es selbst und schreibt sie auf den Wrapper `<div data-hx-with-label-box="">`.

```tsx
import { HxWithLabel, HxInput } from '@hxbl/components';

const LabeledInput = HxWithLabel(HxInput);

<LabeledInput
  $model={form}
  $field="email"
  $label="Email"
  $labelTooltip={{ content: 'This field is required' }}
  placeholder="you@example.com"
/>
```

### Props

| Prop | Typ | Standard | Beschreibung |
|------|------|---------|-------------|
| `$label` | `ReactNode` | — | Beschriftungsinhalt, gerendert über `HxLabel`. Bei i18n-Schlüsseln mit `~` beginnen |
| `$labelTooltip` | `HxWithLabelTooltipProps` | — | Tooltip am Beschriftungssymbol; weglassen, um das Symbol auszublenden |
| `$domLabelBox` | HTML-Attribute | — | Zusätzliche Attribute am Wrapper-`<div>` |

### `$labelTooltip`

Erweitert die gemeinsamen Tooltip-Optionen (`content`, `position`, `zIndex`, `showDelay`, `hideDelay`) um ein Feld `icon`. Der Tooltip hängt nur am Symbol.

| `icon` | Gerendertes Symbol | Farbe |
|--------|---------------|-------|
| `'required'` (Standard) | `Asterisk` | `danger` |
| `'info'` | `Info` | `info` |
| `'question'` | `Question` | `primary` |
| beliebiges `ReactNode` | unverändert gerendert | — |

`info` und `question` erhalten einen zusätzlichen Inline-Start-Abstand, damit ihre runde Silhouette nicht zu nah am Beschriftungstext sitzt.

### Datenattribute

| Attribut | Verwendung |
|-----------|-------|
| `data-hx-with-label-box` | Wrapper-`<div>`; erhält die Layout-Props und Wrapper-HTML-Props |
| `data-hx-with-label-row` | `<div>` der ersten Zeile mit Beschriftung und Symbol |
| `data-hx-with-label-text` | Der `HxLabel`-Span der Beschriftung |
| `data-hx-with-label-icon` | Der `HxLabel`-Span des Symbols |
| `data-hx-with-label-icon-kind` | Voreingestellte Symbolart: `required` / `info` / `question`; fehlt bei benutzerdefiniertem Symbol |

---

## Eine beschriftete Komponente erstellen

```tsx
import { HxWithLabel } from '@hxbl/components';

const LabeledSelect = HxWithLabel(HxSelect);
const LabeledTextarea = HxWithLabel(HxTextarea);
```

Behalte eine umschlossene Komponente pro Modul (oder pro `const`), statt `HxWithLabel` innerhalb einer Render-Funktion aufzurufen, damit React die Identität der Komponente stabil hält.


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxInput, HxWithLabel} from '@hxbl/components';

const LabeledInput = HxWithLabel(HxInput);
const model = ERO.reactive({email: '', nickname: ''});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 16, width: 280}}>
		<LabeledInput
			$model={model}
			$field="email"
			$label="Email"
			$labelTooltip={{content: 'This field is required'}}
			placeholder="you@example.com"
		/>
		<LabeledInput
			$model={model}
			$field="nickname"
			$label="Nickname"
			$labelTooltip={{content: 'Shown to other users', icon: 'info'}}
			placeholder="Your nickname"
		/>
	</div>
);
```
