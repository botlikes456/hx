# KI-Vokabular

**KI-Agenten: Lies `@hxbl/page/ai/vocabulary.json` (installiert unter
`node_modules/@hxbl/page/dist/ai/{vocabulary,patterns,reference,page-examples,api}.json`), bevor du Seiten-Code
schreibst, prüfst oder korrigierst, und befolge die Workflow-Checkliste in der
`AGENTS.md` des Pakets.** Wenn die KI-Anleitung aktiviert ist, protokolliert
die Laufzeit bei jeder Validierung oder jedem Rendern eine Hinweismeldung, die
auf das Vokabular zurückverweist.

Das Seitenvokabular wird als reines JSON-Asset mitgeliefert:

```
@hxbl/page/ai/vocabulary.json
@hxbl/page/ai/patterns.json
@hxbl/page/ai/reference.json
@hxbl/page/ai/page-examples.json
@hxbl/page/ai/api.json
```

Es ist verfügbar, ohne die Bibliothek auszuführen und ohne auf Laufzeit-Exporte angewiesen zu sein. Das JSON ist das einzige KI-Artefakt: Nichts am Vokabular wird zur Laufzeit exportiert.

## Aufbau des Manifests

| Feld | Inhalt |
| --- | --- |
| `version` | Paketversion, die das Manifest erzeugt hat. |
| `description` | Zusammenfassung der DSL in einem Absatz. |
| `guide` | Wie man die Datei liest: Baumregeln, Knotenschreibweise, DOM-Gruppen und Tooltip, Elementbehandlung, Typ-Lookup, Anwendbarkeit gemeinsamer Props, Standardwert-Auslassung, Overlay-Vorlagen und das `patterns`-Array. |
| `example` | Ein vollständiger, gültiger Seitenausdruck. |
| `nodes` | Ein Eintrag pro Knotentyp in Registrierungsreihenfolge. |
| `wrap_nodes` | Seitenebene Wrapper (`page.flex`, `page.grid`) und ihre Fabriken. |
| `types` | Gemeinsame Typnamen (`HxGap`, `HxColor`, `HxGridColumns`, ...) mit ihren zulässigen Werten. |
| `bases` | Pro gerendertem Elementtyp: durchgereichte `attrs`-Namen und `events`-Handler-Namen. |
| `files` | Pointers, counts and `how_to_use` instructions for `patterns.json`, `reference.json`, `page-examples.json` and `api.json`. |
| `catalog` | Katalogzeilen der Knoten (`area`, `node`, `role`). |
| `composition` | Reine Kompositions-Exporte und ihre Rollen. |
| `shared_fields` | Shared field definitions stored once and referenced by field name from `nodes[].fields`. |
| `page-examples.json` | Vier vollständige Seitenbeispiele `design`-JSON -> `dsl` (list, detail/edit, create form, dashboard). |
| `skill_materialization` | Anleitung, Muster/Referenzen in Skills des Host-Projekts zu materialisieren. |

Jeder Eintrag in `nodes` hat:

- `type` — den `$nodeType`-Diskriminator (`$hx-flex`, `$hx-button`, `hxc`, `rc`, ...).
- `description` — die Rolle des Knotens in einem Satz.
- `element` — Schlüssel in `bases`, der die Attribute und Events des gerenderten Elements benennt; Knoten, die beliebige Komponenten rendern (wie `rc`), lassen es weg und dokumentieren ihre eigenen Felder.
- `fields` — die Feldliste des Knotens. Jedes Feld trägt genau eines von `required: true` oder `optional: true`, plus `type`, optional `values` (erlaubte Literalwerte), `default`, `defaultConfig` und `description`.
- `authoring` — wie der Knoten im Code verfasst wird:
  - `factories` — Konstruktor-/Fabriknamen (`flex`, `flex.horizontal`, `callout.info`, ...).
  - `call` — Aufrufkonvention und erforderliche Argumente.
  - `notes` — Variantenregeln und Komponentennuancen.
  - `wraps` — Name des `wrap_nodes`-Eintrags, der für diesen Knoten gilt, falls vorhanden.
  - `examples` — derselbe Knoten vom minimalen Aufruf bis zum vollständig geladenen, in Reihenfolge.

