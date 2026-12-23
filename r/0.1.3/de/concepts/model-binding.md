# Modellbindung

Das Modell stammt aus [`@hxbl/data`](/data/overview); die Komponenten binden sich über zwei Props daran, `$model` und `$field`. Diese Seite beschreibt, was das Modell ist und welche Bindungsregeln für alle Komponenten gelten.

## Was ein reaktives Modell ist

`reactive()` kleidet ein gewöhnliches Objekt in einen `Proxy`. Lesezugriffe und Schreibzugriffe werden abgefangen, verschachtelte Objekte werden beim Zugriff umhüllt, und jede Änderung sendet ein Event aus, das den alten Wert, den neuen Wert und den Pfad von der Wurzel mitführt:

```ts
import {ERO, reactive} from '@hxbl/data';

const state = reactive({user: {name: 'John'}});

ERO.on(state, 'user.name', event => {
    console.log(event.oldValue, '->', event.newValue);
});

state.user.name = 'Jane'; // listener fires
```

Das Wurzelobjekt muss ein Objekt sein; Arrays werden als verschachtelte Eigenschaften unterstützt, nicht als Wurzel. Pfade adressieren den Baum mit Punktnotation (`user.name`, `items.[0].name`) und steuern sowohl den Wertzugriff (`ERO.getValue` / `ERO.setValue`) als auch Abonnements (`ERO.on`). Die vollständige API der Datenschicht findest du in der [`@hxbl/data`-Übersicht](/data/overview).

## Wie Komponenten reaktive Daten nutzen

### Das `$model` / `$field`-Muster

Jede formularfähige Komponente akzeptiert:

- `$model` — ein reaktives Objekt (`HxObject<T>`).
- `$field` — einen Pfad in dieses Objekt (`ModelPath<T> | HxDataPath`).

Die Komponente liest mit `ERO.getValue(model, field)` und schreibt mit `ERO.setValue(model, field, value)` oder mit `ERO.setValueSilent()`, wenn der Schreibvorgang keine Änderungs-Events auslösen soll (zum Beispiel beim Entprellen von Eingaben).

```tsx
const model = reactive({user: {name: 'John', role: 'admin'}});

<HxInput $model={model} $field="user.name"/>
<HxSelect $model={model} $field="user.role" options={roles}/>
```

### Automatische Weitergabe des Modells

`$model` wird über `DOMUtils.interposeToChildren()` an nachfolgende Komponenten weitergegeben. Deklariere es einmal an einem Container, und seine Kinder können sich allein mit `$field` binden:

```tsx
<HxPanel $model={form} title="Profile">
    <HxInput $field="user.name"/>
    <HxSelect $field="user.role" options={roles}/>
</HxPanel>
```

Wenn kein Vorfahre `$model` bereitstellt, erhält ein gebundenes Kind `undefined` und wirft einen Fehler, sobald es das Feld liest. Das ist beabsichtigt: Ein Steuerelement mit einem `$field`, aber ohne Modell hat keinen Wert zum Anzeigen oder Schreiben, sodass die Fehlkonfiguration sofort auffällt, statt ein leeres Eingabefeld zu rendern. Ein `$field`, das zu `null` aufgelöst wird, ist etwas anderes — der Container materialisiert `{}` in diesem Slot, und das Kind bleibt gebunden.

### Schreibweisen für Feldpfade

`$field` verwendet dieselbe Notation wie `@hxbl/data` und wird relativ zum `$model` der Komponente aufgelöst:

| Form | Beispiel | Bedeutung |
|------|---------|---------|
| Punktpfad | `user.name` | Relativ zu `$model` |
| Punktrelativ | `./name`, `../name` | Von `$model` absteigen / von `$model` aufsteigen |
| Absolut | `/user.name` | Von der reaktiven Wurzel aus; Segmente verwenden weiterhin `.` |

```tsx
const model = reactive({user: {name: 'John'}});

<HxInput $model={model} $field="user.name"/>
<HxInput $model={model.user} $field="./name"/>
<HxInput $model={model.user} $field="/user.name"/>
```

Alle drei binden dasselbe Feld. Wildcards (`*`) sind nur Event-Muster; in `$field` werden sie nicht akzeptiert.

### Reaktive Zustands-Props

`$visible`, `$disabled` und `$readonly` akzeptieren drei Formen:

- `boolean` — eine Konstante.
- `(model) => boolean` — wird beim Mounten und beim Ändern seiner Identität ausgewertet; es wird nicht bei Modelländerungen neu ausgewertet und eignet sich daher für Werte, die während der Lebensdauer des Parent-Renderings statisch bleiben.
- `{on, handle, default}` — ein Monitor. `on` ist ein Modellpfad oder ein Array von Pfaden, `handle(event, model, context)` läuft, wenn sich einer davon ändert, und `default` liefert den Anfangswert. `$visible` ist standardmäßig `true`; `$disabled` und `$readonly` sind standardmäßig `false`.

```tsx
<HxButton
    text="Save"
    $disabled={{on: 'dirty', handle: (_event, model) => !model.dirty, default: model => !model.dirty}}
/>
<HxInput
    $model={form}
    $field="name"
    $readonly={{on: 'locked', handle: (_event, model) => model.locked, default: model => model.locked}}
/>
```

Der Anfangswert kommt aus `default`; `handle` wird nicht ausgeführt, um ihn abzuleiten. Ein Monitor-Handler muss das Modell als schreibgeschützt behandeln.

### Feingranulare Abonnements

Komponenten abonnieren die Pfade, die sie tatsächlich verwenden, über `ERO.on`. `useDataMonitor` übersetzt die obigen Zustands-Props in Abonnements auf ihre deklarierten Pfade und ruft `forceUpdate()` nur auf, wenn sich `visible` / `disabled` / `readonly` tatsächlich ändert oder ein `$change`-Handler ein Neuzeichnen anfordert. Wertbindungen abonnieren ihren `$field`-Pfad direkt — `HxLabel` registriert beispielsweise einen Listener auf dem gebundenen Pfad, sodass externe Modellschreibzugriffe den Text aktualisieren.

Eine Mutation weckt daher die Komponenten, die an diesen Pfad gebunden sind, nicht den gesamten React-Baum. Deshalb kann ein großes Modell von vielen Komponenten geteilt werden, ohne dass jeder Tastendruck ein baumweites Rendering auslöst. Der Preis dafür ist, dass das Modell kein React-State ist: React bemerkt eine direkte Mutation nicht, es sei denn, eine Komponente hat sie abonniert.
