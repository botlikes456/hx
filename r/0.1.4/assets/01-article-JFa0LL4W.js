import{t as e}from"./index-s69gAYI_.js";var t=e(),n=void 0,r=`# Was wäre, wenn Daten der State wären, Seiten eine DSL und der gesamte Stack KI-orientiert wäre?

*Keine useState-Kopien. Keine useEffect-Synchronisierung. Keine useRef-Verdrahtung. Nur reaktive Modelle, automatische Bindung, eine Seiten-DSL — und ein Vokabular, das KI-Agenten lesen können.*

*Auch veröffentlicht auf [Medium](https://medium.com/@bradwoo8621/what-if-data-were-the-state-pages-were-a-dsl-and-the-whole-stack-was-ai-oriented-0b1f3763d6ad).*

Es gibt bereits viele React-Komponentenbibliotheken. Manche sind wunderschön gestaltet, manche enthalten Hunderte von Komponenten, manche liefern jedes Barrierefreiheits-Bauteil, das man sich wünschen kann. Eine weitere hinzuzufügen braucht einen besseren Grund als „die bestehenden passten nicht zu unserem Geschmack“.

HX ist unsere Antwort auf diese Frage: **Daten sind der State, und eine Seite ist eine DSL.** Sie existiert aus einem Grund — **die meisten React-Komponentenbibliotheken überlassen den schwierigen Teil der Anwendung.**

Sie geben dir einen Button, ein Eingabefeld, eine Tabelle und einen Dialog. Dann muss die Anwendung entscheiden, wo die Daten leben, wie ein Formularfeld sie erreicht, wie eine Validierungsmeldung das Feld erreicht, wie ein deaktivierter Button weiß, dass das Formular ungültig ist, wie Tabelle und Formular synchron bleiben und wie das Ganze nicht zu einem Haufen aus \`useState\`-, \`onChange\`- und \`useEffect\`-Hooks wird. In diesem Klebecode verbringen die meisten React-Unternehmensanwendungen ihre Zeit — und dort leben die meisten ihrer Fehler.

HX bezieht zu dieser Frage Stellung, statt sie offen zu lassen. Es ist nicht nur eine Sammlung von Widgets; es ist ein kleiner Stapel aus vier zusammenhängenden Ideen:

1. **Reaktives Modell** — eine frameworkunabhängige Datenschicht mit pfadadressierten Änderungs-Events.
2. **Automatische Bindung** — Komponenten lesen und schreiben das Modell über \`$model\` und \`$field\`.
3. **Zustandsloses React** — Geschäftszustand lebt im Modell, nicht in Komponenten.
4. **DSLilize** — eine ganze Seite lässt sich als lesbarer Baum aus Daten beschreiben.

Die vier Ideen sind der Grund, warum die Bibliothek existiert. Alles andere folgt aus ihnen — einschließlich der KI-orientierten Schicht: Weil eine Seite ein Datenbaum mit einem mitgelieferten, getesteten Vokabular ist, können ein Mensch oder ein Agent sie gegen denselben Vertrag generieren und validieren. Sie verändern auch, wie Unternehmens-Teams die Arbeit aufteilen: Ein Designer oder Business Analyst kann eine Seite in demselben Baum beschreiben, den ein Programmierer später an Ort und Stelle vertieft, ohne sie neu zu schreiben.

## Das Klebecode-Problem

Hier ist das typische React-Formular — das Muster, das jeder React-Entwickler schon hundertmal geschrieben hat:

\`\`\`tsx
const [user, setUser] = useState({name: '', email: ''});

<Input
  value={user.name}
  onChange={event => setUser({...user, name: event.target.value})}
/>
<Input
  value={user.email}
  onChange={event => setUser({...user, email: event.target.value})}
/>
\`\`\`

Es fängt klein an. Dann fügst du eine Formularbibliothek für die Validierung hinzu, einen gemeinsamen Store, um zwei Panels zu synchronisieren, einen abgeleiteten Zustand oder \`useEffect\`, um einen Button zu deaktivieren, wenn ein Feld leer ist, eine Kopie der Zeilendaten für die Tabelle und eine Reset-Aktion, die sich an jedes Feld erinnern muss. Jede Kopie des Zustands ist ein weiterer Ort, an dem der Wert abweichen kann.

Nichts davon ist Kritik an React. Das Modell der kontrollierten Komponenten von React ist einfach und vorhersehbar. Aber es bedeutet, dass jede darauf aufbauende Komponentenbibliothek der Anwendung dasselbe Verdrahtungsproblem zurückgeben muss.

HX löst es in der Datenschicht.

## 01 — Reaktives Modell

\`@hxbl/data\` ist ein Proxy-basiertes reaktives Modell mit **pfadadressierten Änderungs-Events**. Du erstellst ein einfaches Objekt, hüllst es mit \`reactive()\` ein und mutierst es wie gewöhnliches JavaScript:

\`\`\`ts
import {reactive, ERO} from '@hxbl/data';

const order = reactive({
  customer: {name: 'Ada Lovelace', email: 'ada@example.com'},
  amount: 1250.5
});

ERO.on(order, 'customer.name', event => {
  console.log(\`\${event.pathToRoot}: \${event.oldValue} -> \${event.newValue}\`);
});

order.customer.name = 'Grace Hopper';
\`\`\`

Das Event trägt den Pfad (\`customer.name\` oder \`items.[0].quantity\`), den alten Wert und den neuen Wert. Wildcards funktionieren ebenfalls: \`customer.*\` beobachtet den gesamten Teilbaum, \`*\` beobachtet alles. Arrays sind ebenfalls reaktiv, sodass \`push\`, \`splice\`, \`sort\` und ihre Verwandten Änderungen aussenden.

Auf dieser Ebene ist kein React-State beteiligt. Das Modell ist ein veränderlicher Store, der von überall synchron gelesen werden kann — ein Event-Handler, eine Validierungsfunktion, ein Service, ein Test —, ohne React nach dem aktuellen Wert zu fragen.

## 02 — Automatische Bindung

Die Komponenten binden sich direkt an dieses Modell:

\`\`\`tsx
<HxInput $model={order} $field="customer.name" />
<HxLabel $model={order} $field="customer.name" />
\`\`\`

Es gibt kein \`value\`/\`onChange\`-Paar zu schreiben. Tippen im Eingabefeld schreibt durch den Proxy, und jede Komponente, die diesen Pfad abonniert hat, aktualisiert sich — ob sie neben dem Eingabefeld sitzt, in einem anderen Tab, in einer Tabellenzelle oder in einer Toolbar, die davon abhängt. Kein gemeinsamer Kontext, kein Event-Bus und kein erneutes Rendern des Parents sind nötig; die Synchronisation zwischen Komponenten ergibt sich aus dem Event-System des Modells.

\`$model\` wird außerdem **im Baum nach unten vererbt**. Setze es einmal an einem Container, und Nachfahren brauchen nur \`$field\`:

\`\`\`tsx
<HxPanel $model={order} $field="customer">
  <HxInput $field="name" />
  <HxInput $field="email" />
</HxPanel>
\`\`\`

Reaktive Zustände gehören zur selben Bindungsgeschichte. \`$visible\`, \`$disabled\` und \`$readonly\` akzeptieren einen Boolean, eine Funktion oder einen \`{on, handle}\`-Monitor, der neu ausgewertet wird, wenn sich der beobachtete Pfad ändert. Ein Button kann davon abhängen, dass \`customer.name\` nicht leer ist; ein Feld kann schreibgeschützt werden, wenn \`order.locked\` umschaltet. Die Validierung wird mit \`$check\` deklariert und läuft durch dasselbe reaktive Modell.

Das Ergebnis ist ein Modell, ein Bindungsstil und keine Verdrahtungsschicht dazwischen.

## 03 — Zustandsloses React

Das ist die Idee, die Menschen oft missverstehen, daher lohnt es sich, präzise zu sein: **Daten sind der State.**

„Zustandsloses React“ bedeutet nicht, dass eine React-App überhaupt keinen Zustand hat. Es bedeutet, dass **Geschäftszustand nicht im Komponentenzustand lebt**. Das Modell besitzt ihn. Komponenten sind kleine Renderer, die die Pfade abonnieren, die sie anzeigen, und in die Pfade schreiben, die sie bearbeiten. Ein React-\`useState\` bleibt für reine UI-Anliegen reserviert, etwa ein geöffnetes Popup oder eine überfahrene Zeile.

Das hat praktische Folgen:

- Ein Formular hält keine Kopie des bearbeiteten Datensatzes.
- Eine Tabelle hält keine Kopie der Zeilen, die sie rendert.
- Eine Toolbar braucht keine Props durch vier Schichten durchgereicht, nur um zu wissen, ob das Formular gültig ist.
- Zurücksetzen ist eine Mutation des Modells, kein Rundgang durch den lokalen Zustand jeder Komponente.

Die Bibliothek verwendet React weiterhin normal: Es sind gewöhnliche React-18/19-Komponenten, gerendert von React, mit Hooks und Kontexten, wo die Implementierung sie braucht. Der Unterschied ist, wo die Quelle der Wahrheit sitzt. Das Render-Modell von React bleibt unverändert; Komponenten abonnieren Pfade ausdrücklich und aktualisieren sich nur, wenn sich die Pfade ändern, die sie interessieren.

Dadurch lässt sich das Modell außerdem leicht testen. Du kannst es mutieren, einen Validator aufrufen und das Ergebnis prüfen, ohne einen Komponentenbaum zu mounten.

## 04 — DSLilize

Wenn Daten der State sind, ist die nächste Frage naheliegend: Warum sollte die Seite selbst handverdrahtetes JSX sein?

HX liefert ein zweites Paket, \`@hxbl/page\`, das eine Seite als **lesbaren Baum aus einfachen Daten** beschreibt. Eine Seite sieht aus wie die Seite:

\`\`\`ts
import {page, flex, grid, input, select, table, button, label, renderPage} from '@hxbl/page';

const tree = page.flex.vertical({gapY: 'md', $model: order}, [
  grid.c12({gapX: 'md'}, [
    input({$field: 'customer.name', $label: 'Customer', gridColumnSpan: 6}),
    select({$field: 'priority', $label: 'Priority', gridColumnSpan: 6, options: priorityOptions}),
    table({
      $field: 'items',
      gridColumnSpan: 12,
      headers: [{title: 'SKU'}, {title: 'Item'}, {title: 'Qty'}],
      columns: [
        {content: label({$field: 'sku'})},
        {content: label({$field: 'name'})},
        {content: label({$field: 'quantity'})}
      ]
    })
  ]),
  button('Submit', {color: 'primary', $events: {onClick: submit}})
]);

const element = renderPage(tree);
\`\`\`

Dieselben Namen, die du bereits aus der Komponentenbibliothek kennst — \`$model\`, \`$field\`, \`$visible\`, \`$disabled\`, \`$check\`, \`$change\` — funktionieren auf der Ebene des Baums. Konstruktoren liefern einfache Objekte und rendern selbst nie etwas. Die Laufzeit validiert den Baum und rendert ihn über dieselben echten \`@hxbl/components\`-Komponenten.

„DSLilize“ ist das Verb, das wir dafür verwenden: eine Seite in eine lesbare, serialisierbare Beschreibung verwandeln. Es ist weiterhin TypeScript, weiterhin vom Compiler geprüft, weiterhin React unter der Haube — aber die Kompositionsebene sind Daten.

Warum ist das wichtig?

- **Die Seite liest sich wie das Ergebnis.** Layout, Felder, Tabellen und Aktionen sind in einem eingerückten Baum sichtbar, statt über Komponentendateien verstreut zu sein.
- **Die ganze Seite teilt sich ein Modell.** Bindung, Validierung, reaktive Zustände und Aktionen erben von der Wurzel.
- **Sie ist als Daten inspizierbar.** Weil der Baum aus einfachen Objekten besteht, kann Tooling ihn durchlaufen, validieren oder generieren.
- **Sie ist darauf ausgelegt, von Tools gelesen zu werden.** Weil der Baum reine Daten sind, kann er inspiziert, validiert, serialisiert oder generiert werden — auch von einem KI-Agenten. Der nächste Abschnitt erklärt, wie das funktioniert.

Wir würden nicht behaupten, dass jede Anwendung Seiten als Bäume schreiben muss. \`@hxbl/components\` bleibt eine normale React-Komponentenbibliothek, und die DSL hat einen Ausweg (\`hxc\` / \`rc\`) für jede React-Komponente oder jedes native Tag. Aber für formular- und tabellenlastige Unternehmensseiten entfernt die Beschreibung der Seite als Daten eine weitere Klebeschicht.

## Vom Designer oder BA zur Produktion, ohne Neuschreiben

Einer der teuersten Übergaben in einem Unternehmens-Softwareteam findet zwischen den Menschen statt, die die fachliche Seite verstehen, und den Menschen, die sie umsetzen.

Eine Business-Analystin oder ein Designer weiß, was der Bestellbildschirm enthalten soll: welche Felder zusammengehören, welche nach dem Absenden schreibgeschützt sind, wie die Tabelle unter dem Formular sitzt, welche Aktion einen Bestätigungsdialog öffnet, welche Validierungsmeldung erscheint, wenn der Kundenname zu kurz ist. Sie drücken das in einem Ticket, einem Figma-Frame, einer Tabelle oder einem Meeting aus. Ein Entwickler übersetzt es dann in React: Komponentenbaum, Zustand, Handler, Validierung, Overlays. Anforderungen ändern sich, der Figma-Frame ändert sich, das Ticket wird aktualisiert — und die React-Implementierung wird erneut übersetzt. Jeder Übersetzungsschritt verliert Details, und die Menschen, denen die Geschäftsregeln wichtig sind, können den Code, in dem diese Regeln leben, nicht lesen.

HX ändert das Medium dieser Übergabe.

Weil eine Seite ein einfacher Baum aus dokumentierten Knoten ist, kann ein Designer oder BA sie direkt beschreiben — von Hand, durch Bearbeiten eines Design-JSON-Artefakts oder mit einem KI-Assistenten, der das mitgelieferte Vokabular liest. Sie arbeiten mit denselben Konzepten, die die Implementierung verwendet: \`flex.vertical\`, \`grid.c12\`, \`input\` mit \`$label\`, \`table\` mit Spaltendefinitionen, ein \`button\`, dessen \`$events\` einen Dialog öffnet. Das Ergebnis ist kein Mockup, das später neu geschrieben werden muss. Es ist eine lesbare Seitenbeschreibung, die Struktur, Labels, Layout und Interaktionsabsicht bereits ausdrückt.

Dann nimmt der Programmierer denselben Baum und vertieft ihn an Ort und Stelle:

- ein Wurzel-\`$model\` binden und \`$field\`-Pfade hinzufügen;
- \`$check\`-Validierung, \`$visible\`/\`$disabled\`/\`$readonly\`-Regeln und \`$change\`-Monitore hinzufügen;
- echte Event-Handler über \`$events\` und die \`context\`-API (\`overlay\`, \`checks\`, \`language\`, \`theme\`) anhängen;
- Platzhalteroptionen durch dynamische Quellen ersetzen, Pagination verbinden, Overlays und Toasts verdrahten;
- \`hxc\`/\`rc\`-Auswege hinzufügen, wo eine benutzerdefinierte React-Komponente benötigt wird.

Zwischen den beiden Stufen wird nichts weggeworfen. Der Unterschied zwischen „der Beschreibung des BA“ und „der Produktionsseite“ ist die Geschäftslogik selbst — Bindungen, Validierung, Handler, Daten — und nicht das Neuschreiben eines visuellen Artefakts in ein anderes Programmiermodell. Ein Designer kann den Baum noch lesen, nachdem der Programmierer fertig ist. Ein BA kann prüfen, ob die angeforderte Regel tatsächlich dort sitzt, wo er sie haben wollte. Wenn sich Anforderungen ändern, geschieht die Änderung an einem lesbaren Ort, und \`validatePage(tree)\` meldet strukturelle Fehler mit exakten Knotenpfaden, bevor jemand einen Browser öffnet.

Diese Arbeitsteilung soll Designer oder Entwickler nicht ersetzen. Designer besitzen weiterhin visuelles Design, Interaktionsnuancen und Designsysteme; Entwickler besitzen weiterhin Architektur, Datenfluss, Performance und Produktionsqualität. Was verschwindet, ist die verlustbehaftete Übersetzungsschicht zwischen „was die Seite bedeutet“ und „was die Seite ist“. Der Seitenbaum ist beides. Das ist der Teil, der vielen Unternehmens-Teams gefehlt hat: eine gemeinsame, ausführbare Beschreibung des Bildschirms, die die Übergabe von der Fachsprache in den Produktionscode übersteht.


## Von Grund auf KI-orientiert

Viele Bibliotheken fügen inzwischen „KI-Unterstützung“ als dünne Hülle hinzu: ein Prompt, eine Dokumentationsseite, vielleicht ein MCP-Server. HX behandelt KI-Agenten als erstklassige Nutzer derselben Architektur, weil die vier obigen Ideen bereits etwas erzeugen, womit Agenten ungewöhnlich gut arbeiten können: **ein endliches Vokabular und einen Datenbaum, der vor dem Rendern validiert werden kann.**

Die KI-Schicht wird in \`@hxbl/page\` als einzelnes JSON-Asset mitgeliefert, exportiert unter \`@hxbl/page/ai/vocabulary.json\`. Es ist keine nachträglich generierte Dokumentationsprosa; es ist der Vertrag, gegen den die Tests prüfen. Es enthält:

- **\`nodes\`** — jeden Seitenknoten und seine exakten Fabriken, Felder, Typen, Standardwerte, Validierungsregeln und Inhaltsregeln.
- **\`guide\`** — wie man den Baum liest: Knotenform, DOM-Gruppen, \`$model\`-Weitergabe, Overlay-Vorlagen und -Referenzen.
- **\`patterns\`** — aufgabenförmige Rezepte („wenn du X brauchst, kombiniere Knoten so“), einschließlich des End-to-End-Workflows von einer Benutzeranfrage zu einer verifizierten Seite: Zielgruppe kalibrieren, klärende Fragen mit Standardwerten stellen, zuerst ein strukturiertes Design-JSON schreiben, das ERO-Modell und den Seitenbaum ableiten, Lade-/Leer-/Fehlerzustände und Barrierefreiheit abdecken und dann das gerenderte Ergebnis im Browser visuell prüfen.
- **\`reference\`** — exaktes Nachschlagematerial: Tokens, Abstandsmetriken, Grid-Regeln, Feldsemantik, Datenmodell-Regeln, i18n, Theming, Laufzeitverhalten und native Host-APIs.
- **\`page_examples\`** — vollständige Beispiele, die ein strukturiertes Design-JSON mit der validierten Seiten-DSL für Listen-, Detail-/Bearbeitungs-, Erstell- und Dashboard-Seiten kombinieren.
- **\`skill_materialization\`** — Anleitung, um Muster und Referenzeinträge in Host-Projekt-Skills zu überführen.

Daneben liefert das Paket eine \`AGENTS.md\`-Checkliste, die einem Agenten sagt, zuerst das Vokabular zu lesen, die am leichtesten falsch zu machenden Fallstricke auflistet (\`gridColumnSpan\` nur an direkten Grid-Kindern, Monitor-Objekte für modellgesteuerte \`$visible\`/\`$disabled\`, \`valueFormat\`-Regeln für Datum/Uhrzeit, \`hxc\` vs. \`rc\` und so weiter) und dokumentiert, wie man eine Seite verifiziert.

Warum funktioniert das besser, als einem Agenten eine große Komponentenbibliothek zu geben und zu hoffen?

1. **Die Grammatik ist geschlossen und explizit.** Ein Agent muss nicht raten, ob eine Prop \`paddingY\` oder \`paddingT\` heißt, ob ein Wert ein Token oder eine Pixelzahl ist oder welche \`data-hx-*\`-Attribute von der Bibliothek verwaltet werden. Das Vokabular listet die akzeptierten Felder und gültigen Werte für jeden Knoten auf.
2. **Seiten sind serialisierbar.** Weil eine Seite ein Baum aus einfachen Objekten ist, kann ein Agent ein strukturiertes Design-JSON erzeugen, es dann in einen Seitenbaum verwandeln, ihn validieren und seine Entscheidungen erklären. Die Gestalt auf dem Bildschirm bleibt die Gestalt in den Daten.
3. **Fehler sind strukturiert, keine Ausnahmen.** \`validatePage(tree)\` liefert einen Collector, dessen \`.result()\` \`{valid, errors}\` ergibt; \`renderPage\` / \`renderRoot\` rendern eine nummerierte Liste \`Path=..., Message=...\`, wenn ein Baum ungültig ist, statt den Agenten mit einem leeren Bildschirm oder einem Stacktrace zurückzulassen. Die Validierung ist außerhalb der Produktion standardmäßig aktiv und kann ausdrücklich umgeschaltet werden.
4. **Die Laufzeit verweist Agenten zurück auf die Quelle der Wahrheit.** Jede Validierung oder jedes Rendern protokolliert eine nur in der Entwicklung sichtbare Hinweismeldung, die auf das Vokabular und den Agenten-Leitfaden zeigt (konfigurierbar über \`configHxPageAiGuidance\`), sodass ein Agent den Vertrag anhand einer fehlschlagenden Seite entdecken kann, statt das Internet zu durchsuchen.
5. **Das Vokabular ist getestet, nicht nur ein Wunsch.** \`test/ai-spec.test.ts\` stellt sicher, dass die Feldtabellen, gemeinsamen Felder und DOM-Gruppen mit den Laufzeitknoten synchron bleiben und dass jedes Muster wohlgeformt ist. Der Abnahmestandard ist explizit: Ein Agent muss in der Lage sein, jeden Knoten korrekt zu verwenden, native Fähigkeiten zu entdecken, Seiten ohne Ausprobieren zu gestalten und den Liefer-Workflow allein anhand von \`vocabulary.json\` zu befolgen.

Die Bindung funktioniert in derselben Richtung. \`$model\` und \`$field\` sind Strings, die Pfade in ein einfaches Objekt tragen (\`order.customer\`, \`items.[0].quantity\`), sodass ein Agent dasselbe Modell mit gewöhnlichen JSON-Operationen lesen und schreiben kann und jede an einen Pfad gebundene Komponente sich selbst aktualisiert. Das gemeinsame Vokabular über \`@hxbl/components\`, \`@hxbl/data\` und \`@hxbl/page\` bedeutet, dass ein Agent die Regeln einmal lernt und sie gleichermaßen auf Eingabefelder, Tabellen, Picker, Layout-Container und Overlays anwendet.

Das bedeutet nicht, dass HX-Seiten „KI-generiert“ sind oder dass ein Agent den Entwickler ersetzt. Es bedeutet, dass die Bibliothek einen maschinenlesbaren Vertrag, deterministische Validierung und eine kleine Menge komponierbarer Primitive bereitstellt, statt Verhalten hinter impliziten Komponentenkonventionen zu verbergen. Das ist auch für Menschen nützlich, die eine unbekannte Codebasis lesen — dasselbe Vokabular, mit dem ein Agent eine Seite korrekt baut, macht den Seitenbaum für ein neues Teammitglied lesbar.


## Styling ohne Kämpfe

React-State ist nicht der einzige Ort, an dem Komponentenbibliotheken Reibung erzeugen. Styling ist der andere.

HX verwendet kein CSS-in-JS. Komponenten rendern einfaches DOM und stellen ihre Styling-Oberfläche über \`data-hx-*\`-Attribute bereit:

\`\`\`html
<button
  data-hx-button
  data-hx-color="danger"
  data-hx-button-variant="solid"
  data-hx-disabled=""
>
  Delete
</button>
\`\`\`

Zustände wie Hover, Fokus, Aktiv, Deaktiviert und Geprüft sind ebenfalls Attribute, sodass CSS nativ auf Zustände reagiert — dieselbe Regel deckt Mausfokus und Tastaturfokus ab.

Zwei weitere Entscheidungen machen Überschreibungen langweilig:

- **Slot-Custom-Properties.** Jeder visuelle Wert ist eine \`--hx-*\`-Custom-Property. Umgestalten bedeutet meist, ein Token oder einen Slot neu zu definieren (\`--hx-button-font-family\`, \`--hx-bg-color-this-default\`), statt eine Spezifitätskette zu bekämpfen.
- **Eine Cascade-Layer.** Jedes HX-Stylesheet lebt in \`@layer hx\`. Ungeschichtetes Anwendungs-CSS gewinnt immer, unabhängig von der Spezifität — kein \`!important\`, keine \`:where()\`-Tricks, kein Wettrüsten zur Codegenerierungszeit.

Die Bibliothek setzt außerdem nur das zurück, was sie besitzt: \`box-sizing\` und \`position: relative\` sind auf \`[data-hx-root]\` / \`[data-hx-portal-root]\` beschränkt, und der Reset von \`html\` / \`body\` ist optional. HX in eine bestehende App einzufügen kann das Box-Modell der Host-Seite nicht stillschweigend verändern.

Diese Entscheidungen sind Teil der API. Wenn du \`sx\`-Props und Laufzeit-Style-Objekte bevorzugst, wird sich HX meinungsstark und niedrigschwellig anfühlen. Wenn du vorhersehbares CSS bevorzugst, das du in den Devtools lesen kannst, wird es wie eine Erleichterung wirken.

## Was ist enthalten

Der Stack liefert derzeit drei Pakete:

- **\`@hxbl/data\`** — das reaktive Modell mit pfadadressierten Änderungs-Events und ohne Laufzeitabhängigkeiten.
- **\`@hxbl/components\`** — React-Komponenten: Eingabefelder und formatierte Eingabefelder, Checkboxen und Radios, Selects, ein DateTimePicker mit mehreren Kalendern, Buttons und Aktionsleisten, Layout-Primitive, Panels, Tabs, Tabellen und Pagination, Overlays (Dialog, Drawer, Alert, Toast, Popup), Upload, Tooltips, Hooks und Hilfsfunktionen. Rund 35 Komponenten, alle mit demselben Prop-Vokabular, \`data-hx-*\`-Attributen und derselben Cascade-Layer.
- **\`@hxbl/page\`** — die Seiten-DSL, Laufzeitvalidierung, Overlays und Layout-Konstruktoren sowie das KI-Vokabular.

Einige Funktionen verdienen besondere Erwähnung:

- **DateTimePicker mit mehreren Kalendern.** Über den gregorianischen Kalender hinaus unterstützt der Picker Kalender-Provider wie den japanischen Kalender mit Epochen, den buddhistischen, chinesischen, hebräischen, äthiopischen, islamischen und persischen Kalender, mit Kopfzeilen, Monatsnamen und Epochenbehandlung pro Kalender. Jeder Provider wird ausdrücklich aktiviert, und Tastatur- und Zeigernavigation teilen sich einen Hervorhebungszustand, sodass die Maus niemals einen Interaktionspfad hat, den die Tastatur nicht hat.
- **Tabellen, die an das Modell gebunden sind.** Zeilen-Arrays, Spaltendefinitionen und Zellen binden über denselben \`$field\`-Mechanismus wie Eingabefelder. Ein Feld in einem Formular zu bearbeiten und in einem anderen Panel oder in einer Tabelle anzuzeigen erfordert keinen Synchronisationscode.
- **Typisierte Design-Tokens.** Props verwenden Token-Vereinigungen (\`paddingX="md"\`, \`color="primary"\`, \`borderRadius="md"\`), die 1:1 auf CSS-Custom-Properties abbilden. Ad-hoc-Pixelwerte gehen über \`style\`, nicht über die Token-API.
- **Provider-beschränkte Event-Kanäle.** Popups, Selects, Picker, Upload und Aktionen kommunizieren intern über beschränkte Event-Emitter, statt den Zustand in einen Root-Provider zu heben.

## Die Kompromisse

HX ist kein direkter Ersatz für eine Bibliothek kontrollierter Komponenten und versucht es auch nicht zu sein. Es einzuführen bedeutet, seine Meinungen zu übernehmen:

- **Das Modell ist meinungsstark.** HX liefert seine eigene Datenschicht und seinen eigenen Bindungsstil. Wenn deine Anwendung bereits einen Zustandscontainer hat, den du liebst, steckt HX sich nicht wie eine Formularbibliothek hinein.
- **Das Modell lebt außerhalb des Render-Zyklus von React.** Eine Mutation des Modells rendert den Baum nicht von selbst neu; Komponenten abonnieren Pfade ausdrücklich. Das macht Aktualisierungen gezielt und Logik testbar, ist aber ein anderes Denkmodell als \`useState\`.
- **CSS ist Teil der API.** Umgestalten bedeutet, CSS gegen dokumentierte Attribute und Custom Properties zu schreiben. Es gibt keine JavaScript-Styling-Prop als Rückfalloption.
- **Das Ökosystem ist jung.** HX ist bei Version 0.1.x. Die Komponentenoberfläche ist umfangreich, aber Community und Drittanbieter-Integrationen bilden sich noch.
- **Es ist ein voller Stack, kein Widget-Paket.** Die vier Ideen sind zusammen nützlicher als einzeln. Wenn du nur einen Button brauchst, ist ein größeres Ökosystem vielleicht die bessere Wahl.

Auch die Lizenz lohnt sich vor der Einführung: Nichtkommerzielle Nutzung ist unter MIT-Bedingungen lizenziert, während die kommerzielle Nutzung eine kostenlose Registrierung und Zertifizierung pro Projekt erfordert. Die kommerzielle Registrierung ist kostenlos; die genauen Bedingungen findest du in der \`LICENSE\` des Repositorys.

## Für wen ist es?

HX ist für Teams gebaut, die datenintensive interne Anwendungen in React schreiben: Auftragsverwaltung, Backoffice-Formulare, konfigurierbare Tabellen, mehrstufige Workflows und Seiten, die ein Modell, Validierung, Aktionen und Overlays kombinieren. Es ist außerdem ein Experiment damit, wie eine Komponentenbibliothek aussieht, wenn Datenschicht, Bindungsvertrag und Seitenbeschreibung zusammen entworfen werden, statt in drei separaten Bibliotheken angebaut zu werden.

Es ist außerdem für Teams, in denen Designer, Business-Analysten und Entwickler an derselben Unternehmensseite arbeiten müssen: Der Seitenbaum ist für alle drei lesbar, und der Entwickler kann vertiefen, was BA oder Designer beschrieben haben, statt von einem Screenshot neu anzufangen.

Wenn du jemals einen Datensatz in React-State kopiert hast, nur damit ein Formular ihn bearbeiten kann, ein \`useEffect\` geschrieben hast, um einen Button aufgrund eines Felds zu deaktivieren, oder gegen \`!important\` gekämpft hast, um eine Drittanbieter-Komponente umzugestalten, lohnt sich ein Blick auf HX.

## Links

- **Landing Page:** [https://hxbl.vercel.app/](https://hxbl.vercel.app/)
- **Dokumentation:** [https://botlikes456.github.io/hx/](https://botlikes456.github.io/hx/)
- **Storybook (Komponenten):** [https://hxbl-storybook.vercel.app/components/](https://hxbl-storybook.vercel.app/components/)
- **Storybook (Seiten-DSL):** [https://hxbl-storybook.vercel.app/page/](https://hxbl-storybook.vercel.app/page/)
- **GitHub:** [https://github.com/botlikes456/hx](https://github.com/botlikes456/hx)
- **npm:** [\`@hxbl/data\`](https://www.npmjs.com/package/@hxbl/data) · [\`@hxbl/components\`](https://www.npmjs.com/package/@hxbl/components) · [\`@hxbl/page\`](https://www.npmjs.com/package/@hxbl/page)

\`\`\`bash
npm install @hxbl/components
\`\`\`
`;function i(e){let n={a:`a`,code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h1,{id:`was-wäre-wenn-daten-der-state-wären-seiten-eine-dsl-und-der-gesamte-stack-ki-orientiert-wäre`,children:`Was wäre, wenn Daten der State wären, Seiten eine DSL und der gesamte Stack KI-orientiert wäre?`}),`
`,(0,t.jsx)(n.p,{children:(0,t.jsx)(n.em,{children:`Keine useState-Kopien. Keine useEffect-Synchronisierung. Keine useRef-Verdrahtung. Nur reaktive Modelle, automatische Bindung, eine Seiten-DSL — und ein Vokabular, das KI-Agenten lesen können.`})}),`
`,(0,t.jsx)(n.p,{children:(0,t.jsxs)(n.em,{children:[`Auch veröffentlicht auf `,(0,t.jsx)(n.a,{href:`https://medium.com/@bradwoo8621/what-if-data-were-the-state-pages-were-a-dsl-and-the-whole-stack-was-ai-oriented-0b1f3763d6ad`,children:`Medium`}),`.`]})}),`
`,(0,t.jsx)(n.p,{children:`Es gibt bereits viele React-Komponentenbibliotheken. Manche sind wunderschön gestaltet, manche enthalten Hunderte von Komponenten, manche liefern jedes Barrierefreiheits-Bauteil, das man sich wünschen kann. Eine weitere hinzuzufügen braucht einen besseren Grund als „die bestehenden passten nicht zu unserem Geschmack“.`}),`
`,(0,t.jsxs)(n.p,{children:[`HX ist unsere Antwort auf diese Frage: `,(0,t.jsx)(n.strong,{children:`Daten sind der State, und eine Seite ist eine DSL.`}),` Sie existiert aus einem Grund — `,(0,t.jsx)(n.strong,{children:`die meisten React-Komponentenbibliotheken überlassen den schwierigen Teil der Anwendung.`})]}),`
`,(0,t.jsxs)(n.p,{children:[`Sie geben dir einen Button, ein Eingabefeld, eine Tabelle und einen Dialog. Dann muss die Anwendung entscheiden, wo die Daten leben, wie ein Formularfeld sie erreicht, wie eine Validierungsmeldung das Feld erreicht, wie ein deaktivierter Button weiß, dass das Formular ungültig ist, wie Tabelle und Formular synchron bleiben und wie das Ganze nicht zu einem Haufen aus `,(0,t.jsx)(n.code,{children:`useState`}),`-, `,(0,t.jsx)(n.code,{children:`onChange`}),`- und `,(0,t.jsx)(n.code,{children:`useEffect`}),`-Hooks wird. In diesem Klebecode verbringen die meisten React-Unternehmensanwendungen ihre Zeit — und dort leben die meisten ihrer Fehler.`]}),`
`,(0,t.jsx)(n.p,{children:`HX bezieht zu dieser Frage Stellung, statt sie offen zu lassen. Es ist nicht nur eine Sammlung von Widgets; es ist ein kleiner Stapel aus vier zusammenhängenden Ideen:`}),`
`,(0,t.jsxs)(n.ol,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Reaktives Modell`}),` — eine frameworkunabhängige Datenschicht mit pfadadressierten Änderungs-Events.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Automatische Bindung`}),` — Komponenten lesen und schreiben das Modell über `,(0,t.jsx)(n.code,{children:`$model`}),` und `,(0,t.jsx)(n.code,{children:`$field`}),`.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Zustandsloses React`}),` — Geschäftszustand lebt im Modell, nicht in Komponenten.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`DSLilize`}),` — eine ganze Seite lässt sich als lesbarer Baum aus Daten beschreiben.`]}),`
`]}),`
`,(0,t.jsx)(n.p,{children:`Die vier Ideen sind der Grund, warum die Bibliothek existiert. Alles andere folgt aus ihnen — einschließlich der KI-orientierten Schicht: Weil eine Seite ein Datenbaum mit einem mitgelieferten, getesteten Vokabular ist, können ein Mensch oder ein Agent sie gegen denselben Vertrag generieren und validieren. Sie verändern auch, wie Unternehmens-Teams die Arbeit aufteilen: Ein Designer oder Business Analyst kann eine Seite in demselben Baum beschreiben, den ein Programmierer später an Ort und Stelle vertieft, ohne sie neu zu schreiben.`}),`
`,(0,t.jsx)(n.h2,{id:`das-klebecode-problem`,children:`Das Klebecode-Problem`}),`
`,(0,t.jsx)(n.p,{children:`Hier ist das typische React-Formular — das Muster, das jeder React-Entwickler schon hundertmal geschrieben hat:`}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` [`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`user`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`setUser`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`] `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` useState`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({name: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`''`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, email: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`''`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`Input`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  value`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{user.name}`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  onChange`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =>`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` setUser`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`...`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`user, name: event.target.value})}`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`/>`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`Input`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  value`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{user.email}`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  onChange`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =>`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` setUser`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`...`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`user, email: event.target.value})}`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`/>`})})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`Es fängt klein an. Dann fügst du eine Formularbibliothek für die Validierung hinzu, einen gemeinsamen Store, um zwei Panels zu synchronisieren, einen abgeleiteten Zustand oder `,(0,t.jsx)(n.code,{children:`useEffect`}),`, um einen Button zu deaktivieren, wenn ein Feld leer ist, eine Kopie der Zeilendaten für die Tabelle und eine Reset-Aktion, die sich an jedes Feld erinnern muss. Jede Kopie des Zustands ist ein weiterer Ort, an dem der Wert abweichen kann.`]}),`
`,(0,t.jsx)(n.p,{children:`Nichts davon ist Kritik an React. Das Modell der kontrollierten Komponenten von React ist einfach und vorhersehbar. Aber es bedeutet, dass jede darauf aufbauende Komponentenbibliothek der Anwendung dasselbe Verdrahtungsproblem zurückgeben muss.`}),`
`,(0,t.jsx)(n.p,{children:`HX löst es in der Datenschicht.`}),`
`,(0,t.jsx)(n.h2,{id:`01--reaktives-modell`,children:`01 — Reaktives Modell`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`@hxbl/data`}),` ist ein Proxy-basiertes reaktives Modell mit `,(0,t.jsx)(n.strong,{children:`pfadadressierten Änderungs-Events`}),`. Du erstellst ein einfaches Objekt, hüllst es mit `,(0,t.jsx)(n.code,{children:`reactive()`}),` ein und mutierst es wie gewöhnliches JavaScript:`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {reactive, ERO} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` '@hxbl/data'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` order`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` reactive`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  customer: {name: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Ada Lovelace'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, email: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'ada@example.com'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`},`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  amount: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`1250.5`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`ERO`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`on`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(order, `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'customer.name'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =>`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  console.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`${"}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`pathToRoot`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"}: ${"}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`oldValue`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"} -> ${"}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`newValue`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"}`"}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`order.customer.name `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` 'Grace Hopper'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`Das Event trägt den Pfad (`,(0,t.jsx)(n.code,{children:`customer.name`}),` oder `,(0,t.jsx)(n.code,{children:`items.[0].quantity`}),`), den alten Wert und den neuen Wert. Wildcards funktionieren ebenfalls: `,(0,t.jsx)(n.code,{children:`customer.*`}),` beobachtet den gesamten Teilbaum, `,(0,t.jsx)(n.code,{children:`*`}),` beobachtet alles. Arrays sind ebenfalls reaktiv, sodass `,(0,t.jsx)(n.code,{children:`push`}),`, `,(0,t.jsx)(n.code,{children:`splice`}),`, `,(0,t.jsx)(n.code,{children:`sort`}),` und ihre Verwandten Änderungen aussenden.`]}),`
`,(0,t.jsx)(n.p,{children:`Auf dieser Ebene ist kein React-State beteiligt. Das Modell ist ein veränderlicher Store, der von überall synchron gelesen werden kann — ein Event-Handler, eine Validierungsfunktion, ein Service, ein Test —, ohne React nach dem aktuellen Wert zu fragen.`}),`
`,(0,t.jsx)(n.h2,{id:`02--automatische-bindung`,children:`02 — Automatische Bindung`}),`
`,(0,t.jsx)(n.p,{children:`Die Komponenten binden sich direkt an dieses Modell:`}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxInput`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{order} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`$field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"customer.name"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxLabel`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{order} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`$field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"customer.name"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`Es gibt kein `,(0,t.jsx)(n.code,{children:`value`}),`/`,(0,t.jsx)(n.code,{children:`onChange`}),`-Paar zu schreiben. Tippen im Eingabefeld schreibt durch den Proxy, und jede Komponente, die diesen Pfad abonniert hat, aktualisiert sich — ob sie neben dem Eingabefeld sitzt, in einem anderen Tab, in einer Tabellenzelle oder in einer Toolbar, die davon abhängt. Kein gemeinsamer Kontext, kein Event-Bus und kein erneutes Rendern des Parents sind nötig; die Synchronisation zwischen Komponenten ergibt sich aus dem Event-System des Modells.`]}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`$model`}),` wird außerdem `,(0,t.jsx)(n.strong,{children:`im Baum nach unten vererbt`}),`. Setze es einmal an einem Container, und Nachfahren brauchen nur `,(0,t.jsx)(n.code,{children:`$field`}),`:`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxPanel`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{order} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`$field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"customer"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxInput`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"name"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxInput`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"email"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`</`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxPanel`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`Reaktive Zustände gehören zur selben Bindungsgeschichte. `,(0,t.jsx)(n.code,{children:`$visible`}),`, `,(0,t.jsx)(n.code,{children:`$disabled`}),` und `,(0,t.jsx)(n.code,{children:`$readonly`}),` akzeptieren einen Boolean, eine Funktion oder einen `,(0,t.jsx)(n.code,{children:`{on, handle}`}),`-Monitor, der neu ausgewertet wird, wenn sich der beobachtete Pfad ändert. Ein Button kann davon abhängen, dass `,(0,t.jsx)(n.code,{children:`customer.name`}),` nicht leer ist; ein Feld kann schreibgeschützt werden, wenn `,(0,t.jsx)(n.code,{children:`order.locked`}),` umschaltet. Die Validierung wird mit `,(0,t.jsx)(n.code,{children:`$check`}),` deklariert und läuft durch dasselbe reaktive Modell.`]}),`
`,(0,t.jsx)(n.p,{children:`Das Ergebnis ist ein Modell, ein Bindungsstil und keine Verdrahtungsschicht dazwischen.`}),`
`,(0,t.jsx)(n.h2,{id:`03--zustandsloses-react`,children:`03 — Zustandsloses React`}),`
`,(0,t.jsxs)(n.p,{children:[`Das ist die Idee, die Menschen oft missverstehen, daher lohnt es sich, präzise zu sein: `,(0,t.jsx)(n.strong,{children:`Daten sind der State.`})]}),`
`,(0,t.jsxs)(n.p,{children:[`„Zustandsloses React“ bedeutet nicht, dass eine React-App überhaupt keinen Zustand hat. Es bedeutet, dass `,(0,t.jsx)(n.strong,{children:`Geschäftszustand nicht im Komponentenzustand lebt`}),`. Das Modell besitzt ihn. Komponenten sind kleine Renderer, die die Pfade abonnieren, die sie anzeigen, und in die Pfade schreiben, die sie bearbeiten. Ein React-`,(0,t.jsx)(n.code,{children:`useState`}),` bleibt für reine UI-Anliegen reserviert, etwa ein geöffnetes Popup oder eine überfahrene Zeile.`]}),`
`,(0,t.jsx)(n.p,{children:`Das hat praktische Folgen:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsx)(n.li,{children:`Ein Formular hält keine Kopie des bearbeiteten Datensatzes.`}),`
`,(0,t.jsx)(n.li,{children:`Eine Tabelle hält keine Kopie der Zeilen, die sie rendert.`}),`
`,(0,t.jsx)(n.li,{children:`Eine Toolbar braucht keine Props durch vier Schichten durchgereicht, nur um zu wissen, ob das Formular gültig ist.`}),`
`,(0,t.jsx)(n.li,{children:`Zurücksetzen ist eine Mutation des Modells, kein Rundgang durch den lokalen Zustand jeder Komponente.`}),`
`]}),`
`,(0,t.jsx)(n.p,{children:`Die Bibliothek verwendet React weiterhin normal: Es sind gewöhnliche React-18/19-Komponenten, gerendert von React, mit Hooks und Kontexten, wo die Implementierung sie braucht. Der Unterschied ist, wo die Quelle der Wahrheit sitzt. Das Render-Modell von React bleibt unverändert; Komponenten abonnieren Pfade ausdrücklich und aktualisieren sich nur, wenn sich die Pfade ändern, die sie interessieren.`}),`
`,(0,t.jsx)(n.p,{children:`Dadurch lässt sich das Modell außerdem leicht testen. Du kannst es mutieren, einen Validator aufrufen und das Ergebnis prüfen, ohne einen Komponentenbaum zu mounten.`}),`
`,(0,t.jsx)(n.h2,{id:`04--dslilize`,children:`04 — DSLilize`}),`
`,(0,t.jsx)(n.p,{children:`Wenn Daten der State sind, ist die nächste Frage naheliegend: Warum sollte die Seite selbst handverdrahtetes JSX sein?`}),`
`,(0,t.jsxs)(n.p,{children:[`HX liefert ein zweites Paket, `,(0,t.jsx)(n.code,{children:`@hxbl/page`}),`, das eine Seite als `,(0,t.jsx)(n.strong,{children:`lesbaren Baum aus einfachen Daten`}),` beschreibt. Eine Seite sieht aus wie die Seite:`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {page, flex, grid, input, select, table, button, label, renderPage} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` '@hxbl/page'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` tree`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` page.flex.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`vertical`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({gapY: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'md'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, $model: order}, [`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  grid.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`c12`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({gapX: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'md'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}, [`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    input`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({$field: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'customer.name'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, $label: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Customer'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, gridColumnSpan: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`6`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}),`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    select`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({$field: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'priority'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, $label: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Priority'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, gridColumnSpan: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`6`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, options: priorityOptions}),`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    table`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      $field: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'items'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      gridColumnSpan: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`12`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      headers: [{title: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'SKU'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}, {title: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Item'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}, {title: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Qty'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}],`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      columns: [`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        {content: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`label`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({$field: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'sku'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})},`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        {content: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`label`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({$field: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'name'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})},`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        {content: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`label`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({$field: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'quantity'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})}`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      ]`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    })`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ]),`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  button`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Submit'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, {color: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'primary'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, $events: {onClick: submit}})`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`]);`})}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` element`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` renderPage`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(tree);`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`Dieselben Namen, die du bereits aus der Komponentenbibliothek kennst — `,(0,t.jsx)(n.code,{children:`$model`}),`, `,(0,t.jsx)(n.code,{children:`$field`}),`, `,(0,t.jsx)(n.code,{children:`$visible`}),`, `,(0,t.jsx)(n.code,{children:`$disabled`}),`, `,(0,t.jsx)(n.code,{children:`$check`}),`, `,(0,t.jsx)(n.code,{children:`$change`}),` — funktionieren auf der Ebene des Baums. Konstruktoren liefern einfache Objekte und rendern selbst nie etwas. Die Laufzeit validiert den Baum und rendert ihn über dieselben echten `,(0,t.jsx)(n.code,{children:`@hxbl/components`}),`-Komponenten.`]}),`
`,(0,t.jsx)(n.p,{children:`„DSLilize“ ist das Verb, das wir dafür verwenden: eine Seite in eine lesbare, serialisierbare Beschreibung verwandeln. Es ist weiterhin TypeScript, weiterhin vom Compiler geprüft, weiterhin React unter der Haube — aber die Kompositionsebene sind Daten.`}),`
`,(0,t.jsx)(n.p,{children:`Warum ist das wichtig?`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Die Seite liest sich wie das Ergebnis.`}),` Layout, Felder, Tabellen und Aktionen sind in einem eingerückten Baum sichtbar, statt über Komponentendateien verstreut zu sein.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Die ganze Seite teilt sich ein Modell.`}),` Bindung, Validierung, reaktive Zustände und Aktionen erben von der Wurzel.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Sie ist als Daten inspizierbar.`}),` Weil der Baum aus einfachen Objekten besteht, kann Tooling ihn durchlaufen, validieren oder generieren.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Sie ist darauf ausgelegt, von Tools gelesen zu werden.`}),` Weil der Baum reine Daten sind, kann er inspiziert, validiert, serialisiert oder generiert werden — auch von einem KI-Agenten. Der nächste Abschnitt erklärt, wie das funktioniert.`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`Wir würden nicht behaupten, dass jede Anwendung Seiten als Bäume schreiben muss. `,(0,t.jsx)(n.code,{children:`@hxbl/components`}),` bleibt eine normale React-Komponentenbibliothek, und die DSL hat einen Ausweg (`,(0,t.jsx)(n.code,{children:`hxc`}),` / `,(0,t.jsx)(n.code,{children:`rc`}),`) für jede React-Komponente oder jedes native Tag. Aber für formular- und tabellenlastige Unternehmensseiten entfernt die Beschreibung der Seite als Daten eine weitere Klebeschicht.`]}),`
`,(0,t.jsx)(n.h2,{id:`vom-designer-oder-ba-zur-produktion-ohne-neuschreiben`,children:`Vom Designer oder BA zur Produktion, ohne Neuschreiben`}),`
`,(0,t.jsx)(n.p,{children:`Einer der teuersten Übergaben in einem Unternehmens-Softwareteam findet zwischen den Menschen statt, die die fachliche Seite verstehen, und den Menschen, die sie umsetzen.`}),`
`,(0,t.jsx)(n.p,{children:`Eine Business-Analystin oder ein Designer weiß, was der Bestellbildschirm enthalten soll: welche Felder zusammengehören, welche nach dem Absenden schreibgeschützt sind, wie die Tabelle unter dem Formular sitzt, welche Aktion einen Bestätigungsdialog öffnet, welche Validierungsmeldung erscheint, wenn der Kundenname zu kurz ist. Sie drücken das in einem Ticket, einem Figma-Frame, einer Tabelle oder einem Meeting aus. Ein Entwickler übersetzt es dann in React: Komponentenbaum, Zustand, Handler, Validierung, Overlays. Anforderungen ändern sich, der Figma-Frame ändert sich, das Ticket wird aktualisiert — und die React-Implementierung wird erneut übersetzt. Jeder Übersetzungsschritt verliert Details, und die Menschen, denen die Geschäftsregeln wichtig sind, können den Code, in dem diese Regeln leben, nicht lesen.`}),`
`,(0,t.jsx)(n.p,{children:`HX ändert das Medium dieser Übergabe.`}),`
`,(0,t.jsxs)(n.p,{children:[`Weil eine Seite ein einfacher Baum aus dokumentierten Knoten ist, kann ein Designer oder BA sie direkt beschreiben — von Hand, durch Bearbeiten eines Design-JSON-Artefakts oder mit einem KI-Assistenten, der das mitgelieferte Vokabular liest. Sie arbeiten mit denselben Konzepten, die die Implementierung verwendet: `,(0,t.jsx)(n.code,{children:`flex.vertical`}),`, `,(0,t.jsx)(n.code,{children:`grid.c12`}),`, `,(0,t.jsx)(n.code,{children:`input`}),` mit `,(0,t.jsx)(n.code,{children:`$label`}),`, `,(0,t.jsx)(n.code,{children:`table`}),` mit Spaltendefinitionen, ein `,(0,t.jsx)(n.code,{children:`button`}),`, dessen `,(0,t.jsx)(n.code,{children:`$events`}),` einen Dialog öffnet. Das Ergebnis ist kein Mockup, das später neu geschrieben werden muss. Es ist eine lesbare Seitenbeschreibung, die Struktur, Labels, Layout und Interaktionsabsicht bereits ausdrückt.`]}),`
`,(0,t.jsx)(n.p,{children:`Dann nimmt der Programmierer denselben Baum und vertieft ihn an Ort und Stelle:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[`ein Wurzel-`,(0,t.jsx)(n.code,{children:`$model`}),` binden und `,(0,t.jsx)(n.code,{children:`$field`}),`-Pfade hinzufügen;`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.code,{children:`$check`}),`-Validierung, `,(0,t.jsx)(n.code,{children:`$visible`}),`/`,(0,t.jsx)(n.code,{children:`$disabled`}),`/`,(0,t.jsx)(n.code,{children:`$readonly`}),`-Regeln und `,(0,t.jsx)(n.code,{children:`$change`}),`-Monitore hinzufügen;`]}),`
`,(0,t.jsxs)(n.li,{children:[`echte Event-Handler über `,(0,t.jsx)(n.code,{children:`$events`}),` und die `,(0,t.jsx)(n.code,{children:`context`}),`-API (`,(0,t.jsx)(n.code,{children:`overlay`}),`, `,(0,t.jsx)(n.code,{children:`checks`}),`, `,(0,t.jsx)(n.code,{children:`language`}),`, `,(0,t.jsx)(n.code,{children:`theme`}),`) anhängen;`]}),`
`,(0,t.jsx)(n.li,{children:`Platzhalteroptionen durch dynamische Quellen ersetzen, Pagination verbinden, Overlays und Toasts verdrahten;`}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.code,{children:`hxc`}),`/`,(0,t.jsx)(n.code,{children:`rc`}),`-Auswege hinzufügen, wo eine benutzerdefinierte React-Komponente benötigt wird.`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`Zwischen den beiden Stufen wird nichts weggeworfen. Der Unterschied zwischen „der Beschreibung des BA“ und „der Produktionsseite“ ist die Geschäftslogik selbst — Bindungen, Validierung, Handler, Daten — und nicht das Neuschreiben eines visuellen Artefakts in ein anderes Programmiermodell. Ein Designer kann den Baum noch lesen, nachdem der Programmierer fertig ist. Ein BA kann prüfen, ob die angeforderte Regel tatsächlich dort sitzt, wo er sie haben wollte. Wenn sich Anforderungen ändern, geschieht die Änderung an einem lesbaren Ort, und `,(0,t.jsx)(n.code,{children:`validatePage(tree)`}),` meldet strukturelle Fehler mit exakten Knotenpfaden, bevor jemand einen Browser öffnet.`]}),`
`,(0,t.jsx)(n.p,{children:`Diese Arbeitsteilung soll Designer oder Entwickler nicht ersetzen. Designer besitzen weiterhin visuelles Design, Interaktionsnuancen und Designsysteme; Entwickler besitzen weiterhin Architektur, Datenfluss, Performance und Produktionsqualität. Was verschwindet, ist die verlustbehaftete Übersetzungsschicht zwischen „was die Seite bedeutet“ und „was die Seite ist“. Der Seitenbaum ist beides. Das ist der Teil, der vielen Unternehmens-Teams gefehlt hat: eine gemeinsame, ausführbare Beschreibung des Bildschirms, die die Übergabe von der Fachsprache in den Produktionscode übersteht.`}),`
`,(0,t.jsx)(n.h2,{id:`von-grund-auf-ki-orientiert`,children:`Von Grund auf KI-orientiert`}),`
`,(0,t.jsxs)(n.p,{children:[`Viele Bibliotheken fügen inzwischen „KI-Unterstützung“ als dünne Hülle hinzu: ein Prompt, eine Dokumentationsseite, vielleicht ein MCP-Server. HX behandelt KI-Agenten als erstklassige Nutzer derselben Architektur, weil die vier obigen Ideen bereits etwas erzeugen, womit Agenten ungewöhnlich gut arbeiten können: `,(0,t.jsx)(n.strong,{children:`ein endliches Vokabular und einen Datenbaum, der vor dem Rendern validiert werden kann.`})]}),`
`,(0,t.jsxs)(n.p,{children:[`Die KI-Schicht wird in `,(0,t.jsx)(n.code,{children:`@hxbl/page`}),` als einzelnes JSON-Asset mitgeliefert, exportiert unter `,(0,t.jsx)(n.code,{children:`@hxbl/page/ai/vocabulary.json`}),`. Es ist keine nachträglich generierte Dokumentationsprosa; es ist der Vertrag, gegen den die Tests prüfen. Es enthält:`]}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`nodes`})}),` — jeden Seitenknoten und seine exakten Fabriken, Felder, Typen, Standardwerte, Validierungsregeln und Inhaltsregeln.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`guide`})}),` — wie man den Baum liest: Knotenform, DOM-Gruppen, `,(0,t.jsx)(n.code,{children:`$model`}),`-Weitergabe, Overlay-Vorlagen und -Referenzen.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`patterns`})}),` — aufgabenförmige Rezepte („wenn du X brauchst, kombiniere Knoten so“), einschließlich des End-to-End-Workflows von einer Benutzeranfrage zu einer verifizierten Seite: Zielgruppe kalibrieren, klärende Fragen mit Standardwerten stellen, zuerst ein strukturiertes Design-JSON schreiben, das ERO-Modell und den Seitenbaum ableiten, Lade-/Leer-/Fehlerzustände und Barrierefreiheit abdecken und dann das gerenderte Ergebnis im Browser visuell prüfen.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`reference`})}),` — exaktes Nachschlagematerial: Tokens, Abstandsmetriken, Grid-Regeln, Feldsemantik, Datenmodell-Regeln, i18n, Theming, Laufzeitverhalten und native Host-APIs.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`page_examples`})}),` — vollständige Beispiele, die ein strukturiertes Design-JSON mit der validierten Seiten-DSL für Listen-, Detail-/Bearbeitungs-, Erstell- und Dashboard-Seiten kombinieren.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`skill_materialization`})}),` — Anleitung, um Muster und Referenzeinträge in Host-Projekt-Skills zu überführen.`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`Daneben liefert das Paket eine `,(0,t.jsx)(n.code,{children:`AGENTS.md`}),`-Checkliste, die einem Agenten sagt, zuerst das Vokabular zu lesen, die am leichtesten falsch zu machenden Fallstricke auflistet (`,(0,t.jsx)(n.code,{children:`gridColumnSpan`}),` nur an direkten Grid-Kindern, Monitor-Objekte für modellgesteuerte `,(0,t.jsx)(n.code,{children:`$visible`}),`/`,(0,t.jsx)(n.code,{children:`$disabled`}),`, `,(0,t.jsx)(n.code,{children:`valueFormat`}),`-Regeln für Datum/Uhrzeit, `,(0,t.jsx)(n.code,{children:`hxc`}),` vs. `,(0,t.jsx)(n.code,{children:`rc`}),` und so weiter) und dokumentiert, wie man eine Seite verifiziert.`]}),`
`,(0,t.jsx)(n.p,{children:`Warum funktioniert das besser, als einem Agenten eine große Komponentenbibliothek zu geben und zu hoffen?`}),`
`,(0,t.jsxs)(n.ol,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Die Grammatik ist geschlossen und explizit.`}),` Ein Agent muss nicht raten, ob eine Prop `,(0,t.jsx)(n.code,{children:`paddingY`}),` oder `,(0,t.jsx)(n.code,{children:`paddingT`}),` heißt, ob ein Wert ein Token oder eine Pixelzahl ist oder welche `,(0,t.jsx)(n.code,{children:`data-hx-*`}),`-Attribute von der Bibliothek verwaltet werden. Das Vokabular listet die akzeptierten Felder und gültigen Werte für jeden Knoten auf.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Seiten sind serialisierbar.`}),` Weil eine Seite ein Baum aus einfachen Objekten ist, kann ein Agent ein strukturiertes Design-JSON erzeugen, es dann in einen Seitenbaum verwandeln, ihn validieren und seine Entscheidungen erklären. Die Gestalt auf dem Bildschirm bleibt die Gestalt in den Daten.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Fehler sind strukturiert, keine Ausnahmen.`}),` `,(0,t.jsx)(n.code,{children:`validatePage(tree)`}),` liefert einen Collector, dessen `,(0,t.jsx)(n.code,{children:`.result()`}),` `,(0,t.jsx)(n.code,{children:`{valid, errors}`}),` ergibt; `,(0,t.jsx)(n.code,{children:`renderPage`}),` / `,(0,t.jsx)(n.code,{children:`renderRoot`}),` rendern eine nummerierte Liste `,(0,t.jsx)(n.code,{children:`Path=..., Message=...`}),`, wenn ein Baum ungültig ist, statt den Agenten mit einem leeren Bildschirm oder einem Stacktrace zurückzulassen. Die Validierung ist außerhalb der Produktion standardmäßig aktiv und kann ausdrücklich umgeschaltet werden.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Die Laufzeit verweist Agenten zurück auf die Quelle der Wahrheit.`}),` Jede Validierung oder jedes Rendern protokolliert eine nur in der Entwicklung sichtbare Hinweismeldung, die auf das Vokabular und den Agenten-Leitfaden zeigt (konfigurierbar über `,(0,t.jsx)(n.code,{children:`configHxPageAiGuidance`}),`), sodass ein Agent den Vertrag anhand einer fehlschlagenden Seite entdecken kann, statt das Internet zu durchsuchen.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Das Vokabular ist getestet, nicht nur ein Wunsch.`}),` `,(0,t.jsx)(n.code,{children:`test/ai-spec.test.ts`}),` stellt sicher, dass die Feldtabellen, gemeinsamen Felder und DOM-Gruppen mit den Laufzeitknoten synchron bleiben und dass jedes Muster wohlgeformt ist. Der Abnahmestandard ist explizit: Ein Agent muss in der Lage sein, jeden Knoten korrekt zu verwenden, native Fähigkeiten zu entdecken, Seiten ohne Ausprobieren zu gestalten und den Liefer-Workflow allein anhand von `,(0,t.jsx)(n.code,{children:`vocabulary.json`}),` zu befolgen.`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`Die Bindung funktioniert in derselben Richtung. `,(0,t.jsx)(n.code,{children:`$model`}),` und `,(0,t.jsx)(n.code,{children:`$field`}),` sind Strings, die Pfade in ein einfaches Objekt tragen (`,(0,t.jsx)(n.code,{children:`order.customer`}),`, `,(0,t.jsx)(n.code,{children:`items.[0].quantity`}),`), sodass ein Agent dasselbe Modell mit gewöhnlichen JSON-Operationen lesen und schreiben kann und jede an einen Pfad gebundene Komponente sich selbst aktualisiert. Das gemeinsame Vokabular über `,(0,t.jsx)(n.code,{children:`@hxbl/components`}),`, `,(0,t.jsx)(n.code,{children:`@hxbl/data`}),` und `,(0,t.jsx)(n.code,{children:`@hxbl/page`}),` bedeutet, dass ein Agent die Regeln einmal lernt und sie gleichermaßen auf Eingabefelder, Tabellen, Picker, Layout-Container und Overlays anwendet.`]}),`
`,(0,t.jsx)(n.p,{children:`Das bedeutet nicht, dass HX-Seiten „KI-generiert“ sind oder dass ein Agent den Entwickler ersetzt. Es bedeutet, dass die Bibliothek einen maschinenlesbaren Vertrag, deterministische Validierung und eine kleine Menge komponierbarer Primitive bereitstellt, statt Verhalten hinter impliziten Komponentenkonventionen zu verbergen. Das ist auch für Menschen nützlich, die eine unbekannte Codebasis lesen — dasselbe Vokabular, mit dem ein Agent eine Seite korrekt baut, macht den Seitenbaum für ein neues Teammitglied lesbar.`}),`
`,(0,t.jsx)(n.h2,{id:`styling-ohne-kämpfe`,children:`Styling ohne Kämpfe`}),`
`,(0,t.jsx)(n.p,{children:`React-State ist nicht der einzige Ort, an dem Komponentenbibliotheken Reibung erzeugen. Styling ist der andere.`}),`
`,(0,t.jsxs)(n.p,{children:[`HX verwendet kein CSS-in-JS. Komponenten rendern einfaches DOM und stellen ihre Styling-Oberfläche über `,(0,t.jsx)(n.code,{children:`data-hx-*`}),`-Attribute bereit:`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`button`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  data-hx-button`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  data-hx-color`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"danger"`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  data-hx-button-variant`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"solid"`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  data-hx-disabled`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`""`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  Delete`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`</`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`button`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]})]})})}),`
`,(0,t.jsx)(n.p,{children:`Zustände wie Hover, Fokus, Aktiv, Deaktiviert und Geprüft sind ebenfalls Attribute, sodass CSS nativ auf Zustände reagiert — dieselbe Regel deckt Mausfokus und Tastaturfokus ab.`}),`
`,(0,t.jsx)(n.p,{children:`Zwei weitere Entscheidungen machen Überschreibungen langweilig:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Slot-Custom-Properties.`}),` Jeder visuelle Wert ist eine `,(0,t.jsx)(n.code,{children:`--hx-*`}),`-Custom-Property. Umgestalten bedeutet meist, ein Token oder einen Slot neu zu definieren (`,(0,t.jsx)(n.code,{children:`--hx-button-font-family`}),`, `,(0,t.jsx)(n.code,{children:`--hx-bg-color-this-default`}),`), statt eine Spezifitätskette zu bekämpfen.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Eine Cascade-Layer.`}),` Jedes HX-Stylesheet lebt in `,(0,t.jsx)(n.code,{children:`@layer hx`}),`. Ungeschichtetes Anwendungs-CSS gewinnt immer, unabhängig von der Spezifität — kein `,(0,t.jsx)(n.code,{children:`!important`}),`, keine `,(0,t.jsx)(n.code,{children:`:where()`}),`-Tricks, kein Wettrüsten zur Codegenerierungszeit.`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`Die Bibliothek setzt außerdem nur das zurück, was sie besitzt: `,(0,t.jsx)(n.code,{children:`box-sizing`}),` und `,(0,t.jsx)(n.code,{children:`position: relative`}),` sind auf `,(0,t.jsx)(n.code,{children:`[data-hx-root]`}),` / `,(0,t.jsx)(n.code,{children:`[data-hx-portal-root]`}),` beschränkt, und der Reset von `,(0,t.jsx)(n.code,{children:`html`}),` / `,(0,t.jsx)(n.code,{children:`body`}),` ist optional. HX in eine bestehende App einzufügen kann das Box-Modell der Host-Seite nicht stillschweigend verändern.`]}),`
`,(0,t.jsxs)(n.p,{children:[`Diese Entscheidungen sind Teil der API. Wenn du `,(0,t.jsx)(n.code,{children:`sx`}),`-Props und Laufzeit-Style-Objekte bevorzugst, wird sich HX meinungsstark und niedrigschwellig anfühlen. Wenn du vorhersehbares CSS bevorzugst, das du in den Devtools lesen kannst, wird es wie eine Erleichterung wirken.`]}),`
`,(0,t.jsx)(n.h2,{id:`was-ist-enthalten`,children:`Was ist enthalten`}),`
`,(0,t.jsx)(n.p,{children:`Der Stack liefert derzeit drei Pakete:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`@hxbl/data`})}),` — das reaktive Modell mit pfadadressierten Änderungs-Events und ohne Laufzeitabhängigkeiten.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`@hxbl/components`})}),` — React-Komponenten: Eingabefelder und formatierte Eingabefelder, Checkboxen und Radios, Selects, ein DateTimePicker mit mehreren Kalendern, Buttons und Aktionsleisten, Layout-Primitive, Panels, Tabs, Tabellen und Pagination, Overlays (Dialog, Drawer, Alert, Toast, Popup), Upload, Tooltips, Hooks und Hilfsfunktionen. Rund 35 Komponenten, alle mit demselben Prop-Vokabular, `,(0,t.jsx)(n.code,{children:`data-hx-*`}),`-Attributen und derselben Cascade-Layer.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`@hxbl/page`})}),` — die Seiten-DSL, Laufzeitvalidierung, Overlays und Layout-Konstruktoren sowie das KI-Vokabular.`]}),`
`]}),`
`,(0,t.jsx)(n.p,{children:`Einige Funktionen verdienen besondere Erwähnung:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`DateTimePicker mit mehreren Kalendern.`}),` Über den gregorianischen Kalender hinaus unterstützt der Picker Kalender-Provider wie den japanischen Kalender mit Epochen, den buddhistischen, chinesischen, hebräischen, äthiopischen, islamischen und persischen Kalender, mit Kopfzeilen, Monatsnamen und Epochenbehandlung pro Kalender. Jeder Provider wird ausdrücklich aktiviert, und Tastatur- und Zeigernavigation teilen sich einen Hervorhebungszustand, sodass die Maus niemals einen Interaktionspfad hat, den die Tastatur nicht hat.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Tabellen, die an das Modell gebunden sind.`}),` Zeilen-Arrays, Spaltendefinitionen und Zellen binden über denselben `,(0,t.jsx)(n.code,{children:`$field`}),`-Mechanismus wie Eingabefelder. Ein Feld in einem Formular zu bearbeiten und in einem anderen Panel oder in einer Tabelle anzuzeigen erfordert keinen Synchronisationscode.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Typisierte Design-Tokens.`}),` Props verwenden Token-Vereinigungen (`,(0,t.jsx)(n.code,{children:`paddingX="md"`}),`, `,(0,t.jsx)(n.code,{children:`color="primary"`}),`, `,(0,t.jsx)(n.code,{children:`borderRadius="md"`}),`), die 1:1 auf CSS-Custom-Properties abbilden. Ad-hoc-Pixelwerte gehen über `,(0,t.jsx)(n.code,{children:`style`}),`, nicht über die Token-API.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Provider-beschränkte Event-Kanäle.`}),` Popups, Selects, Picker, Upload und Aktionen kommunizieren intern über beschränkte Event-Emitter, statt den Zustand in einen Root-Provider zu heben.`]}),`
`]}),`
`,(0,t.jsx)(n.h2,{id:`die-kompromisse`,children:`Die Kompromisse`}),`
`,(0,t.jsx)(n.p,{children:`HX ist kein direkter Ersatz für eine Bibliothek kontrollierter Komponenten und versucht es auch nicht zu sein. Es einzuführen bedeutet, seine Meinungen zu übernehmen:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Das Modell ist meinungsstark.`}),` HX liefert seine eigene Datenschicht und seinen eigenen Bindungsstil. Wenn deine Anwendung bereits einen Zustandscontainer hat, den du liebst, steckt HX sich nicht wie eine Formularbibliothek hinein.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Das Modell lebt außerhalb des Render-Zyklus von React.`}),` Eine Mutation des Modells rendert den Baum nicht von selbst neu; Komponenten abonnieren Pfade ausdrücklich. Das macht Aktualisierungen gezielt und Logik testbar, ist aber ein anderes Denkmodell als `,(0,t.jsx)(n.code,{children:`useState`}),`.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`CSS ist Teil der API.`}),` Umgestalten bedeutet, CSS gegen dokumentierte Attribute und Custom Properties zu schreiben. Es gibt keine JavaScript-Styling-Prop als Rückfalloption.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Das Ökosystem ist jung.`}),` HX ist bei Version 0.1.x. Die Komponentenoberfläche ist umfangreich, aber Community und Drittanbieter-Integrationen bilden sich noch.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Es ist ein voller Stack, kein Widget-Paket.`}),` Die vier Ideen sind zusammen nützlicher als einzeln. Wenn du nur einen Button brauchst, ist ein größeres Ökosystem vielleicht die bessere Wahl.`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`Auch die Lizenz lohnt sich vor der Einführung: Nichtkommerzielle Nutzung ist unter MIT-Bedingungen lizenziert, während die kommerzielle Nutzung eine kostenlose Registrierung und Zertifizierung pro Projekt erfordert. Die kommerzielle Registrierung ist kostenlos; die genauen Bedingungen findest du in der `,(0,t.jsx)(n.code,{children:`LICENSE`}),` des Repositorys.`]}),`
`,(0,t.jsx)(n.h2,{id:`für-wen-ist-es`,children:`Für wen ist es?`}),`
`,(0,t.jsx)(n.p,{children:`HX ist für Teams gebaut, die datenintensive interne Anwendungen in React schreiben: Auftragsverwaltung, Backoffice-Formulare, konfigurierbare Tabellen, mehrstufige Workflows und Seiten, die ein Modell, Validierung, Aktionen und Overlays kombinieren. Es ist außerdem ein Experiment damit, wie eine Komponentenbibliothek aussieht, wenn Datenschicht, Bindungsvertrag und Seitenbeschreibung zusammen entworfen werden, statt in drei separaten Bibliotheken angebaut zu werden.`}),`
`,(0,t.jsx)(n.p,{children:`Es ist außerdem für Teams, in denen Designer, Business-Analysten und Entwickler an derselben Unternehmensseite arbeiten müssen: Der Seitenbaum ist für alle drei lesbar, und der Entwickler kann vertiefen, was BA oder Designer beschrieben haben, statt von einem Screenshot neu anzufangen.`}),`
`,(0,t.jsxs)(n.p,{children:[`Wenn du jemals einen Datensatz in React-State kopiert hast, nur damit ein Formular ihn bearbeiten kann, ein `,(0,t.jsx)(n.code,{children:`useEffect`}),` geschrieben hast, um einen Button aufgrund eines Felds zu deaktivieren, oder gegen `,(0,t.jsx)(n.code,{children:`!important`}),` gekämpft hast, um eine Drittanbieter-Komponente umzugestalten, lohnt sich ein Blick auf HX.`]}),`
`,(0,t.jsx)(n.h2,{id:`links`,children:`Links`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Landing Page:`}),` `,(0,t.jsx)(n.a,{href:`https://hxbl.vercel.app/`,children:`https://hxbl.vercel.app/`})]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Dokumentation:`}),` `,(0,t.jsx)(n.a,{href:`https://botlikes456.github.io/hx/`,children:`https://botlikes456.github.io/hx/`})]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Storybook (Komponenten):`}),` `,(0,t.jsx)(n.a,{href:`https://hxbl-storybook.vercel.app/components/`,children:`https://hxbl-storybook.vercel.app/components/`})]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Storybook (Seiten-DSL):`}),` `,(0,t.jsx)(n.a,{href:`https://hxbl-storybook.vercel.app/page/`,children:`https://hxbl-storybook.vercel.app/page/`})]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`GitHub:`}),` `,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx`,children:`https://github.com/botlikes456/hx`})]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`npm:`}),` `,(0,t.jsx)(n.a,{href:`https://www.npmjs.com/package/@hxbl/data`,children:(0,t.jsx)(n.code,{children:`@hxbl/data`})}),` · `,(0,t.jsx)(n.a,{href:`https://www.npmjs.com/package/@hxbl/components`,children:(0,t.jsx)(n.code,{children:`@hxbl/components`})}),` · `,(0,t.jsx)(n.a,{href:`https://www.npmjs.com/package/@hxbl/page`,children:(0,t.jsx)(n.code,{children:`@hxbl/page`})})]}),`
`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsx)(n.code,{children:(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`npm`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` install`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` @hxbl/components`})]})})})})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}export{a as default,n as frontmatter,r as source};