Felder ohne aufgeführtes `type` verwenden den durch `type` beschriebenen String; wenn `type` mit einem Schlüssel unter `types` übereinstimmt, listet dieser Eintrag die erlaubten Werte auf. Ein `default` ist der Wert, der verwendet wird, wenn das Feld weggelassen wird, und `defaultConfig` nennt den `configHx*`-/`HxSettings`-Eintrag, der diesen Standard überschreiben kann. Lasse Felder weg, deren effektiver Wert dem Standard entspricht.

## Leseregeln

Zentrale Regeln im `guide`-Feld:

- Eine Seite ist ein Wurzelknoten: `$hx-flex` oder `$hx-grid`. Knoten sind Objekte mit `$nodeType` und den unter `nodes` aufgelisteten Feldern; Children verschachteln sich über `$children` und werden immer zuletzt geschrieben. Container sind `flex`, `grid`, `box`, `panel`, `basic`, `overlay`, `dialog` und `drawer`; `tabs` und `table` tragen verschachtelten Seiteninhalt stattdessen in ihren Feldern.
- Konstruktoren nehmen zuerst die Parent-Optionen und zuletzt die Children; jeder Teil kann weggelassen werden, wo dies gültig ist. Content-first-Fabriken behalten ihre Feldreihenfolge (`button(text, options?)`, `basic(tag, options?, children?)`, `input.number(pattern, options)`). Reine JSON-Knoten verwenden `$nodeType` und `$children`, niemals `type`/`children`.
- Inhaltswerte in `$children` und in Inhalts-Slots akzeptieren nicht leere Strings, Zahlen, React-Elemente, Seitenknoten oder Arrays; leere Strings, `null`, Booleans und einfache Objekte werden abgelehnt. React-Elemente werden unverändert durchgereicht und nicht übersetzt oder serialisiert. Inhaltsknoten in Tabellenzellen erhalten die Zeile als `$model`, während Titel-Knoten in Tabellenköpfen/-sortierung/-filterung das Tabellenmodell nicht erben.
- Styling- und Layout-Erweiterung: nur Token-Props (Padding/Margin 4/8/12/16/20px, gapX 8/16/24/32/40px, gapY 4/8/12/16/20px, Grid-Spalten 12/15/16); `paddingY` wird auf flex/grid/box überschattet (verwende `paddingT`+`paddingB`); exakte Werte verwenden `$style`-Slots (`--hx-padding-*-this`, `--hx-cell-gap-*-this`, `--hx-margin-*-this`) oder ungeschichtetes CSS; numerische Margins -10..10px über `$attrs` `data-hx-margin-t/r/b/l`; Grid-Platzierung ist 1-basiert 1..16 auf direkten HxGrid-Kindern mit ausdrücklichem `gridColumnSpan`.
- Host-Integration: Das `api.json`-Referenzthema deckt den HxRoot-/Provider-Stack, `HxSettings`/`configHx*`, exportierte Hooks, Hilfsfunktionen, Kalender-Provider-Plugins und Tabellenauswahl-Komponenten ab; verlasse dich nicht auf externe Doku oder Quellcode.
- End-to-End-Lieferung: Befolge `spec-or-chat-to-page-delivery-workflow` (Zielgruppe kalibrieren -> mit Standardwerten klären -> Design-JSON -> implementieren -> validieren -> visuell prüfen -> mit Annahmen ausliefern).
- Komponenten-Props stehen auf der obersten Ebene. `$attrs`, `$style`, `$events` und `$tooltip` bleiben getrennt. `$attrs` akzeptiert ein Objekt (einschließlich reaktiver `data-*`-Funktionen und des `emptyValued`-Arrays) oder ein String-Array von Flag-Namen für leere Strings; die verfügbaren Attribut- und Event-Namen stammen aus `bases[element]`. Komponenten erzeugen ihre eigenen `data-hx-*`-Attribute; diese werden intern verwaltet und dürfen nicht über `$attrs` geschrieben werden.
- `$`-präfixierte Felder binden an das reaktive Modell: `$model` ist das Objekt, `$field` der Pfad; `$visible`, `$disabled` und `$readonly` akzeptieren Boolean-, Funktions- und Monitor-Formen; `$change` akzeptiert Regeln, die `'repaint'` zurückgeben; `$check` ist eine Validierungsregel mit `on`, `handle` und optionalen `scopes`; `$label`/`$labelTooltip`/`$labelBox` rendern über `HxWithLabel`.
- `$model` wird durch `flex`-, `grid`-, `box`-, `panel`-, `tabs`- und `basic`-Container weitergegeben (wobei zuerst das eigene `$field` des Containers aufgelöst wird); nachfolgende Knoten können `$model` weglassen. Ein ausdrückliches `$model` am Kind überschreibt die Vererbung. Overlay-Inhalte erhalten das Modell, das an `context.overlay.show(id, model)` übergeben wurde.
- Gemeinsame Props werden selektiv pro Knoten angewendet. Prüfe die eigenen `fields` des Knotens; geh nicht davon aus, dass eine gemeinsame Prop an jedem Knoten existiert.
- Overlay-Knoten sind Vorlagen, die über eine eindeutige `id` registriert werden. Benannte Handle-Kurzformen verwenden den Methodennamen als ID (`dialog.edit(...)`, `alert.question.deleteConfirm(...)`, `toast.info.infoToast(...)`); direkte Preset-Aufrufe erfordern eine ausdrückliche `id`. Auslösen mit `context.overlay.show(id, model)`; ausblenden mit `context.overlay.hide(instanceHandle, callback?)` oder `findClosestHxOverlayInstance(context)?.hide(...)` innerhalb des Overlay-Inhalts.
- Event-Handler und `$`-Prop-Funktionen sind Code, kein JSON. Handler erhalten `(event, model, context)`.
- Szenariospezifische Stile sind optionale `data-hx-*`-Hooks, die über `$attrs` übergeben werden (zum Beispiel `data-hx-label-input-embed` mit `data-hx-label-input-prefix`/`-suffix` und `data-hx-label-svg-icon`); siehe das Muster `scenario-specific-style-hooks`.
- Laufzeit: Importiere `@hxbl/components/hx-components.css` einmal im App-Einstiegspunkt. `validatePage(tree)` liefert einen Collector; rufe `.result()` auf, um `{valid, errors}` zu erhalten. `renderRoot` hüllt in `HxRoot`, `renderPage` rendert ohne es, und ungültige Bäume liefern ein `<pre>`-Fehlerelement. Die Validierung und die KI-Hinweiskonsolenmeldung `[hx-page]` sind in der Entwicklung aktiv und in der Produktion aus und können mit `configHxPageValidation({enabled})` / `configHxPageAiGuidance({enabled})` überschrieben werden (`enabled: undefined` stellt den Standard wieder her); siehe das Referenzthema `runtime`.
- Erfinde keine Felder, die nicht aufgelistet sind. Erstelle Knoten im Code mit einer der `authoring.factories` nach `authoring.call`; als reines JSON gib Knotenobjekte direkt mit `$nodeType` aus.

