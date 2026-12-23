# Styling-System

hx-Stile sind reine CSS-Custom-Properties, organisiert als Tokens, pro-Element-Slots und datenattributgesteuerte Zustände. Es gibt kein CSS-in-JS, keine Stilverzeugung zur Laufzeit und keine Klassennamen-API: Die öffentliche Styling-Oberfläche einer Komponente sind ihre **Datenattribute** plus die **Custom Properties, die sie lesen**.

Diese Seite erklärt die Mechanismen. Farbwerte und Theme-Dateien findest du unter [Theming](/components/theming).

---

## Cascade und Geltungsbereich

Jedes Stylesheet der Bibliothek wird innerhalb einer Cascade-Layer importiert:

```css
@layer hx;
```

Innerhalb der Layer ist `src/styles/` in vier Teile gegliedert:

| Teil | Rolle |
|------|------|
| `variables/` | Design-Tokens, deklariert auf `div[data-hx-root], div[data-hx-portal-root]` |
| `common/` | Slot-Regeln pro Element, von allen Komponenten geteilt (Farbe, Hintergrund, Rahmen, Padding, Margin, Gap, Breite, Höhe, Transition, Sichtbarkeit) |
| `components/<name>/` | Module pro Komponente (`base`, `hover`, `active`, `focus`, `disabled`, `readonly`, ...) |
| `reset/` | Geltungsbereichsbezogener Reset für die beiden Wurzeln, plus ein optionaler Seiten-Reset, aktiviert durch `data-hx-reset-styles` |

Da die Bibliothek in `@layer hx` liegt, gewinnt jede **ungeschichtete** Anwendungsregel gegen jede hx-Regel ohne Spezifitäts-Tricks oder `!important`. Wenn deine App ebenfalls Layer verwendet, deklariere sie nach `hx`, um dasselbe Ergebnis zu erzielen.

Nichts außerhalb von `div[data-hx-root]` und `div[data-hx-portal-root]` wird von der Bibliothek gestaltet, und Portale erhalten dasselbe Theme wie die Wurzel.

---

## Tokens

Alle Designentscheidungen sind Tokens. Sie sind reine Custom Properties, die auf den beiden Wurzeln deklariert werden, sodass sie überall vererbt werden und von jedem Vorfahren gelesen oder überschrieben werden können.

| Gruppe | Beispiele |
|-------|----------|
| Themenfarben ×6 (`primary` `success` `danger` `warn` `info` `waive`) | `--hx-color-primary`, `--hx-color-hover-danger`, `--hx-color-contrast-warn`, `--hx-border-color-focus-info` |
| Oberflächen | `--hx-bg-color`, `-hover`, `-active`, `-disabled`, `-readonly`, `-empty-table-cell`, `-shade` |
| Text | `--hx-text-color`, `-strong`, `-placeholder`, `-assistant`, `-disabled`, `-readonly`, `-weekend` |
| Rahmen und Radius | `--hx-border-color`, `-light`, `-fix`, `--hx-border-radius-*`, `--hx-border-width-*` |
| Abstände | `--hx-padding-x-*`, `--hx-padding-y-*`, `--hx-margin-*`, `--hx-gap-*` |
| Größe | `--hx-size-*`, `--hx-width-*`, `--hx-height-*` |
| Typografie | `--hx-font-*`, `--hx-line-height-*`, `--hx-text-height-*` |
| Bewegung | `--hx-transition-*`, `--hx-animation-*` |
| Overlay | `--hx-bg-color-backdrop`, `--hx-color-backdrop-contrast`, `--hx-color-box-shadow` |

Abgeleitete Tokens folgen ihren Eingaben automatisch: `--hx-border-color-hover` ist als `var(--hx-border-color-hover-primary)` definiert, und die Rahmenfarben für deaktiviert/schreibgeschützt werden zur Laufzeit aus `--hx-border-color` und `--hx-text-color-disabled` gemischt.

---

## Slots: `--hx-*-this` und `--hx-*-this-default`

Jedes Element, das an einem Styling-Slot teilnimmt, leitet den Slot aus drei Ebenen ab, die in dieser Reihenfolge geprüft werden:

```css
color: var(--hx-color-this, var(--hx-color-this-default, revert));
```

1. `--hx-color-this` — die **Überschreibung durch den Verbraucher**. Setze sie am Element (inline oder über eine Klasse), um ein einzelnes Element zu überschreiben, ohne das Komponenten-CSS anzufassen.
2. `--hx-color-this-default` — der **Komponenten-Standard**. Gesetzt durch die Regeln der Komponente selbst; das macht eine `primary`-Schaltfläche blau.
3. Der Fallback — `revert` für Farbe (erben), `transparent` für Hintergrund, `0` für Abstände und so weiter.

Dasselbe Muster gibt es für Hintergrund (`--hx-bg-color-this`), Rahmenfarbe (`--hx-border-color-this`), Padding, Margin, Gap, Breite, Höhe, Rahmenradius, Rahmenbreite, Transition und Display. Symbolähnliche Interna verwenden Größen-Slots.

Zwei Konsequenzen, die man sich merken sollte:

