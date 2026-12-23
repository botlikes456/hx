# @hxbl/components

HX ist eine leichtgewichtige, designsystem-getriebene React-Komponentenbibliothek für Unternehmensanwendungen, zusammen mit der reaktiven Datenschicht, auf der sie aufbaut. Dieser Bereich dokumentiert `@hxbl/components`; die Datenschicht lebt unter [`@hxbl/data`](/data/overview).

## Pakete

| Paket | Beschreibung |
|---|---|
| [`@hxbl/data`](/data/overview) | Proxy-basiertes reaktives Datenmodell mit pfadadressierten Änderungs-Events und ohne Laufzeitabhängigkeiten |
| [`@hxbl/components`](/components/overview) | React-Komponentenbibliothek: Formularsteuerelemente, Layout, Overlays, Tabelle, Tabs, Upload und ein Datetime-Picker mit mehreren Kalendern |
| [`@hxbl/page`](/page/overview) | Lesbare, baumförmige Seiten-DSL zum Bauen von HX-Seiten aus reinen Daten |

## Schnellstart

```bash
pnpm add @hxbl/components
```

```tsx
// Import the stylesheet first, so application styles can override it.
import '@hxbl/components/hx-components.css';
import { HxButton, HxInput, HxFlex } from '@hxbl/components';
import { reactive } from '@hxbl/data';

const form = reactive({ username: '', password: '' });

<HxFlex direction="dir-y" gapY="md" paddingX="lg">
  <HxInput $model={form} $field="username" placeholder="Username" />
  <HxInput $model={form} $field="password" type="password" />
  <HxButton text="Login" onClick={() => login(form)} />
</HxFlex>
```

Eingebaute Labels (Dialog-Buttons, Upload-Nachrichten, Platzhalter) sind i18n-Schlüssel. Die Bibliothek installiert kein Standard-Sprachpaket: Installiere eines vor dem Rendern, z. B. `StdHxLanguages.install('en', HxI18NDefaults)`. Siehe [I18n](/components/i18n).

## Komponentenindex