## Empfohlene Muster

`patterns` listet native HX-Fähigkeiten mit konkreten Beispielen auf. Die Einträge sind:

| Muster | Wann verwenden |
| --- | --- |
| `reactive-model-and-inherited-binding` | Formulare oder bearbeitbare Seiten bauen, die reaktive Anwendungsdaten lesen und schreiben. |
| `native-check-validation-and-label-wrapper` | Ein Formularfeld braucht ein Label, eine Pflichtfeld-Markierung/einen Tooltip und Inline-Validierungsmeldungen. |
| `form-value-conversion-and-commit` | Gespeicherte Modellwerte haben eine andere Form als angezeigte Steuerwerte, oder Steuerelemente brauchen eigenes Commit-Timing. |
| `form-submit-and-check-dispatch` | Ein Formular absenden, ein Overlay speichern oder einen begrenzten Validierungslauf nach dem Binden von Feldern mit $check ausführen. |
| `reactive-visibility-disabled-readonly` | Felder, Abschnitte oder Aktionen hängen von anderen Modellwerten ab, ohne Komponenten neu zu mounten. |
| `native-tooltip-and-label-tooltip` | Ein Steuerelement oder eine Anmerkung beim Hover erklären. |
| `overlay-templates-and-context` | Dialoge, Drawer, Bestätigungen, Alerts oder Toasts anzeigen. |
| `data-table-with-criteria` | Listen mit Sortierung, Filterung, Fuzzy-Suche, Pagination oder Fußzeilen-Aktionen rendern. |
| `table-nested-and-group-rows` | Eine Tabelle braucht aufklappbare Detailzeilen unter Datenzeilen, Zusammenfassungs-/Gruppenzeilen oder fixierte Spalten. |
| `table-inline-add-and-bulk-removal` | Eine Tabelle braucht Inline-Zeilenerstellung oder eingebaute Massenentfernung mit Auswahl-Checkboxen. |
| `dynamic-option-controls` | Select, Multi-Select, gruppierte Checkbox/Radio oder schreibgeschütztes Options-Label braucht statische, asynchrone oder abhängige Optionen. |
| `layout-containers-and-model-propagation` | Karten, Seitenabschnitte, Grids oder tab-basierte Formulare komponieren. |
| `native-dom-groups-and-events` | Ein Knoten braucht HTML-Attribute, Inline-CSS, DOM-Event-Handler oder reaktive data-*-Attribute. |
| `content-slots-and-react-nodes` | Children, Labels, Tabellenzellen, Tabs, Optionen, Tooltips oder Fußzeileninhalt mit reinem Text, Zahlen, React-Elementen oder verschachtelten Seitenknoten füllen. |
| `scenario-specific-style-hooks` | Ein Eingabefeld braucht eingebettete Präfix-/Suffix-Labels oder -Icons oder einen anderen szenariospezifischen data-hx-*-Visuellstil. |
| `upload-format-and-datetime-fields` | Dateien, formatierte Zahlen/Ganzzahlen/Datetimes oder Kalenderwerte erfassen. |
| `grid-layout-containers` | Entscheiden, wie Kinder in gridbasierten Containern platziert werden (HxGrid, Panel-Body, Tab-Body, Tabelle und die Nicht-Grid-Container). |
| `grid-column-span-defaults` | Kinder in einem Grid, einem Panel-Body, einem Tabs-Body oder der Grid-Wurzel der Seite platzieren. |
| `layout-spacing-and-extension` | Margin-/Padding-/Gap-Werte wählen, exakte Abstände überschreiben oder das Preset-Token-/Slot-System erweitern, ohne das Layout zu brechen. |
| `grid-rows-columns-and-cell-placement` | Zellen auf bestimmte Grid-Zeilen/-Spalten platzieren, Zeilen überspannen oder Layout-Zeilen/-Spalten korrigieren, die kollabieren oder überlaufen. |
| `plain-text-props-not-label-nodes` | Statischen Text an Komponenten-Props übergeben, die Seiteninhalt akzeptieren, oder Panel-/Tabs-Kopfzeilen, Platzhalter, Meldungen und Tabellen-/Pagination-Schlüssel setzen. |
| `table-row-actions-and-row-height` | Aktionen oder Buttons in Tabellen-Body-Zellen platzieren, benutzerdefinierten Fußzeileninhalt verwenden oder höhere Tabellenzeilen wollen. |
| `tabs-header-plain-text` | Tab-Kopfzeilen definieren, besonders mit Icons oder benutzerdefinierten Labels. |
| `reactive-model-reads-and-repaint` | Ein reaktives Modell aus Event-Handlern mutieren, Flags umschalten, die andere Felder beeinflussen, oder einen abgeleiteten Wert aus einem Modellfeld anzeigen. |
| `explicit-vertical-padding` | Vertikales Padding oder vertikalen Abstand zu einem flex-/grid-/box-/panel-/actions-Container oder einem anderen HX-Knoten hinzufügen. |
| `actions-popup-width` | Ein Aktions-Dropdown als eigenständiges Kind eines Block-Containers (box, Panel-Body-Block, Seiten-Block-Flow) statt in einer Flex-Zeile verwenden. |
| `page-visual-composition` | Eine realistische Seite oder Showcase komponieren, sodass sie wie ein Produktbildschirm statt wie ein Komponenten-Testharness aussieht. |
| `layout-tokens-and-component-metrics` | Standardgrößen, Abstände, Paddings, Zeilen-/Kopfzeilenhöhen, Popup-Breiten und Ausrichtung für echte Seiten wählen. |
| `ero-model-path-and-array-gotchas` | ERO-reaktive Modelle binden und mutieren, Änderungen abonnieren und mit Arrays oder verschachtelten Pfaden arbeiten. |
| `page-initializer-and-states` | Eine Seite bootstrappen, die vor dem Rendern Autorisierung, Seitenparameter oder ein asynchrones Modell braucht, und Lade-/Fehlerzustände an der Seitengrenze behandeln. |
| `runtime-validation-and-render-config` | Einen generierten Baum validieren, eine Seite in einer App mounten oder Seitenvalidierung und KI-Anleitung in Entwicklung oder Produktion umschalten. |
| `host-settings-and-extension-apis` | HX-Standardwerte global konfigurieren, die Host-App mit HxRoot umhüllen oder Host-React-Komponenten/benutzerdefinierte Knoten mit exportierten Hooks und Hilfsfunktionen bauen. |
| `panel-layout-and-collapse` | Einklappbare Abschnitte oder kartenähnliche Container mit HxPanel bauen. |
| `tabs-layout-and-body-container` | Tab-Seiten komponieren und Größe sowie Layout von Tab-Kopfzeile/-Body steuern. |
| `table-layout-metrics-and-columns` | Tabellenabmessungen, Spaltenbreiten, Scrollen, Kopfzeilen, Zeilenindex oder Fußzeilenlayout abstimmen. |
| `form-control-sizing-and-commit` | Formulare anordnen und Größe, Platzhalter und Commit-Timing von input/select/date-time/checkbox/radio abstimmen. |
| `overlay-and-popup-sizing` | Dialoge, Drawer, Alerts, Toasts, Aktions-/Select-Popups und Tooltips dimensionieren und den Overlay-Fokus behandeln. |
| `keyboard-and-focus-behavior` | Formulare, Menüs, Tabs, Pagination oder Overlays mit vorhersehbarem Tastatur- und Fokusverhalten gestalten. |
| `upload-io-and-validation` | Datei-Upload-Steuerelemente mit Validierung, Fortschritt, Wiederholung und Vorschau bauen. |
| `date-time-formats-and-calendars` | Datums-, Uhrzeit- oder Datetime-Felder mit Formaten, lokalen Kalendern oder Validierung bauen. |
| `styling-tokens-slots-and-rtl` | Komponentenoptik überschreiben, Tokens verwenden oder RTL-/theme-bewusste Seiten bauen. |
| `enterprise-page-shell-and-breadcrumbs` | Eine interne Unternehmensseite entwerfen, die einen Seitentitel, Breadcrumb-Navigation, Inhalts-Panels und ein einheitliches Seiten-Chrome braucht. |
| `enterprise-layout-columns-and-panels` | Ein Unternehmensformular, eine Detailseite oder ein Dashboard mit 3- oder 4-spaltigen Feldern und mehreren gruppierten Panels anordnen. |
| `sticky-bottom-action-bar` | Eine Formular-, Detail- oder Bearbeitungsseite braucht primäre und sekundäre Aktionen, die am unteren Rand des Viewports oder Scroll-Containers fixiert sind. |
| `spec-or-chat-to-page-delivery-workflow` | Eine schriftliche Spezifikation, User Story oder eine informelle Chat-Anfrage in eine fertige HX-Seite verwandeln — das übergeordnete Playbook, das die anderen Workflow- und DSL-Muster komponiert. |
| `audience-and-background-calibration` | Am Beginn jeder Seiten-Design- oder Coding-Assistenz-Konversation, bevor du Anforderungsfragen stellst oder ein Layout vorschlägst. |
| `spec-to-design-json-first` | Eine neue Seite aus einer Produktspezifikation, User Story, Screenshot-Beschreibung oder einem API-Vertrag beginnen. |
| `design-discovery-qa` | Anforderungen sind kurz oder mehrdeutig; frage nach, bevor du Seitendesign, JSON-Struktur und UI festlegst. |
| `loading-empty-error-no-permission-states` | Sicherstellen, dass eine Seite Lade-, Leer-, Fehler- und Keine-Berechtigung-Zustände behandelt statt nur den Happy Path. |
| `responsive-narrow-layout-without-breakpoints` | Eine Unternehmensseite auf schmalen oder eingebetteten Hosts nutzbar machen, wenn die DSL keine Breakpoint-Props hat. |
| `accessibility-labels-focus-keyboard` | Formulare, Toolbars, Overlays und Tabellen gestalten, die mit Tastatur und assistiven Technologien nutzbar sein müssen. |
| `destructive-confirmation-and-feedback` | Eine Seite hat Lösch-, Deaktivierungs-, Reset-, Submit- oder andere riskante Aktionen, die Bestätigung und klares Erfolgs-/Fehlerfeedback brauchen. |
| `list-page-toolbar-filters-and-bulk-actions` | Eine Unternehmens-Listen-/Tabellenseite mit Filtern, Sortierung, Suche, Pagination, Zeilenaktionen und sicherer Massenentfernung bauen. |
| `visual-verification-loop` | Nach dem Generieren oder Bearbeiten einer Seite, bevor du dem Benutzer sagst, dass sie fertig ist. |
| `i18n-setup-and-language-switching` | Eine Seite bauen, die mehrere Sprachen anzeigen und Benutzern das Umschalten der Sprache zur Laufzeit ermöglichen muss. |
| `theme-switching-and-built-in-skins` | Helle, dunkle, systemfolgende oder benutzerdefinierte Theme-Skins in einer Anwendungsseite unterstützen. |
| `custom-skin-token-overrides` | Ein gebrandetes Theme, einen benutzerdefinierten Skin erstellen oder einen Seitenbereich umgestalten, ohne komponentenspezifisches CSS zu schreiben. |
| `realistic-showcase-story` | Ein einheitliches Demo- oder Storybook-Szenario bauen, das den gesamten Katalog durchspielt. |
| `escape-hatch-hxc-and-rc` | Eine HX-Komponente hat noch keinen semantischen Seitenkonstruktor, oder eine Seite braucht eine Standard-React-Komponente oder ein natives Tag im Baum. |
| `custom-page-node-registration` | Ein Host-Projekt braucht einen benutzerdefinierten Seitenknotentyp mit eigener Validierung und eigenem Rendering jenseits von hxc und rc. |
| `page-testing-and-verification` | Unit-, Integrations- oder Story-Smoke-Tests für Seiten schreiben, die mit @hxbl/page gebaut wurden. |
| `debugging-invalid-page-trees` | validatePage meldet ungültige Knoten oder renderPage/renderRoot liefert das `<pre>`-Fehlerelement statt der Seite. |
| `static-page-files-and-separated-functions` | Seitenquelldateien strukturieren: Layout, seiteneigene Funktionen und Remote-Aufrufe statisch halten und pro Seite trennen. |

