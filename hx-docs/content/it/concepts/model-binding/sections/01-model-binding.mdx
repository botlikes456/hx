# Binding del modello

Il modello proviene da [`@hxbl/data`](/data/overview); i componenti vi si collegano tramite due prop, `$model` e `$field`. Questa pagina descrive cos'è il modello e le regole di binding condivise da tutti i componenti.

## Cos'è un modello reattivo

`reactive()` avvolge un oggetto semplice in un `Proxy`. Le letture e le scritture vengono intercettate, gli oggetti annidati vengono avvolti all'accesso e ogni modifica emette un evento con il vecchio valore, il nuovo valore e il percorso dalla radice:

```ts
import {ERO, reactive} from '@hxbl/data';

const state = reactive({user: {name: 'John'}});

ERO.on(state, 'user.name', event => {
    console.log(event.oldValue, '->', event.newValue);
});

state.user.name = 'Jane'; // listener fires
```

L'oggetto radice deve essere un oggetto; gli array sono supportati come proprietà annidate, non come radice. I percorsi indirizzano l'albero con la notazione a punti (`user.name`, `items.[0].name`) e guidano sia l'accesso ai valori (`ERO.getValue` / `ERO.setValue`) sia le sottoscrizioni (`ERO.on`). Vedi la [panoramica di `@hxbl/data`](/data/overview) per l'intera API del livello dati.

## Come i componenti usano i dati reattivi

### Il pattern `$model` / `$field`

Ogni componente in grado di gestire form accetta:

- `$model` — un oggetto reattivo (`HxObject<T>`).
- `$field` — un percorso all'interno di quell'oggetto (`ModelPath<T> | HxDataPath`).

Il componente legge con `ERO.getValue(model, field)` e scrive con `ERO.setValue(model, field, value)`, oppure con `ERO.setValueSilent()` quando la scrittura non deve emettere eventi di cambio (ad esempio, il debounce degli input).

```tsx
const model = reactive({user: {name: 'John', role: 'admin'}});

<HxInput $model={model} $field="user.name"/>
<HxSelect $model={model} $field="user.role" options={roles}/>
```

### Auto-propagazione del modello

`$model` viene propagato ai discendenti tramite `DOMUtils.interposeToChildren()`. Dichiaralo una volta sola su un contenitore e i suoi figli possono collegarsi con il solo `$field`:

```tsx
<HxPanel $model={form} title="Profile">
    <HxInput $field="user.name"/>
    <HxSelect $field="user.role" options={roles}/>
</HxPanel>
```

Se nessun antenato fornisce `$model`, un figlio collegato riceve `undefined` e genera un errore quando legge il campo. Ciò è intenzionale: un controllo con un `$field` ma senza modello non ha alcun valore da mostrare o scrivere, quindi la configurazione errata emerge subito invece di renderizzare un input vuoto. Un `$field` che si risolve in `null` è diverso: il contenitore materializza `{}` in quello slot e il figlio rimane collegato.

### Forme del percorso di campo

`$field` usa la stessa notazione di `@hxbl/data`, risolta rispetto al `$model` del componente:

| Forma | Esempio | Significato |
|------|---------|---------|
| Percorso a punti | `user.name` | Relativo a `$model` |
| Relativo con punti | `./name`, `../name` | Scende da / risale a partire da `$model` |
| Assoluto | `/user.name` | Dalla radice reattiva; i segmenti usano comunque `.` |

```tsx
const model = reactive({user: {name: 'John'}});

<HxInput $model={model} $field="user.name"/>
<HxInput $model={model.user} $field="./name"/>
<HxInput $model={model.user} $field="/user.name"/>
```

Tutte e tre le forme collegano lo stesso campo. I caratteri jolly (`*`) sono solo pattern per eventi; non sono accettati in `$field`.

### Prop di stato reattivo

`$visible`, `$disabled` e `$readonly` accettano tre forme:

- `boolean` — una costante.
- `(model) => boolean` — valutata al mount e quando la sua identità cambia; non viene rivalutata quando il modello cambia, quindi si adatta a valori che restano statici per tutta la durata del render del padre.
- `{on, handle, default}` — un monitor. `on` è un percorso del modello o un array di percorsi, `handle(event, model, context)` viene eseguito quando uno di essi cambia e `default` fornisce il valore iniziale. `$visible` vale `true` per impostazione predefinita; `$disabled` e `$readonly` valgono `false`.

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

Il valore iniziale proviene da `default`; `handle` non viene eseguito per ricavarlo. Un gestore di monitor deve trattare il modello come di sola lettura.

### Sottoscrizioni granulari

I componenti si iscrivono ai percorsi che usano effettivamente, tramite `ERO.on`. `useDataMonitor` traduce le prop di stato precedenti in sottoscrizioni sui percorsi dichiarati e chiama `forceUpdate()` solo quando `visible` / `disabled` / `readonly` cambia davvero, oppure quando un gestore `$change` richiede una ripetizione del render. I binding di valore si iscrivono direttamente al proprio percorso `$field` — `HxLabel`, ad esempio, registra un listener sul percorso collegato in modo che le scritture esterne al modello aggiornino il testo.

Una mutazione quindi risveglia i componenti collegati a quel percorso, non l'intero albero React. Per questo un modello grande può essere condiviso da molti componenti senza trasformare ogni battuta di tasto in un render di tutto l'albero. Il costo è che il modello non è stato di React: React non noterà una mutazione diretta a meno che un componente non vi sia iscritto.
