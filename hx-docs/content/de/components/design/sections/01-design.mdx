# Komponenten-Design

Diese Seite behandelt, wie `@hxbl/components` **als Code entworfen** ist — die wiederkehrenden Muster hinter jeder Komponente — und welche Vorteile diese Muster bringen. Es geht nicht um visuelles Design (siehe [Allgemeine Konzepte](/components/common) für Styling-Tokens und die [Data-Attributes](/components/data-attributes)-Referenz). Wenn du die neun Ideen unten gesehen hast, fühlen sich die ~35 Komponenten wie ein System an statt wie ein Haufen Widgets.

---

## 1. Zusammensetzbare Prop-Typen — eine API, überall

Komponenten definieren dasselbe Konzept nie zweimal. Eine kleine Menge gemeinsamer Schnittstellen wird in `src/types/` zusammengesetzt:

- `HxStdProps` = `$visible` + Change-Props; `HxEditProps` ergänzt `$disabled`; `HxEditSingleFieldProps` ergänzt `$model`/`$field`.
- Komponenten, die nur *eventuell* ein Modell tragen, verwenden `HxComponentMightHaveDataProps` (optionales `$model`) oder `HxComponentMightHaveDataSingleFieldProps` (optionales `$model` + `$field`), statt die Props inline zu deklarieren; Layout-Container (box/flex/grid/panel/tabs), label, button, separator, actions und die Tooltip-/Toast-Durchreichungs-Props setzen alle diese zusammen.
- `HxCommonProps<ExDAT, T>` bündelt die Breiten-/Höhen-, Padding-/Margin-, Rahmen-, Flex-Zell- und Grid-Zell-Props **plus** eine typisierte Indexsignatur für `data-hx-*`-Durchreichung. Jede Komponente deklariert in einer `Excluded…DataAttrNames`-Vereinigung, welche `data-hx-*`-Attribute sie besitzt, und übergibt sie als `ExDAT`, sodass die Attribute, die sie selbst schreibt, nicht Teil ihrer öffentlichen Props sind.
- Größen verwenden strikte Token-Vereinigungen (`HxColor`, `HxSize`, `HxPadding`, `HxBorderRadius`, …), die 1:1 auf Design-Tokens abbilden. Rohe CSS-Längen gehen über `style`, nicht über diese Props.

**Vorteil — einmal lernen, überall verwenden.** `color`, `variant`, `paddingX`, `border`, `$visible`, `$disabled` bedeuten bei jeder Komponente dasselbe. Teams hören auf, Prop-Tabellen erneut zu lesen, und fangen an, APIs vorherzusagen. Überschreibungen und Ergänzungen landen in der typisierten `data-hx-*`-Indexsignatur, sodass Komponenten offen für Erweiterungen bleiben, ohne ihre eigene Prop-Oberfläche zu verbreitern.

## 2. Styling über Datenattribute — kein CSS-in-JS

Komponenten rendern einfaches DOM und schreiben `data-hx-*`-Attribute als ihre Styling-/Zustandsoberfläche:

```html
<button data-hx-button data-hx-color="danger" data-hx-button-variant="solid" data-hx-disabled="">Delete</button>
```

- Der **Typmarker der Komponente** (`data-hx-button`, `data-hx-label`, …) sitzt immer am Wurzelelement — ein stabiler Selektor, an dem das CSS jede Regel festmacht.
- Zustand (Hover, Aktiv, Fokus, Deaktiviert, Geprüft, …) ist ebenfalls ein Attribut, sodass **CSS nativ auf Zustände reagiert** — kein JavaScript-Klassenjonglieren, kein Inline-Style-Diffing.
- Die Zuordnung von Props zu Attributen ist in einem `HxDataPropToAttrValueComputer` pro Komponente zentralisiert (siehe [Dienstprogramme](/components/utilities)); `DOMUtils.exposePropsToDOM()` führt den Computer aus, **entfernt die verbrauchten Props** (`trimOffKeys`), sodass sie nie ins DOM gelangen, und verteilt dann den Rest. Attributwerte dürfen Funktionen von `($model, context)` sein und werden normalisiert (`true` → `''`, `false`/`null` → Attribut fehlt).

