# Label

## Basisgebruik

Opgemaakt tekstlabel met hover-/actieve status en optionele modelbinding. Rendert `<span>`.

```tsx
<HxLabel text="Username" />
<HxLabel text="~Common.Price" />

// Model-bound with value format converter
<HxLabel $model={form} $field="price" format="nf2" />

// Interactive states
<HxLabel text="Click me" clickable hoverable onClick={handleClick} />
<HxLabel text="Selected" active />
```

## Props

| Prop | Type | Standaard | Beschrijving |
|------|------|---------|-------------|
| `text` | `ReactNode` | — | Labelinhoud. Begin met `~` voor i18n-sleutels; schrijf `\~` om een letterlijke voorloop-`~` weer te geven. Genegeerd wanneer zowel `$model` als `$field` zijn opgegeven |
| `color` | `HxColor` | — | Tekstkleur |
| `opaque` | `boolean` | — | Opaque achtergrond achter de tekst tonen |
| `clickable` | `boolean` | — | Stijl `cursor: pointer` |
| `hoverable` | `boolean` | — | Hover-visueel effect inschakelen |
| `hovered` | `boolean` | — | Forceer de gehoverde status (gecontroleerd) |
| `active` | `boolean` | — | Forceer de actieve/ingedrukte status (gecontroleerd) |
| `borderRadius` | `HxBorderRadius` | — | Hoekradius |
| `valueUseI18N` | `boolean` | `false` | i18n toepassen op de waarde uit `$model` / `$field`. Statische `text` wordt in plaats daarvan opgelost via het `~`-voorvoegsel |
| `format` | `HxFormats` | — | Formaatconverter toegepast op elke labeltekst, inclusief statische `text`. Een voorgedefinieerde code (`ng` / `nf0`-`nf6` (Engelse groepering), `df` / `tf` / `dtf`) of een `(value) => ReactNode`-functie; elke andere code, inclusief gelokaliseerde varianten van de voorgedefinieerde codes, moet eerst worden geregistreerd via `HxFmt.install(code, func, languageCode?)` |
| `paddingX` | `HxLabelPaddingX` | — | Horizontale padding (`HxPadding` of `'text-indent'`) |
| `paddingY` | `HxPadding` | — | Verticale padding |
| `indent` | `boolean` | — | Houd de inhoud aan beide zijden inline-ingesprongen, hetzelfde als `paddingX="text-indent"` |
| `singleLineEllipsis` *(data-attribuut)* | — | — | Geen prop; invoervelden zetten `data-hx-label-single-line-ellipsis` op tekstlabels zodat ze op één regel met een beletselteken worden gerenderd bij overloop (elementkinderen behouden de standaard flex-layout) |
| `data-hx-label-input-embed` *(data-attribuut)* | — | — | Door de gebruiker ingestelde markering voor een label ingebed in het prefix/suffix van een invoervak; koppelt hoogte, padding en statuskleuren aan het omliggende invoervak (componenten stellen het ook intern in voor hun eigen ingebedde labels) |
| `data-hx-label-input-prefix` / `data-hx-label-input-suffix` *(data-attribuut)* | — | — | Door de gebruiker ingestelde markering voor ingebedde tekstlabels aan de voorloop-/achterloopzijde van een invoer; vereist `data-hx-label-input-embed`, voegt de standaard horizontale padding toe (versmald tot 4px aan de pictogramgerichte zijde naast een pictogramlabel) en verwijdert dubbele linkerpadding tussen opeenvolgende tekstlabels aan dezelfde zijde. Niet gebruiken op pictogramlabels |
| `data-hx-label-svg-icon` *(data-attribuut)* | — | — | Door de gebruiker ingestelde markering voor een ingebed label met alleen een pictogram; geeft het label de maat van een vierkant en centreert het pictogram. Vereist `data-hx-label-input-embed` en mag niet worden gecombineerd met de prefix-/suffixmarkeringen |
| `$model` | `HxObject<T>` | — | Reactief model |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Wanneer gebonden, toont de modelveldwaarde in plaats van `text` |

## Native DOM-events

Alle `<span>`-events worden doorgegeven. Nuttig wanneer `clickable` of `hoverable` is ingeschakeld: `onClick`, `onMouseEnter`, `onMouseLeave`. Anders is Label meestal alleen voor weergave en heeft het geen eventlisteners nodig.

## Globale configuratie

Stelt de standaarden in voor elke `HxLabel`. Standaarden worden tijdens het renderen gelezen, dus configuratie geldt globaal en onmiddellijk; een prop die aan een label wordt meegegeven, wint altijd.

```ts
import { configHxLabel } from '@hxbl/components';

configHxLabel({
  valueUseI18N: true,       // default: false
  paddingX: 'md',           // default: none, HxPadding only (the 'text-indent' mode is a component-prop value)
  paddingY: 'xs',           // default: none, HxPadding
});
```

## Interactieve statussen

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxFlex, HxLabel} from '@hxbl/components';

const model = ERO.reactive({price: 1234.5});

export default () => (
	<HxFlex direction="dir-y" gapY="xs" alignItems="start">
		<HxLabel $model={model} $field="price" format="nf2"/>
		<HxLabel text="Clickable" clickable/>
		<HxLabel text="Selected" active/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxLabel} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', gap: 16, alignItems: 'center'}}>
		<HxLabel text="Username"/>
		<HxLabel text="Clickable" clickable/>
		<HxLabel text="Selected" active/>
	</div>
);
```
