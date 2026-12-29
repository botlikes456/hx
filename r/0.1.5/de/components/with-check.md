# WithCheck

## Grundlegende Verwendung

Validierungs-HOC und eigenständige Nachrichtenkomponente. Validiert Modelldaten über benutzerdefinierte `handle`-Funktionen, die durch reaktive Feldüberwachung ausgelöst werden.

---

## HxWithCheck (HOC)

Umschließt jede reaktive Komponente mit Validierung. Abonniert intern Feldänderungen über `ERO.on()`, ruft die `handle`-Funktion beim Ändern beobachteter Felder auf und zeigt das Ergebnis als Fehler-/Warnmeldung unter der umschlossenen Komponente an.

Es gibt zwei Einstiegspunkte:

- `HxWithCheckWithSupplyOn(C, options)` liefert den Monitorpfad zur Erstellungszeit über das erforderliche `options.$supplyOn`.
- `HxWithCheck(C)` liefert `$supplyOn` pro Instanz über Props.

Wenn beide vorhanden sind, hat das `options.$supplyOn` aus der Erstellungszeit Vorrang vor der Instanz-Prop.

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

Mit `HxWithCheck(C)` gibst du `$supplyOn` stattdessen an jeder Instanz an:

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

| Prop | Typ | Standard | Beschreibung |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Reaktives Modell |
| `$check` | `DynamicCheck` | — | Validierungsprüfung (eine einzelne Regel), siehe DynamicCheck unten |
| `$supplyOn` | `(props: P) => string \| string[]` | — | Gibt zu beobachtende Feldpfad(e) zurück; wird als `on` für Prüfungen verwendet, die kein eigenes `on` angeben. Verfügbar auf `HxWithCheck`; Optionen zur Erstellungszeit haben Vorrang |
| `alwaysKeepMessageDOM` | `boolean` | `false` | Das Nachrichten-DOM-Element immer rendern, um Layoutverschiebungen zu vermeiden |
| `$domCheckBox` | HTML-Attribute | — | Zusätzliche Attribute am Wrapper-`<div>` |
| `$domCheckMsg` | HTML-Attribute | — | Zusätzliche Attribute am Nachrichten-`<span>` |

Jede Prop der umschlossenen Komponente wird ebenfalls akzeptiert und an sie weitergeleitet. Das HOC löst `$visible`, `$disabled` und `$readonly` selbst auf — in denselben Boolean-/Funktions-/Monitor-Formen wie jede andere Komponente (die Funktionsform wird beim Mounten / Neu-Rendern des Elternteils ausgewertet und folgt keinen Modelländerungen; verwende für modellgesteuerte Änderungen die Monitor-Form) — und reicht die aufgelösten Booleans nach unten weiter, sodass die umschlossene Komponente und der Wrapper-`<div>` immer denselben Zustand haben. Die Layout-Props (`fGrow`, `fAlignSelf`, `gRow`, `gRows`, `gCol`, `gCols`, `gJustifySelf`, `gAlignSelf`) werden vom Wrapper statt von der umschlossenen Komponente konsumiert, und die aufgelösten `data-hx-visible`, `data-hx-disabled`, `data-hx-readonly` werden zusammen mit ihnen auf den Layout-Wrapper `<div data-hx-with-check-box="">` geschrieben, sodass der Wrapper von außen gestaltet werden kann. Der Wrapper trägt außerdem `data-hx-with-check=""`, aber nur, wenn eine `$check`-Regel deklariert ist.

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

`$check` nimmt eine einzelne Regel. Führe mehrere Prüfungen desselben Felds innerhalb eines `handle` aus und gib den ersten Fehlschlag zurück; wenn die Prüfung von anderen Feldern abhängt, liste sie alle in `on` auf.