**Vorteil — Styling ohne JS.** Es gibt keine CSS-in-JS-Laufzeit im Bundle, kein Style-Tag-Diffing bei jeder Zustandsänderung und kein Spezifitätsraten im Anwendungscode: Konsumenten zielen direkt auf `[data-hx-button][data-hx-color="danger"]`. Weil der Zustand im Attribut lebt, deckt dieselbe CSS-Regel sowohl Maus- als auch Tastaturfokus ab.

## 3. Slot-Variablen + Cascade-Layer — überschreiben ohne Kampf

Jedes Element in den hx-Bäumen leitet sein Styling aus **Slot-Custom-Properties** ab (`--hx-*-this` / `--hx-*-this-default`):

- Gemeinsame Regeln in `src/styles/common/` konsumieren die Slots; Module pro Komponente in `src/styles/components/<name>/` liefern die Slot-Standardwerte.
- Um einen Aspekt einer Komponente zu überschreiben, setzt du **einen Slot** (`--hx-button-font-family`, `--hx-bg-color-this-default`, …), statt Interna umzugestalten.

Alle hx-Stylesheets werden in die Cascade-Layer `hx` importiert (`@layer hx`). Ungeschichtetes Anwendungs-CSS **gewinnt daher immer gegen hx-Regeln, unabhängig von der Spezifität** — kein `!important`, keine `:where()`-Akrobatik (siehe [Allgemein](/components/common#cascade-layer)).

**Vorteil — Konsumenten gewinnen standardmäßig.** Eine einzeilige ungeschichtete Regel ändert das Aussehen einer ganzen Komponente. Das verhindert außerdem, dass die Bibliothek gegen den Host kämpft: Dein Markup, dein Theme, dein letztes Wort.

## 4. Design-Tokens als einzige Skala

Alle Abstände, Größen, Farben und Typografie stammen aus Token-Modulen pro Kategorie in `src/styles/variables/` (siehe [Allgemein](/components/common#styling-convention)). Weil Prop-Vereinigungen direkt auf Tokens abbilden, sind `paddingX="md"` und `--hx-padding-x-…` dieselbe Sprache.

**Vorteil — ein konsistenter Rhythmus und ein Umschalten fürs Theming.** Neu-Gestalten ist ein Token-Tausch, kein Feldzug Komponente für Komponente, und Komponenten können nie in Ad-hoc-Pixelwerte abdriftet.

## 5. Reaktive Bindung — `$model` / `$field`

Formularfähige Komponenten binden Lesen/Schreiben über das reaktive `ERO`-System, und `$model` **wird automatisch an Kinder weitergegeben** (`DOMUtils.interposeToChildren()`), sodass du es einmal am Top-Level-Container setzt. `$visible` / `$disabled` / `$readonly` akzeptieren einen Boolean, eine Funktion (ausgewertet beim Mounten / erneuten Rendern des Parents) oder einen `{on, handle}`-Monitor, der erneut läuft, wenn sich der beobachtete Pfad ändert; durchgereichte Event-Handler erhalten `(event, model, context)`.

Wenn das `$field` eines Containers zu `null`/`undefined` aufgelöst wird, schreibt `resolveChildModel` während des Renderns `{}` in diesen Slot, damit Kinder ein beschreibbares Modell erhalten. Der Schreibvorgang ist still (`mute-all`), weil er während des Renderns stattfindet.

```ts
const form = reactive<{profile: {name?: string} | null}>({profile: null});
```

```tsx
<HxPanel $model={form} $field="profile">
    <HxInput $field="name"/>
</HxPanel>
```

Der erste Render verwandelt `form.profile` in `{}`; Tippen schreibt `form.profile.name`. Für das Materialisieren wird kein Änderungs-Event ausgelöst. Das Leeren des Slots (`ERO.setValue(form, 'profile', null)`) materialisiert ihn beim nächsten Render erneut.

Nur Objekte werden materialisiert — ein numerischer Schlüssel ist zur Laufzeit ein String, sodass `[]` nicht abgeleitet werden kann. `resolveChildModel` ist daher nur für Objekte gedacht: Aktuelle Hx-Komponenten geben nur Objekt-`$model`s weiter, während Blattkomponenten wie `HxMCheckbox` Array-**Werte** direkt binden. Container und Drittanbieter-Komponenten dürfen es nicht für einen Array-Slot verwenden; es würde `{}` erzeugen. `HxObject` lehnt Arrays außerdem auf Typebene als `$model` ab.

**Vorteil — kein Prop-Drilling, keine Plumbing für abgeleiteten Zustand.** Ein großes Formular deklariert sein `$model` einmal; Unterfelder erledigen ihr eigenes `$field`. Sichtbarkeit/Deaktivierung, die von Daten abhängt, wird als `{on, handle}`-Monitor ausgedrückt, nicht als Ad-hoc-`useEffect`-Zustandssynchronisierung.

## 6. Globale Konfiguration, zur Renderzeit gelesen

Jede Komponentengruppe stellt eine `configHx*()`-Funktion bereit. Standards leben auf Modulebene und werden **zur Renderzeit gelesen** (nicht in Closures eingefangen), sodass die Konfiguration global und sofort gilt; eine ausdrückliche Prop gewinnt immer.

**Vorteil — Bibliotheks-Standardwerte, App-Überschreibungen, null Migrationsschmerz.** Du kannst dieselben Komponenten-Standardwerte an jeden Konsumenten ausliefern, und ein Konsument kann trotzdem eine einzelne Instanz abstimmen, ohne die Konfiguration anzufassen.

## 7. Provider-beschränkter Event-Bus

Popups, select, datetime-picker, actions und upload kommunizieren über ihren internen Baum über `EventEmitter`-Instanzen, die auf einen Provider beschränkt sind (die `EvtHx*`-Kanalnamen), statt den Zustand in eine gemeinsame Wurzel zu heben oder Prop-Callbacks durch jede Schicht zu zwingen.

**Vorteil — entkoppelte Interna, selektives Neu-Rendern.** Ein offenes Popup kann Fokus-/Hover-/Auswahl-Events an sein Kind pushen, ohne den gesamten Seitenbaum neu zu rendern; der Parent bleibt ruhig, weil sich global nichts geändert hat.

## 8. Sicher einbettbare Resets

Die Bibliothek setzt nur das zurück, was sie besitzt: `box-sizing` und `position: relative` gelten nur innerhalb der `[data-hx-root]`-/`[data-hx-portal-root]`-Teilbäume, und der Reset von `html`/`body` ist optional über `data-hx-reset-styles` (siehe [Allgemein](/components/common#global-reset)).

**Vorteil — Drop-in, ohne die Host-Seite zu brechen.** Das Einbetten von hx-Komponenten in eine bestehende App kann das Box-Modell des Hosts nicht überschreiben, und die Cascade-Layer verhindert, dass hx-Styles die der App überstimmen.

## 9. Tastatur und Zeiger teilen sich einen Zustand

Fokussierbare Popups steuern das Raster mit einer einzigen Hervorhebung: Der echte Fokus lebt am Container, Zellen sind visuelle Marken, und Maus-Hover speist dieselbe Hervorhebung (Hover-Follow). Siehe [DateTimePicker](/components/date-time-picker#keyboard-navigation).

**Vorteil — Barrierefreiheitsparität fast zum Nulltarif.** Der Tastaturpfad und der Mauspfad können nicht auseinanderlaufen, weil sie derselbe Zustand sind.

---

## Kompromisse

- **CSS ist Teil der API.** Theming und Überschreiben erfordern das Schreiben von CSS gegen Attributselektoren; es gibt keine JS-freundliche `sx`-Prop als Rückfalloption.
- **Attribute im DOM.** Die `data-hx-*`-Oberfläche ist in den Devtools sichtbar und fügt ein paar Bytes pro Element hinzu — der Preis dafür, Styling in reinem CSS zu halten.
- **Disziplin, Selektoren beschränkt zu halten.** Es funktioniert nur, weil Komponenten sich darauf verständigen, ihren Typmarker an der Wurzel zu schreiben und ihre eigenen Attribute in der Ausschlussliste zu registrieren; eine Komponente, die diesen Vertrag bricht, leckt still Styling-Macken.

Zusammen sind dies die Eigenschaften, die sich über die Lebensdauer einer Bibliothek vervielfachen: **Konsistenz durch Konstruktion, Theming durch Tokens, Überschreiben durch reines CSS, Bindung durch ein einziges Modell und Interna, die nur neu rendern, was sich geändert hat.**
