# Vergleich

HX ist kein direkter Ersatz für eine Bibliothek kontrollierter Komponenten. Die Unterschiede lassen sich am besten in drei Schichten betrachten: gegenüber Komponentenbibliotheken im Allgemeinen, gegenüber React-Bibliotheken im Besonderen und gegenüber Vue-/Angular-Bibliotheken, deren Frameworks bereits Reaktivität mitbringen.

## Unterschiede zu allgemeinen Komponentenbibliotheken

Die meisten Komponentenbibliotheken sind Sammlungen von Widgets: Jede Komponente erhält Props und sendet Events aus, und die Anwendung entscheidet, wo der Zustand lebt und wie er zwischen Komponenten wandert. HX nimmt zu dieser Frage Stellung — es liefert eine Datenschicht zusammen mit den Komponenten und macht die Bindung zu einem Teil der Komponenten-API.

| Aspekt | Allgemeine Komponentenbibliotheken | HX |
|---------|-------------------------------|----|
| Zustandsverantwortung | Angelegenheit der Anwendung; Komponenten sind meist zustandslos | `@hxbl/data` gehört zur selben Paketfamilie wie die Komponenten |
| Datenbindung | Props und Events; Zwei-Wege-Bindung bleibt der App oder einer Formularbibliothek überlassen | `$model` + `$field` direkt an der Komponente |
| Synchronisation zwischen Komponenten | Die App reicht Daten nach unten oder führt einen gemeinsamen Store ein | Das Modell sendet Änderungs-Events auf Pfadebene; jede Komponente, die diesen Pfad abonniert hat, aktualisiert sich |
| Styling | Unterschiedlich: CSS/SCSS, Klassennamen, CSS-in-JS | `data-hx-*`-Attribute und CSS-Custom-Properties in einer Cascade-Layer |
| Zusätzliche Laufzeit | Oft eine Styling-Laufzeit und/oder eine Formularbibliothek | Keine CSS-in-JS-Laufzeit, keine Formularbibliothek |
| Meinungsstärke | Lässt dir meist die Wahl der Zustandsverwaltung | Schreibt das Modell und die Bindungsart vor |

Die Synchronisation zwischen Komponenten ist kein separates Feature, das der Bindung aufgesetzt ist; sie ergibt sich aus dem Event-System des Modells. Ein Schreibvorgang über den Proxy sendet ein Änderungs-Event aus, das den Pfad, den alten Wert und den neuen Wert mitführt. Jede Komponente, die diesen Pfad — oder einen passenden Wildcard-Pfad — abonniert hat, empfängt das Event und aktualisiert sich, wo auch immer sie im React-Baum sitzt:

```tsx
const model = reactive({user: {name: 'Ada'}});

<HxInput $model={model} $field="user.name"/>   // writes through the proxy
<HxLabel $model={model} $field="user.name"/>   // subscribed with ERO.on
<HxButton
    $model={model}
    text="Save"
    $disabled={{on: 'user.name', handle: (_event, m) => m.user.name === '', default: m => m.user.name === ''}}
/>
```

Dabei ist weder ein gemeinsamer Kontext noch ein Event-Bus oder ein erneutes Rendern des Parents beteiligt. Genau diesen Teil überlässt eine allgemeine Komponentenbibliothek der Anwendung: Sie legt fest, wo ein Wert gespeichert wird, aber nicht, wie der Rest der UI von der Änderung erfährt.

Die Folge ist eine schmalere, meinungsstärkere Bibliothek. Steuerelemente, Labels, Tabellen und Picker bleiben von selbst konsistent, aber die Anwendung übernimmt das Modellsystem, statt HX in einen beliebigen Zustandscontainer einzustecken.

## Unterschiede zu React-Komponentenbibliotheken

React-Komponentenbibliotheken folgen üblicherweise der Konvention kontrollierter Komponenten: Eine Komponente erhält `value` und ruft `onChange` auf, und die Anwendung speichert den Wert in React-State oder einem Store. HX ersetzt diesen Vertrag durch ein veränderliches Proxy-Modell.

