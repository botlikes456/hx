# WithCheck

## Utilizzo base

HOC di validazione e componente messaggio autonomo. Valida i dati del modello tramite funzioni `handle` personalizzate attivate dal monitoraggio reattivo dei campi.

---

## HxWithCheck (HOC)

Avvolge qualsiasi componente reattivo con validazione. Internamente si iscrive ai cambiamenti dei campi tramite `ERO.on()`, chiama la funzione `handle` quando i campi monitorati cambiano e mostra il risultato come messaggio di errore/avviso sotto il componente avvolto.

Ci sono due punti di ingresso:

- `HxWithCheckWithSupplyOn(C, options)` fornisce il percorso da monitorare al momento della creazione tramite `options.$supplyOn` obbligatorio.
- `HxWithCheck(C)` fornisce `$supplyOn` per istanza tramite le prop.

Quando entrambi sono presenti, l'`options.$supplyOn` di creazione ha la precedenza sulla prop di istanza.

```tsx
import { HxWithCheckWithSupplyOn } from '@hxbl/components';

// Creation-time $supplyOn supplies the monitor path for rules that omit `on`
const ValidatedInput = HxWithCheckWithSupplyOn(HxInput, {
  $supplyOn: props => props.$field
});

<ValidatedInput
  $model={form}
  $field="email"
  $check={{
    handle: (event, model) => {
      const v = model.email;
      if (!v) return 'Email is required';
      if (!/^[^\s@]+@[^\s@]+$/.test(v)) return 'Invalid email format';
      return undefined;  // pass
    },
  }}
/>
```

Con `HxWithCheck(C)`, passa invece `$supplyOn` su ogni istanza:

```tsx
import { HxWithCheck } from '@hxbl/components';

const ValidatedInput = HxWithCheck(HxInput);

<ValidatedInput
  $model={form}
  $field="email"
  $supplyOn={props => props.$field}
  $check={{ handle: validateEmail }}
/>
```

### Props

| Prop | Tipo | Predefinito | Descrizione |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modello reattivo |
| `$check` | `DynamicCheck` | — | Controllo di validazione (una singola regola), vedi DynamicCheck sotto |
| `$supplyOn` | `(props: P) => string \| string[]` | — | Restituisce il/i percorso/i di campo da monitorare; usato come `on` per i controlli che omettono il proprio `on`. Disponibile su `HxWithCheck`; le opzioni di creazione hanno la precedenza |
| `alwaysKeepMessageDOM` | `boolean` | `false` | Renderizza sempre l'elemento DOM del messaggio per evitare spostamenti di layout |
| `$domCheckBox` | attributi HTML | — | Attributi extra sul wrapper `<div>` |
| `$domCheckMsg` | attributi HTML | — | Attributi extra sullo `<span>` del messaggio |

Viene accettata anche ogni prop del componente avvolto e inoltrata ad esso. L'HOC risolve `$visible`, `$disabled` e `$readonly` da solo — le stesse forme booleana / funzione / monitor di qualsiasi altro componente (la forma a funzione viene valutata al mount / ri-render del padre e non segue i cambiamenti del modello; usa la forma a monitor per cambiamenti guidati dal modello) — e passa i booleani risolti verso il basso, così il componente avvolto e il wrapper `<div>` concordano sempre sullo stato. Le prop di layout (`fGrow`, `fAlignSelf`, `gRow`, `gRows`, `gCol`, `gCols`, `gJustifySelf`, `gAlignSelf`) vengono consumate dal wrapper invece che dal componente avvolto, e i valori risolti `data-hx-visible`, `data-hx-disabled`, `data-hx-readonly` vengono scritti sul `<div data-hx-with-check-box="">` del wrapper di layout insieme ad esse, così il wrapper può essere stilizzato dall'esterno. Il wrapper porta anche `data-hx-with-check=""`, ma solo quando è dichiarata una regola `$check`.

### DynamicCheck

```ts
interface DynamicCheck<T extends object> {
  on?: string | string[];          // field path(s) to monitor; $supplyOn applies when omitted
  handle: MonitorCheckFunc<T>;     // validation function
  scopes?: string | string[];      // scopes of the manual dispatches that run this rule
}

type MonitorCheckFunc<T> = (
  event: ValueChangedEvent,        // the change event that triggered validation, or the manual one
  model: HxObject<T>,              // the reactive model
  context: HxContext               // component context
) => HxCheckResult;

type HxCheckResult =
  | undefined                      // pass — no error
  | string                         // error message (shown in red)
  | { level: 'warn' | 'error'; message: ReactNode };  // message with level
```

`$check` accetta una singola regola. Esegui più controlli sullo stesso campo dentro un unico `handle` e restituisci il primo errore; quando il controllo dipende da altri campi, elencali tutti in `on`.

