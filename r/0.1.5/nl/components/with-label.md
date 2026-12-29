# WithLabel

## Basisgebruik

Label-HOC die een labelrij boven elke reactieve component plaatst. Het label wordt gerenderd via `HxLabel`, dus strings die met `~` beginnen worden als i18n-sleutels vertaald. Een optionele tooltip wordt gekoppeld aan een pictogram naast het label.

---

## HxWithLabel (HOC)

Omhult elke reactieve component met een labelrij: de eerste rij bevat `$label` en het tooltip-pictogram, de tweede rij bevat de omhulde component. De wrapper is een verticale flexcontainer; de omhulde component neemt de volledige breedte in. De HOC resolveert `$visible`, `$disabled` en `$readonly` en geeft de geresolveerde booleans door aan de omhulde component, en verbruikt zelf de layoutprops (`fGrow`, `fAlignSelf`, `gRow`, `gRows`, `gCol`, `gCols`, `gJustifySelf`, `gAlignSelf`), die het op de wrapper `<div data-hx-with-label-box="">` schrijft.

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

| Prop | Type | Standaard | Beschrijving |
|------|------|---------|-------------|
| `$label` | `ReactNode` | — | Labelinhoud gerenderd via `HxLabel`. Begin met `~` voor i18n-sleutels |
| `$labelTooltip` | `HxWithLabelTooltipProps` | — | Tooltip getoond op het labelpictogram; weglaten om het pictogram te verbergen |
| `$domLabelBox` | HTML attributes | — | Extra attributen op de wrapper-`<div>` |

### `$labelTooltip`

Breidt de gedeelde tooltipopties (`content`, `position`, `zIndex`, `showDelay`, `hideDelay`) uit met een veld `icon`. De tooltip wordt alleen aan het pictogram gekoppeld.

| `icon` | Gerenderd pictogram | Kleur |
|--------|---------------|-------|
| `'required'` (standaard) | `Asterisk` | `danger` |
| `'info'` | `Info` | `info` |
| `'question'` | `Question` | `primary` |
| een willekeurige `ReactNode` | ongewijzigd gerenderd | — |

`info` en `question` krijgen extra inline-startmarge zodat hun cirkelvormige silhouet niet te dicht bij de labeltekst zit.

### Data-attributen

| Attribuut | Gebruik |
|-----------|-------|
| `data-hx-with-label-box` | Wrapper-`<div>`; ontvangt de layoutprops en de HTML-props van de wrapper |
| `data-hx-with-label-row` | Eerste-rij-`<div>` met het label en pictogram |
| `data-hx-with-label-text` | De `HxLabel`-span van het label |
| `data-hx-with-label-icon` | De `HxLabel`-span van het pictogram |
| `data-hx-with-label-icon-kind` | Vooraf ingesteld pictogramsoort: `required` / `info` / `question`; afwezig voor een aangepast pictogram |

---

## Een gelabelde component maken

```tsx
import { HxWithLabel } from '@hxbl/components';

const LabeledSelect = HxWithLabel(HxSelect);
const LabeledTextarea = HxWithLabel(HxTextarea);
```

Houd één omhulde component per module (of per `const`) in plaats van `HxWithLabel` binnen een renderfunctie aan te roepen, zodat React de identiteit van de component stabiel houdt.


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