- Eine Komponentenvariante ist nur eine Regel, die ein `-this-default` zuweist; das Überschreiben von `-this` am Element gewinnt unabhängig von der Variante.
- Der deaktivierte Zustand verwendet ein eigenes Paar, `--hx-color-disabled-this` / `-default`, sodass die aktivierten Farben beim Deaktivieren nie verloren gehen.

---

## Zustände stammen aus Datenattributen

Props werden von einem `HxDataPropToAttrValueComputer` pro Komponente zu `data-hx-*`-Attributen kompiliert. CSS liest nie Klassennamen; es orientiert sich an Attributen:

| Attribut | Geschrieben von | Genutzt als |
|-----------|------------|-------------|
| `data-hx-color`, `data-hx-variant` | Props `color` / `variant` | Bildet `--hx-color-polychrome-this` auf die passenden Rollen-Tokens ab |
| `data-hx-padding-x`, `-padding-y`, `-padding-t`, `-padding-b`, `-margin-*`, `-gap-*` | Abstands-Props | Weist die Slot-Werte für dieses Element zu |
| `data-hx-disabled`, `data-hx-readonly` | `$disabled` / `$readonly` | Tauscht die Slot-Werte für deaktiviert/schreibgeschützt ein |
| `data-hx-visible` | `$visible` | Blendet aus, ohne zu unmounten |
| `data-hx-focus` | Fokusverwaltung | Fokusring-Regeln |
| `data-hx-theme` | Theme-Kontext | Wählt den Token-Block der Theme-Datei aus |

Der Attributvertrag ist einseitig: Die Bibliothek setzt sie, und Anwendungs-CSS darf darauf matchen. Benenne sie in App-Code nicht um.

Interaktive Zustände werden durch Attribute oder Pseudoklassen gesteuert: `:hover`, `:focus`, `:active`, `[data-hx-disabled]`, `[data-hx-readonly]`, `[data-hx-focus]`. Zustandsmodule pro Komponente liegen neben `base.css` (`hover.css`, `active.css`, `focus.css`, `disabled.css`, `readonly.css`).

---

## Überschreiben: Drei Ebenen

Wähle die engste Ebene, die ausreicht.

**1. Token-Ebene (global oder Teilbaum).** Custom Properties werden vererbt, sodass ein Wrapper alles darin neu einfärbt:

```tsx
<div style={{'--hx-color-primary': '#7c3aed'}}>
  <HxButton text="Solid" />
  <HxButton text="Outline" variant="outline" />
</div>
```

**2. Slot-Ebene (ein Element).** Überschreibe den `-this`-Slot direkt, wenn sich nur ein Element ändern soll:

```tsx
<HxButton text="Solid" style={{'--hx-color-primary': '#7c3aed'}} />
```

**3. Regel-Ebene (Struktur).** Für Dinge, die Tokens nicht abdecken, schreibe ungeschichtetes CSS, das auf die Datenattribute passt:

```css
div[data-hx-root] div[data-hx-table] div[data-hx-table-header-cell] {
  font-size: 13px;
}
```

Bevorzuge die ersten beiden: Tokens und Slots überstehen interne Markup-Änderungen, regelbasierte Selektoren möglicherweise nicht.

---

## Globale Standardwerte über `configHx*`

Komponenten-Standardwerte lassen sich auch ohne CSS konfigurieren. Jede Komponente exportiert eine Funktion `configHx<Name>`; Layout-/Stil-Standardwerte werden auf den Attributcomputer angewendet:

```ts
import {configHxButton, configHxBox} from '@hxbl/components';

configHxButton({variant: 'outline', uppercase: false});
configHxBox({border: true});
```

Verwende dies für projektweite Konventionen und Tokens/Slots für visuelle Werte.

---

## RTL und logische Eigenschaften

Alle Abstands- und Positionierungsregeln verwenden logische Eigenschaften (`margin-inline-start`, `padding-block-end`, `inset-inline-end`, ...). Dasselbe Stylesheet steuert LTR und RTL; die Schreibrichtung kommt vom Dokument (`dir`) und das Portal erbt sie. Theme-Dateien und Komponentenregeln hardcodieren nie links/rechts.

---

## Theming-Einbindung

Ein Theme ist ein Block von Token-Überschreibungen, der durch `data-hx-theme` aktiviert wird. Da Slots Tokens verzögert lesen, färbt das Umschalten des Attributs jede Komponente neu ein, ohne React neu zu rendern. Siehe [Theming](/components/theming) für die eingebauten Themes, das Skelett für ein eigenes Theme und `HxThemeContext`.

---

## Stolperfallen

- Verwende kein `!important`; die Cascade-Layer gibt deinen ungeschichteten Regeln bereits Vorrang.
- Verlasse dich nicht auf die interne DOM-Struktur (Klassen, Verschachtelungstiefe); ziele auf Datenattribute.
- Die Kurzschreibweisen `paddingY` / `marginY` werden verdeckt, wenn eine Komponente eigene obere/untere Standardwerte deklariert — verwende bei `HxBox` `paddingT` plus `paddingB`.
- Theme-Token-Dateien überschreiben nur Werte; wenn eine Komponente ein Literal außerhalb von `variables/` hardcodiert, kann das Theme es nicht erreichen. Melde solche Lecks, statt sie pro Theme zu flicken.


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