Das `example` jedes Musters ist ein kompakter Code-String, der die empfohlene Kombination zeigt.

## Woher das Vokabular stammt

Das Verzeichnis `ai/` ist die KI-Schicht von `@hxbl/page`. Es liegt außerhalb von `src`, weil es keine Paketlaufzeit ist; der Build schreibt es nach `dist/ai/{vocabulary,patterns,reference,page-examples,api}.json` (nur `vocabulary.json` wird unter `dist/ai/` veröffentlicht). Das Paket-Wurzelverzeichnis liefert außerdem `AGENTS.md` und einen README-Abschnitt `For AI agents`, der auf das Vokabular verweist.

| Pfad | Zweck |
| --- | --- |
| `ai/types.ts` | Vertrag des Manifests: `NodeSpec`, `NodeFieldSpec`, `NodeAuthoring`, `FieldEntry`, `NodeFields`, `ElementBase`, `TypeValues`, `UsagePattern`. |
| `ai/field.ts` | Hilfsfunktionen für optionale und erforderliche Feldtabelleneinträge. |
| `ai/registry.ts` | Spec-Registry (`registerNodeSpec`, `nodeSpecs`), die die Laufzeit-Knotenregistry spiegelt. |
| `ai/vocabulary.ts` | Builds the split JSON assets, deduplicates shared fields/type aliases and assembles guide, patterns, reference, examples and API data. |
| `ai/reference.ts` | Structured reference topics (tokens, containers, components, data-model, styling, i18n, styling-hooks, field-semantics, native-capabilities, type-shapes), node catalog, composition and skill materialization data. |
| `ai/api.ts` | Complete catalog of public runtime exports from `@hxbl/data`, `@hxbl/components` and `@hxbl/page` grouped by package and usage scenario. |
| `ai/page-examples.ts` | Vier vollständige Design-JSON -> DSL-Seitenbeispiele. |
| `ai/spec/base.ts` | Element-Basen und gemeinsame Typwerte (`HxColor`, `HxGap`, ...). |
| `ai/spec/common.ts` | Gemeinsame Feldbeschreibungen (`$model`, `$field`, `$visible`, `$change`, `$disabled`, `$readonly`, Größen-/Abstands-/Zell-Props, DOM-Gruppen, Tooltip, with-check- und with-label-Felder). |
| `ai/spec/groups.ts` | Gemeinsame Namensgruppen von Feldern, damit jeder Knoten genau den gemeinsamen Block deklariert, den seine Komponente akzeptiert. |
| `ai/builder/std.ts` | `composeFields` und `markRequired` setzen die Feldliste eines Knotens zusammen. |
| `ai/components/<name>/` | Ein Verzeichnis pro Knoten: `fields.ts` ist die von Hand gepflegte Feldtabelle; `builder.ts` dokumentiert und registriert seine `NodeSpec`; `index.ts` exportiert beide erneut. |
| `ai/components/index.ts` | Ein Namespace pro Knoten in der Registrierungsreihenfolge des Vokabulars. |
| `ai/write.ts` | Writes `dist/ai/{vocabulary,patterns,reference,page-examples,api}.json` (called by the build). |
| `ai/README.md` | Autorennotizen für die KI-Schicht (nicht nach `dist/` kopiert). |
| `AGENTS.md` | Einstiegsleitfaden für KI-Agenten im Paket-Wurzelverzeichnis, mitgeliefert mit dem Paket. |