| Komponente | Seite | Beschreibung |
|-----------|------|-------------|
| **Formular** | | |
| Button | [→](/components/button) | Aktionsauslöser mit Farb-/Variantensystem |
| Input | [→](/components/input) | Text-/Passwort-Eingabefeld mit Präfix/Suffix |
| FormatInput | [→](/components/format-input) | Formatiertes Zahlen-/Datums-/Uhrzeit-Eingabefeld |
| Textarea | [→](/components/textarea) | Mehrzeiliger Text mit automatischem Wachstum |
| Checkbox | [→](/components/checkbox) | Einzelne Checkbox mit Wertpaar |
| Radio | [→](/components/radio) | Einzelnes Radio mit Abwahlunterstützung |
| MCheckbox | [→](/components/mcheckbox) | Mehrfach-Checkbox-Gruppe |
| MRadio | [→](/components/mradio) | Radio-Button-Gruppe |
| Select | [→](/components/select) | Dropdown mit Filter/Sortierung/Leeren |
| MSelect | [→](/components/mselect) | Mehrfachauswahl-Dropdown mit entfernbaren Badges |
| DateTimePicker | [→](/components/date-time-picker) | Datums-/Uhrzeit-Picker mit Kalender-Popup und Multi-Kalender-Unterstützung |
| Upload | [→](/components/upload) | Datei-Upload mit Fortschrittsverfolgung |
| Table | [→](/components/table) | Datenraster mit Sortierung, Filterung, Auswahl |
| WithLabel | [→](/components/with-label) | Label-Zeilen-HOC für jede Komponente |
| **Layout** | | |
| Box | [→](/components/box) | Container mit Rahmen/Padding |
| Flex | [→](/components/flex) | Flexbox mit Richtung/Ausrichtung/Abstand |
| Grid | [→](/components/grid) | CSS Grid mit 12/15/16 Spalten |
| Separator | [→](/components/separator) | Horizontale/vertikale Trennlinie |
| PenetrableBasic | [→](/components/penetrable-basic) | Semantische HTML-Wrapper (HxDiv, HxH1, ...) |
| **Anzeige** | | |
| Badge | [→](/components/badge) | Status-Pille/Tag |
| Label | [→](/components/label) | Gestalteter Text mit Hover-/Aktiv-Zuständen |
| Options Label | [→](/components/options-label) | Gebundene Werte zu Options-Labels auflösen |
| Callout | [→](/components/callout) | Inline-Alert-Nachricht |
| Icons | [→](/components/icons) | 62 SVG-Icon-Komponenten |
| **Overlay** | | |
| Overlay | [→](/components/overlay) | Portal-basiertes Modal-/Drawer-/Toast-System |
| Alert | [→](/components/alert) | Modaler Alert-Dialog |
| Toast | [→](/components/toast) | Nicht-blockierende Benachrichtigung |
| Popup | [→](/components/popup) | Verankertes Popup-Overlay |
| Actions | [→](/components/actions) | Dropdown-Aktionsmenü |
| **Struktur** | | |
| Tabs | [→](/components/tabs) | Tab-Inhalte mit Kopfzeilennavigation |
| Panel | [→](/components/panel) | Einklappbares Panel mit Kopfzeile |
| Pagination | [→](/components/pagination) | Seitennavigation mit Größenauswahl |
| ButtonBar | [→](/components/button-bar) | Horizontale Button-Gruppierung |
| **Validierung** | | |
| WithCheck | [→](/components/with-check) | Validierungs-HOC + vorgefertigte Varianten |
| **Gemeinsam** | | |
| Common | [→](/components/common) | Globale Konfiguration, Styling-Konvention, Event-Durchreichung |
| Design | [→](/components/design) | Code-Design-Philosophie der Komponenten und ihre Vorteile |
| Styling | [→](/components/styling) | Tokens, Slots und datenattributgesteuertes CSS |
| Theming | [→](/components/theming) | Theme-Umschaltung und benutzerdefinierte Paletten |
| I18n | [→](/components/i18n) | Internationalisierungssystem & eingebaute Schlüssel |
| Data Attributes | [→](/components/data-attributes) | Alle `data-hx-*`-Attribute pro Komponente |
| Hooks | [→](/components/hooks) | useHxPopup, usePopupVisibleRef, gemeinsame interne Hooks |
| Utilities | [→](/components/utilities) | readPaginationData, parseFileName, Datumslokalisierung, ... |
| Tooltip | [→](/components/tooltip) | Die gemeinsame `tooltip`-Prop und der Tooltip-Kontext |

## Architektur

- **Reaktive Bindung** — `$model` + `$field`-Muster über `ERO.getValue()`/`ERO.setValue()`. `$model` wird automatisch an Kinder weitergegeben.
- **Design-Tokens** — Styling über `data-*`-Attribute (`data-hx-button`, `data-hx-color`). Kein CSS-in-JS.
- **Globale Konfiguration** — Jede Komponentengruppe stellt `configHx*()` für Standardwerte bereit, gelesen zur Renderzeit.
- **Event-basiert** — Popups, Overlays, Tabs und Uploads verwenden internen `EventEmitter` für die Kommunikation zwischen Komponenten.

## Lizenz

Nichtkommerzielle Nutzung ist unter MIT-Bedingungen lizenziert. Kommerzielle Nutzung erfordert eine kostenlose Registrierung und Zertifizierung. Jedes kommerzielle Projekt muss separat registriert werden. Siehe [LICENSE](https://github.com/botlikes456/hx/blob/main/LICENSE).

Um dich zu registrieren, kannst du entweder:

- **WeChat (schneller)**: Suche nach dem Account `bradwoo8621` und schreibe „request for HXBL“ in die Freundschaftsanfrage.
- **GitHub-Issue**: Öffne ein Issue unter [https://github.com/botlikes456/hx/issues](https://github.com/botlikes456/hx/issues). Issues werden von Zeit zu Zeit geprüft, daher ist der WeChat-Weg meist schneller.

Kontakt für kommerzielle Lizenzierung: [bradwoo8621](https://github.com/bradwoo8621).