- **`on`**: Welcher Modellfeldpfad bzw. welche Pfade beobachtet werden. Wenn weggelassen, verwendet das HOC `$supplyOn` — die Erstellungsoption auf `HxWithCheckWithSupplyOn` oder die `$supplyOn`-Prop auf `HxWithCheck` (typischerweise das `$field` der umschlossenen Komponente). Mit keinem von beiden läuft die Regel nicht bei Wertänderungen: Es wird eine Warnung protokolliert, und die Regel läuft nur, wenn sie [manuell ausgelöst wird](#manual-check). Nur die vorgefertigten Komponenten (erstellt mit `HxWithCheckWithSupplyOn(HxInput, HxWithCheckWithSingleFieldOptions)`) liefern `$field` automatisch.
- **`handle`**: Wird aufgerufen, wenn sich ein beobachtetes Feld ändert und wenn die Regel manuell ausgelöst wird. Gib `undefined` zurück, um zu bestehen, einen `string` für eine Fehlermeldung oder `{ level, message }` für Warn-/Fehlermeldungen (warn=gelb, error=rot).
- **`scopes`**: Beschränkt die Regel auf manuelle Auslösungen, die einen dieser Scopes nennen; Wertänderungen ignorieren es. Siehe [Manuelle Prüfung](#manual-check).

### Häufige Muster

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

Wenn `true`, existiert das Nachrichten-DOM-Element immer (mit leerem Text, wenn kein Fehler vorliegt). Dies verhindert Layoutverschiebungen, wenn Validierungsmeldungen erscheinen/verschwinden.

Es gilt nur, wenn eine `$check`-Regel deklariert ist: Ohne nicht-null `handle` hat das Flag keine Wirkung, und es wird überhaupt kein Nachrichten-DOM gerendert.

```tsx
<ValidatedInput
  $model={form} $field="email"
  $check={{ handle: validateEmail }}
  alwaysKeepMessageDOM
/>
```

### Manuelle Prüfung

Jede validierte Komponente registriert ihre Regel beim Provider, sodass ein Aufruf alle ausführt, zum Beispiel beim Absenden. `useHxContext().checks.check(callback, options?)` führt die registrierten Regeln aus und aktualisiert ihre Meldungen. Der Callback erhält ein Objekt und wird asynchron aufgerufen: Wenn eine Regel eine Meldung zurückgegeben hat, ruft er `callback({ hasError: true, errors })` auf, nachdem jede Regel gelaufen ist und die Meldungen gerendert wurden; wenn keine Regel eine Meldung zurückgegeben hat, ruft er `callback({ hasError: false })` auf, sobald die Regeln gelaufen sind. `options` akzeptiert `scopes` (dieselben Formen wie `$check.scopes`) sowie `autofocus` und `ignoreWarn`, deren Standardwerte aus `configHxWithCheckContext` stammen.

- `hasError` ist `true`, wenn mindestens eine Regel eine Meldung zurückgegeben hat. Eine `warn`-Stufe zählt dazu.
- `errors` listet die Ergebnisse in der Reihenfolge, in der die Regeln liefen, jeweils `{ error, context, el }`: das `HxCheckResultWithLevel`, der Kontext der Komponente, die es ausgelöst hat, und das Element ihrer Meldung.
- `el` hilft nur beim Scrollen zur Meldung oder beim Fokussieren der Meldung. Es ist das Meldungselement, sobald dieses gerendert ist, und fehlt, wenn die Regel keine Meldung rendert.
- `scopes` wählt die auszuführenden Regeln aus. Eine Regel mit `scopes` läuft nur für eine Auslösung, die einen davon nennt. Eine Regel mit `HxAnyCheckScope` in ihren `scopes` oder ohne `scopes` läuft bei jeder Auslösung. Eine Auslösung ohne `scopes` oder mit `HxAnyCheckScope` in ihrem Array führt jede Regel aus.

Jede Regel hat ein Aufrufbudget von `invokeTimeout` (Standard 100 ms, Minimum 100). Eine Regel, die synchron wirft oder nicht innerhalb des Budgets zurückmeldet, lässt die Auslösung geschlossen fehlschlagen: Der Callback erhält `{ hasError: true, errors: [] }`. `errors` ist absichtlich leer und keine Teilliste, behandele `hasError: true` ohne Fehler daher als „eine Regel konnte nicht ausgewertet werden“.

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

Die Regel erhält ein Change-Event, dessen `pathToParent` `HxManualCheckField` ist, da sich kein Wert geändert hat.

---

## HxCheckMessage

Eigenständige Validierungsmeldung — nützlich, wenn die Meldung getrennt von der Eingabe erscheinen soll oder für feldübergreifende Validierung, die nicht an eine einzelne Eingabe gebunden ist.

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

| Prop | Typ | Standard | Beschreibung |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Reaktives Modell |
| `$check` | `DynamicCheck` | — | Validierungsprüfung (eine einzelne Regel) |
| `$checkProps` | `P` | — | Props, die an `$supplyOn` weitergeleitet werden |
| `$supplyOn` | `(props: P) => string \| string[]` | — | Gibt zu beobachtende Feldpfad(e) zurück; wird als `on` für Prüfungen verwendet, die kein eigenes `on` angeben |
| `alwaysKeepMessageDOM` | `boolean` | `false` | Nachrichten-DOM immer rendern |

Solange eine Meldung angezeigt wird, trägt das Element `data-hx-checked="warn"` oder `data-hx-checked="error"`.

---

## Vorgefertigte validierte Komponenten

Jede wird über `HxWithCheckWithSupplyOn(BaseComponent, HxWithCheckWithSingleFieldOptions)` erstellt (die Textarea- und Upload-Varianten sind handgeschriebene Wrapper). Sie akzeptieren alle Props der Basiskomponente plus `$check`, `alwaysKeepMessageDOM`, `$domCheckBox`, `$domCheckMsg`:

| Komponente | Basis |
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

## Eine eigene validierte Komponente erstellen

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

Wenn `$supplyOn` angegeben ist — entweder als Erstellungsoption auf `HxWithCheckWithSupplyOn` oder als Instanz-Prop auf `HxWithCheck` —, verwendet jedes `DynamicCheck`, das `on` weglässt, dieses als Monitorpfad. Wenn beide angegeben sind, gewinnt die Erstellungsoption. So funktioniert `HxWithCheckInput` — `on` wird aus `$field` abgeleitet.

## Globale Konfiguration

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