Jeder Knoten akzeptiert drei Arten von Feldern:

- **Komponenten-Props** — von Hand gepflegte Feldtabellen, die wie Code geprüft und mit den Komponenten-Prop-Typen synchron gehalten werden. Wenn sich eine Komponenten-Prop ändert, aktualisiere ihre `fields.ts` in derselben Änderung.
- **Gemeinsame Hx-Props und DOM-Gruppen** — einmal in `ai/spec/common.ts` beschrieben; die Feldtabelle des Knotens listet, welche gemeinsamen Namen er über Gruppen erbt.
- **Autoringsemantik** — pro Knoten in `ai/components/<name>/builder.ts` geschrieben: Beschreibung, Elementreferenz, Fabrikliste, Aufrufsignatur, Notizen und geordnete Beispiele.

`test/ai-spec.test.ts` stellt sicher, dass die Feldliste jedes Knotens genau seine Felder plus gemeinsame Einträge abdeckt — nichts fehlt, nichts ist überflüssig — und dass required/optional sich gegenseitig ausschließen, jede Element-Basis existiert und jedes Nutzungsmuster wohlgeformt ist. `test/acceptance.test.ts` stellt sicher, dass jeder Knoten Konstruktor-/Render-Fixtures hat, dass jedes Feld einen ungültigen Wert mit einem feldbenannten Fehler ablehnt und dass gemeinsame visuelle/reaktive Props ihre Datenattribute rendern.

