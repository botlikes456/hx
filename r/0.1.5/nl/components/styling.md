# Stijlsysteem

hx-styles zijn gewone CSS-custom-properties, georganiseerd als tokens, slots per element en op data-attributen gebaseerde statussen. Er is geen CSS-in-JS, geen runtime-stijlgeneratie en geen classname-API: het openbare stylingoppervlak van een component is zijn **data-attributen** plus de **custom properties die ze lezen**.

Deze pagina legt de machinerie uit. Voor kleurwaarden en themabestanden zie [Theming](/components/theming).

---

## Cascade en bereik

Elk stylesheet in de bibliotheek wordt geïmporteerd binnen een cascadelayer:

```css
@layer hx;
```

In de layer is `src/styles/` opgesplitst in vier delen:

| Deel | Rol |
|------|------|
| `variables/` | Design-tokens gedeclareerd op `div[data-hx-root], div[data-hx-portal-root]` |
| `common/` | Slotregels per element, gedeeld door elke component (kleur, achtergrond, rand, padding, marge, ruimte, breedte, hoogte, overgang, zichtbaarheid) |
| `components/<name>/` | Modules per component (`base`, `hover`, `active`, `focus`, `disabled`, `readonly`, ...) |
| `reset/` | Bereikgerichte reset voor de twee roots, plus een optionele paginreset ingeschakeld door `data-hx-reset-styles` |

Omdat de bibliotheek in `@layer hx` leeft, wint elke **niet-gelaagde** applicatieregel van elke hx-regel zonder specificiteitstrucs of `!important`. Als je app ook layers gebruikt, declareer ze na `hx` om hetzelfde resultaat te krijgen.

Niets buiten `div[data-hx-root]` en `div[data-hx-portal-root]` wordt door de bibliotheek gestyled, en portalen krijgen samen met de root een thema.

---

## Tokens

Alle ontwerpbeslissingen zijn tokens. Het zijn gewone custom properties gedeclareerd op de twee roots, dus ze erven overal en kunnen vanuit elke voorouder worden gelezen of overschreven.

| Groep | Voorbeelden |
|-------|----------|
| Themakleuren ×6 (`primary` `success` `danger` `warn` `info` `waive`) | `--hx-color-primary`, `--hx-color-hover-danger`, `--hx-color-contrast-warn`, `--hx-border-color-focus-info` |
| Oppervlakken | `--hx-bg-color`, `-hover`, `-active`, `-disabled`, `-readonly`, `-empty-table-cell`, `-shade` |
| Tekst | `--hx-text-color`, `-strong`, `-placeholder`, `-assistant`, `-disabled`, `-readonly`, `-weekend` |
| Randen en radius | `--hx-border-color`, `-light`, `-fix`, `--hx-border-radius-*`, `--hx-border-width-*` |
| Ruimte | `--hx-padding-x-*`, `--hx-padding-y-*`, `--hx-margin-*`, `--hx-gap-*` |
| Grootte | `--hx-size-*`, `--hx-width-*`, `--hx-height-*` |
| Typografie | `--hx-font-*`, `--hx-line-height-*`, `--hx-text-height-*` |
| Beweging | `--hx-transition-*`, `--hx-animation-*` |
| Overlay | `--hx-bg-color-backdrop`, `--hx-color-backdrop-contrast`, `--hx-color-box-shadow` |

Afgeleide tokens volgen hun invoer automatisch: `--hx-border-color-hover` is gedefinieerd als `var(--hx-border-color-hover-primary)`, en de uitgeschakelde/alleen-lezen randkleuren worden tijdens runtime gemengd uit `--hx-border-color` en `--hx-text-color-disabled`.

---

## Slots: `--hx-*-this` en `--hx-*-this-default`

Elk element dat deelneemt aan een stylingslot leidt het slot af uit drie niveaus, in deze volgorde gecontroleerd:

```css
color: var(--hx-color-this, var(--hx-color-this-default, revert));
```

1. `--hx-color-this` — de **overschrijving door de consumer**. Stel het in op het element (inline of via een class) om één element te overschrijven zonder de component-CSS aan te raken.
2. `--hx-color-this-default` — de **standaard van de component**. Ingesteld door de eigen regels van de component; dit is wat een `primary`-knop blauw maakt.
3. De terugval — `revert` voor kleur (erven), `transparent` voor achtergrond, `0` voor ruimte, enzovoort.

Hetzelfde patroon bestaat voor achtergrond (`--hx-bg-color-this`), randkleur (`--hx-border-color-this`), padding, marge, ruimte, breedte, hoogte, hoekradius, randbreedte, overgang en display. Pictogramachtige internals gebruiken grootte-slots.

Twee gevolgen om te onthouden:

- Een componentvariant is gewoon een regel die een `-this-default` toewijst; `-this` op het element overschrijven wint ongeacht de variant.
- De uitgeschakelde status gebruikt zijn eigen paar, `--hx-color-disabled-this` / `-default`, zodat het uitschakelen van een element nooit de ingeschakelde kleuren verliest.

---

## Statussen komen uit data-attributen

Props worden gecompileerd naar `data-hx-*`-attributen door een `HxDataPropToAttrValueComputer` per component. CSS leest nooit classnamen; het sleutelt op attributen:

