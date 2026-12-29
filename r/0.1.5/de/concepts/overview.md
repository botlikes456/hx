# Warum reaktive Daten

HX-Komponenten folgen nicht dem Muster kontrollierter Komponenten. Ein Formularsteuerelement wird nicht durch eine `value`-Prop plus einen `onChange`-Callback gesteuert; es bindet sich direkt an ein veränderliches, Proxy-basiertes Modell aus [`@hxbl/data`](/data/overview). Das Modell ist die einzige Quelle der Wahrheit und wird von jeder Komponente geteilt, die darauf zeigt.

Dies ist der größte architektonische Unterschied zwischen HX und den meisten React-Komponentenbibliotheken, und er prägt, wie Anwendungen mit HX geschrieben werden.

## Der Ausgangspunkt: kontrollierte Komponenten

Bei einer Bibliothek kontrollierter Komponenten verwaltet die Anwendung den Formularzustand in React-State. Jedes Feld benötigt einen Wert und einen Änderungs-Handler, und zusammengehörige Felder benötigen Handler, die sich gegenseitig lesen und aktualisieren:

```tsx
const [user, setUser] = useState({name: '', email: ''});

<Input
  value={user.name}
  onChange={event => setUser({...user, name: event.target.value})}
/>
<Input
  value={user.email}
  onChange={event => setUser({...user, email: event.target.value})}
/>
```

Dieselben Daten müssen oft in eine übergeordnete Komponente gehoben, wieder nach unten gereicht, in eine Formularbibliothek kopiert und mit einem Server-Cache synchron gehalten werden. Jede Kopie ist ein weiterer Ort, an dem der Wert abweichen kann.

## Die reaktive Alternative

Mit HX verwaltet die Anwendung ein reaktives Objekt. Komponenten lesen und schreiben es über Pfade:

```tsx
import {reactive} from '@hxbl/data';

const user = reactive({name: '', email: ''});

<HxInput $model={user} $field="name"/>
<HxInput $model={user} $field="email"/>
<HxLabel $model={user} $field="name"/>
```

Es gibt keinen Änderungs-Handler zu schreiben, kein Objekt-Spread bei jedem Tastendruck und keine zweite Kopie der Feldwerte. Tippen in einem der Eingabefelder aktualisiert das Modell; alles andere, was an denselben Pfad gebunden ist, sieht den neuen Wert. Geschäftslogik kann `user.name` jederzeit direkt lesen, ohne React nach dem aktuellen Zustand zu fragen.

Der Kompromiss ist bewusst gewählt: Das Modell lebt außerhalb des Render-Zyklus von React. Eine Mutation löst nicht von sich aus ein erneutes Rendern des Baums aus — Komponenten abonnieren die Pfade, die sie brauchen, wie in [Modellbindung](/concepts/model-binding) beschrieben.