| Aspekt | Typische React-Komponentenbibliotheken | HX |
|---------|-----------------------------------|----|
| Feldwert | `value` + `onChange` pro Feld | `$model` + `$field`; die Komponente liest und schreibt das Modell |
| Zustandsverantwortung | In React-State gehoben, oft in einer Formularbibliothek und einem Server-Cache dupliziert | Ein reaktives Objekt; jede gebundene Komponente teilt es |
| Aktualisierungen | Ein Zustands-Schreibvorgang rendert den Subtree der besitzenden Komponente neu | Abonnements auf Pfadebene; nur die an den geänderten Pfad gebundenen Komponenten aktualisieren sich |
| Zusammengehörige Felder | Handler lesen und aktualisieren andere Zustandsausschnitte | Jede Komponente kann jeden Pfad jederzeit lesen |
| Formulare | Formik, React Hook Form oder handgeschriebene Handler werden häufig ergänzt | `HxWithCheck` und die Formular-Kontext-APIs sind integriert |
| Styling | CSS-in-JS oder generierte Klassennamen sind üblich | `data-hx-*`-Attribute und CSS-Custom-Properties |
| Kopplung | Das UI-Paket ist von jeder Zustandsbibliothek unabhängig | Die Komponenten sind um `@hxbl/data` herum entworfen |

Das Render-Modell von React bleibt unverändert: Das Modell ist kein React-State, und React verfolgt es nicht automatisch. Komponenten abonnieren die von ihnen genutzten Pfade mit `ERO.on` und aktualisieren sich, wenn sich diese Pfade ändern. Das nächste React-Denkmuster ist der veränderliche Store einer Formularbibliothek — aber dasselbe Modell unterstützt auch Tabellen, Picker, Panels und einfache Labels, nicht nur das Absenden von Formularen.

## Unterschiede zu Vue- und Angular-Bibliotheken

Vue und Angular bieten bereits Reaktivität auf Framework-Ebene, und ihre Komponentenbibliotheken bauen darauf auf. HX bringt eine vergleichbare Idee zu React, aber als ausdrückliches, pfadadressiertes Modell und nicht als impliziter Teil des Render-Systems.

| Aspekt | Vue-/Angular-Komponentenbibliotheken | HX |
|---------|-----------------------------------|----|
| Quelle der Reaktivität | Vue: `reactive()` / `ref()`; Angular: RxJS-Observables, Formularsteuerelemente und Signals | Ein Proxy-Modell aus `@hxbl/data` mit Änderungs-Events auf Pfadebene |
| Bindungssyntax | Vue: `v-model`; Angular: `[(ngModel)]` oder `formControlName` | `$model` + `$field` mit einem String-Pfad |
| Änderungsverfolgung | Vue verfolgt Abhängigkeiten während des Renderns; Angular nutzt Change Detection, Observables oder Signals | Komponenten abonnieren Pfade ausdrücklich mit `ERO.on`; React-State ist nicht beteiligt |
| Validierung | Formularmodule des Frameworks oder Drittanbieter-Validatoren | `HxWithCheck` und Formular-Kontext-APIs, getrennt vom Modell |
| Framework-Kopplung | An die Framework-Laufzeit gebunden (Template-Compiler, DI, Change Detection) | Die Datenschicht ist frameworkunabhängig; die Komponenten sind React-only |

Entwicklerinnen und Entwickler aus Vue werden das Proxy-basierte Modell wiedererkennen, aber HX verfolgt Abhängigkeiten nicht automatisch während des Renderns: Eine Komponente muss die Pfade abonnieren, die sie anzeigt. Entwicklerinnen und Entwickler aus Angular, die von Reactive Forms kommen, werden die ausdrücklichen Pfade und die Trennung von Modell und Validierung wiedererkennen, aber es gibt kein `FormGroup`-Objekt, keine Observable-Pipeline und keine Dependency Injection zu lernen.

Der rote Faden: Vue und Angular machen Reaktivität zu einem Framework-Primitiv; HX verpackt sie als ausdrückliche Datenschicht, in die React-Komponenten sich Pfad für Pfad einwählen.