| Attribuut | Geschreven door | Verbruikt als |
|-----------|------------|-------------|
| `data-hx-color`, `data-hx-variant` | `color` / `variant`-props | Koppelt `--hx-color-polychrome-this` aan de bijbehorende roltokens |
| `data-hx-padding-x`, `-padding-y`, `-padding-t`, `-padding-b`, `-margin-*`, `-gap-*` | ruimteprops | Wijst de slotwaarden toe voor dat element |
| `data-hx-disabled`, `data-hx-readonly` | `$disabled` / `$readonly` | Wisselt de uitgeschakelde/alleen-lezen slotwaarden in |
| `data-hx-visible` | `$visible` | Verbergt zonder te unmounten |
| `data-hx-focus` | focusbeheer | Focusringregels |
| `data-hx-theme` | themacontext | Selecteert het tokenblok van het themabestand |

Het attribuutcontract is eenrichtingsverkeer: de bibliotheek stelt ze in, en applicatie-CSS mag erop matchen. Hernoem ze niet in appcode.

Interactieve statussen worden aangestuurd door attributen of pseudoclassen: `:hover`, `:focus`, `:active`, `[data-hx-disabled]`, `[data-hx-readonly]`, `[data-hx-focus]`. Statusmodules per component staan naast `base.css` (`hover.css`, `active.css`, `focus.css`, `disabled.css`, `readonly.css`).

---

## Overschrijven: drie niveaus

Kies het smalste niveau dat het werk doet.

**1. Tokenniveau (globaal of subtree).** Custom properties erven, dus één wrapper hertint alles erin:

```tsx
<div style={{'--hx-color-primary': '#7c3aed'}}>
  <HxButton text="Solid" />
  <HxButton text="Outline" variant="outline" />
</div>
```

**2. Slotniveau (één element).** Overschrijf het `-this`-slot direct wanneer maar één element moet veranderen:

```tsx
<HxButton text="Solid" style={{'--hx-color-primary': '#7c3aed'}} />
```

**3. Regelniveau (structuur).** Schrijf voor zaken die tokens niet dekken niet-gelaagde CSS die op de data-attributen matcht:

```css
div[data-hx-root] div[data-hx-table] div[data-hx-table-header-cell] {
  font-size: 13px;
}
```

Geef de voorkeur aan de eerste twee: tokens en slots overleven wijzigingen in interne markup, selectors op regelniveau mogelijk niet.

---

## Globale standaarden via `configHx*`

Componentstandaarden zijn ook zonder CSS configureerbaar. Elke component exporteert een `configHx<Name>`-functie; layout-/stylingstandaarden worden toegepast op de attribuutcomputer:

```ts
import {configHxButton, configHxBox} from '@hxbl/components';

configHxButton({variant: 'outline', uppercase: false});
configHxBox({border: true});
```

Gebruik dit voor projectbrede conventies, en tokens/slots voor visuele waarden.

---

## RTL en logische eigenschappen

Alle ruimte- en positioneringsregels gebruiken logische eigenschappen (`margin-inline-start`, `padding-block-end`, `inset-inline-end`, ...). Hetzelfde stylesheet stuurt LTR en RTL aan; de schrijfrichting komt uit het document (`dir`) en het portaal erft deze. De themabestanden en componentregels hardschrijven nooit links/rechts.

---

## Theming-haak

Een thema is een blok tokenoverschrijvingen dat wordt gegate door `data-hx-theme`. Omdat slots tokens lui lezen, hertint het wisselen van het attribuut elke component zonder React opnieuw te renderen. Zie [Theming](/components/theming) voor de ingebouwde thema's, het skelet voor aangepaste thema's en `HxThemeContext`.

---

## Valkuilen

- Gebruik geen `!important`; de cascadelayer geeft je niet-gelaagde regels al voorrang.
- Vertrouw niet op interne DOM-structuur (classes, nestdiepte); richt je op data-attributen.
- Snelkoppelingsprops `paddingY` / `marginY` worden overschaduwd waar een component eigen boven-/onderstandaarden declareert — gebruik voor `HxBox` `paddingT` plus `paddingB`.
- Thematokenbestanden overschrijven alleen waarden; als een component een letterlijke waarde hardschrijft buiten `variables/`, kan het thema deze niet bereiken. Meld zulke lekken in plaats van ze per thema te patchen.


#### Demo: token-override

```tsx
import type {CSSProperties} from 'react';
import {HxButton, HxFlex, HxLabel} from '@hxbl/components';

const brand = {'--hx-color-primary': '#7c3aed'} as CSSProperties;

export default () => (
	<HxFlex direction="dir-y" gapY="sm" alignItems="start">
		<HxLabel text="Default primary"/>
		<HxFlex direction="dir-x" gapX="sm">
			<HxButton text="Solid"/>
			<HxButton text="Outline" variant="outline"/>
		</HxFlex>
		<HxLabel text="Same buttons inside a wrapper with --hx-color-primary overridden"/>
		<div style={brand}>
			<HxFlex direction="dir-x" gapX="sm">
				<HxButton text="Solid"/>
				<HxButton text="Outline" variant="outline"/>
			</HxFlex>
		</div>
	</HxFlex>
);
```