## Bootstrap, Split Assets and CLI

**AI agents: read `bootstrap.md` first, then load only the slice you need.**
The package ships a compact `bootstrap.md` with stable-id MUST/SHOULD rules,
both output modes (TypeScript factory DSL and plain JSON node trees), the page
workflow and CLI examples.

```
@hxbl/page/ai/bootstrap.md
@hxbl/page/ai/schema.json
@hxbl/page/ai/nodes/index.json        # -> nodes/<name>.json (resolved fields)
@hxbl/page/ai/patterns/index.json     # -> patterns/<name>.json
@hxbl/page/ai/api/index.json          # -> api/<package>.json
@hxbl/page/ai/vocabulary.json         # combined form, includes rules[]
```

`nodes/<name>.json` files are fully resolved: every field already carries
`type`, `description`, `required`/`optional`, `values`, `default`, `defaultConfig`
and authoring `factories`/`call`/`examples`, plus the element `bases` and used
`types`, so no `shared_fields` join is required. Use `patterns/index.json` to
pick a recipe by tags/when and read only its pattern file. Use `api/index.json`
to confirm an export before calling it. `schema.json` is a JSON Schema for plain
JSON page trees.

Strict validation is enabled outside production: `validatePage(tree).result()`
reports unknown top-level fields as
`Property[<field>] is not a valid field of <nodeType>` with the valid field list
and a `Did you mean "..."?` suggestion. Override with
`configHxPageValidation({enabled, strict})`.

The `hx-page-ai` CLI reads the same assets on demand:

```bash
hx-page-ai node $hx-table
hx-page-ai pattern --tag table
hx-page-ai api HxSettings
hx-page-ai rules
hx-page-ai schema
hx-page-ai validate page.json
hx-page-ai init
hx-page-ai skills
```

`init` writes `HX_PAGE_AI.md`, `hx-page-ai.schema.json` and an `AGENTS.md`
section into the current project; `skills` materializes per-pattern skill files
under `.hx-page-ai/skills/`.