- **`on`**: Quali percorsi di campo del modello monitorare. Quando omesso, l'HOC usa `$supplyOn` — l'opzione di creazione su `HxWithCheckWithSupplyOn` o la prop `$supplyOn` su `HxWithCheck` (tipicamente il `$field` del componente avvolto). Senza nessuno dei due, la regola non viene eseguita sui cambiamenti di valore: viene registrato un avviso e la regola viene eseguita solo quando viene [inviata manualmente](#manual-check). Solo i componenti predefiniti (creati con `HxWithCheckWithSupplyOn(HxInput, HxWithCheckWithSingleFieldOptions)`) forniscono automaticamente `$field`.
- **`handle`**: Chiamata quando un campo monitorato cambia e quando la regola viene inviata manualmente. Restituisci `undefined` per passare, una `string` per un messaggio di errore o `{ level, message }` per messaggi di livello warn/error (warn=giallo, error=rosso).
- **`scopes`**: Limita la regola agli invii manuali che nominano uno di questi ambiti; i cambiamenti di valore lo ignorano. Vedi [Controllo manuale](#manual-check).

### Pattern comuni

```tsx
// Single-field validation (omitting `on` — only works when $supplyOn is provided)
<ValidatedInput
  $model={form}
  $field="email"
  $check={{
    handle: (event, model) => {
      if (!model.email) return 'Required';
      return undefined;
    },
  }}
/>

// Multi-field validation (explicit `on`)
<ValidatedInput
  $model={form}
  $field="confirmPassword"
  $check={{
    on: ['password', 'confirmPassword'],
    handle: (event, model) => {
      if (model.password !== model.confirmPassword) return 'Passwords do not match';
      return undefined;
    },
  }}
/>

// Several checks on one field: one handle returns the first failure
<ValidatedInput
  $model={form}
  $field="username"
  $check={{
    handle: (event, model) => {
      if (!model.username) return 'Username is required';
      if (model.username.length < 3) return 'At least 3 characters';
      return undefined;
    },
  }}
/>

// Warning-level message (yellow, non-blocking)
$check={{
  handle: (event, model) => {
    if (model.stock < 10) return { level: 'warn', message: 'Low stock' };
    return undefined;
  },
}}
```

### alwaysKeepMessageDOM

Quando è `true`, l'elemento DOM del messaggio esiste sempre (con testo vuoto quando non c'è errore). Ciò evita spostamenti di layout quando i messaggi di validazione compaiono/scompaiono.

Si applica solo quando è dichiarata una regola `$check`: senza un `handle` non null il flag non ha effetto e non viene renderizzato alcun DOM del messaggio.

```tsx
<ValidatedInput
  $model={form} $field="email"
  $check={{ handle: validateEmail }}
  alwaysKeepMessageDOM
/>
```

### Controllo manuale

Ogni componente validato registra la propria regola con il provider, quindi una chiamata le esegue tutte, ad esempio all'invio. `useHxContext().checks.check(callback, options?)` esegue le regole registrate e aggiorna i loro messaggi. La callback riceve un oggetto e viene invocata in modo asincrono: quando una regola ha restituito un messaggio chiama `callback({ hasError: true, errors })` dopo che tutte le regole sono state eseguite e i messaggi sono stati renderizzati; quando nessuna regola ha restituito un messaggio chiama `callback({ hasError: false })` una volta eseguite le regole. `options` accetta `scopes` (stesse forme di `$check.scopes`), più `autofocus` e `ignoreWarn`, i cui valori predefiniti provengono da `configHxWithCheckContext`.

- `hasError` è `true` quando almeno una regola ha restituito un messaggio. Un livello `warn` conta.
- `errors` elenca i risultati nell'ordine in cui le regole sono state eseguite, ciascuno `{ error, context, el }`: l'`HxCheckResultWithLevel`, il contesto del componente che l'ha sollevato e l'elemento del suo messaggio.
- `el` aiuta solo a scorrere fino al messaggio o a focalizzarlo. È l'elemento del messaggio una volta renderizzato, ed è assente quando la regola non renderizza alcun messaggio.
- `scopes` seleziona le regole da eseguire. Una regola con `scopes` viene eseguita solo per un invio che ne nomina uno. Una regola con `HxAnyCheckScope` nei suoi `scopes`, o senza `scopes`, viene eseguita a ogni invio. Un invio senza `scopes`, o con `HxAnyCheckScope` nel suo array, esegue ogni regola.

Ogni regola ha un budget di invocazione pari a `invokeTimeout` (predefinito 100 ms, minimo 100). Una regola che genera un errore in modo sincrono, o che non risponde entro il budget, fa fallire l'invio in modalità chiusa: la callback riceve `{ hasError: true, errors: [] }`. `errors` è intenzionalmente vuoto anziché un elenco parziale, quindi tratta `hasError: true` senza errori come "una regola non è potuta essere valutata".

```tsx
const context = useHxContext();

// run every rule, save when none of them returned a message
const onSave = () => {
  context.checks.check(({ hasError }) => {
    if (!hasError) save();
  });
};

// run the rules of the "save" scope, and every rule that runs on every dispatch
context.checks.check(onChecked, { scopes: 'save' });
```

```tsx
// a rule that only the "save" dispatch runs
$check={{ scopes: ['save'], handle: (event, model) => model.agreed ? undefined : 'Confirm the terms' }}
```

La regola riceve un evento di cambiamento il cui `pathToParent` è `HxManualCheckField`, perché nessun valore è cambiato.

---

## HxCheckMessage

Messaggio di validazione autonomo — utile quando il messaggio deve apparire separatamente dall'input o per validazioni incrociate non legate a un singolo input.

```tsx
<HxCheckMessage
  $model={form}
  $check={{
    on: ['password', 'confirmPassword'],
    handle: (event, model) => {
      if (model.password !== model.confirmPassword) return 'Passwords do not match';
      return undefined;
    },
  }}
  $checkProps={{}}
  $supplyOn={() => ['password', 'confirmPassword']}
/>
```

### Props

| Prop | Tipo | Predefinito | Descrizione |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modello reattivo |
| `$check` | `DynamicCheck` | — | Controllo di validazione (una singola regola) |
| `$checkProps` | `P` | — | Prop inoltrate a `$supplyOn` |
| `$supplyOn` | `(props: P) => string \| string[]` | — | Restituisce il/i percorso/i di campo da monitorare; usato come `on` per i controlli che non specificano il proprio `on` |
| `alwaysKeepMessageDOM` | `boolean` | `false` | Renderizza sempre il DOM del messaggio |

Mentre un messaggio è mostrato, l'elemento porta `data-hx-checked="warn"` o `data-hx-checked="error"`.

---

## Componenti validati predefiniti

Ciascuno creato tramite `HxWithCheckWithSupplyOn(BaseComponent, HxWithCheckWithSingleFieldOptions)` (le varianti textarea e upload sono wrapper scritti a mano). Accettano tutte le prop del componente base più `$check`, `alwaysKeepMessageDOM`, `$domCheckBox`, `$domCheckMsg`:

| Componente | Base |
|-----------|------|
| `HxWithCheckInput` | `HxInput` |
| `HxWithCheckFormatInput` | `HxFormatInput` |
| `HxWithCheckTextarea` | `HxTextarea` |
| `HxWithCheckSelect` | `HxSelect` |
| `HxWithCheckCheckbox` | `HxCheckbox` |
| `HxWithCheckRadio` | `HxRadio` |
| `HxWithCheckMCheckbox` | `HxMCheckbox` |
| `HxWithCheckMRadio` | `HxMRadio` |
| `HxWithCheckMSelect` | `HxMSelect` |
| `HxWithCheckDateTimePicker` | `HxDateTimePicker` |
| `HxWithCheckTable` | `HxTable` |
| `HxWithCheckUpload` | `HxUpload` |

---

## Creazione di un componente validato personalizzato

```tsx
import { HxWithCheck, HxWithCheckWithSupplyOn } from '@hxbl/components';

// Creation-time $supplyOn (takes precedence over the instance prop)
const ValidatedCustom = HxWithCheckWithSupplyOn(MyComponent, {
  $supplyOn: (props) => props.$field,  // monitors the component's own $field by default
});

// Per-instance $supplyOn through props
const ValidatedCustomPerInstance = HxWithCheck(MyComponent);
<ValidatedCustomPerInstance $supplyOn={(props) => props.$field} />
```

Quando `$supplyOn` è fornito — sia come opzione di creazione su `HxWithCheckWithSupplyOn` sia come prop di istanza su `HxWithCheck` — qualsiasi `DynamicCheck` che omette `on` lo userà come percorso di monitoraggio. Se entrambi sono forniti, vince l'opzione di creazione. È così che funziona `HxWithCheckInput` — `on` viene inferito da `$field`.

## Configurazione globale

```ts
import { configHxWithCheck, configHxWithCheckContext } from '@hxbl/components';
configHxWithCheck({ alwaysKeepMessageDOM: false });
// defaults used by the manual dispatch
configHxWithCheckContext({ autoFocusFirst: true, ignoreWarn: false, invokeTimeout: 100 });
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxInput, HxWithCheckWithSupplyOn} from '@hxbl/components';

const ValidatedInput = HxWithCheckWithSupplyOn(HxInput, {
	$supplyOn: props => props.$field
});
const model = ERO.reactive({email: ''});

export default () => (
	<div style={{width: 240}}>
		<ValidatedInput
			$model={model}
			$field="email"
			placeholder="you@example.com"
			$check={{
				handle: (_event, m) => (m as {email?: string}).email ? void 0 : 'Email is required'
			}}
		/>
	</div>
);
```
