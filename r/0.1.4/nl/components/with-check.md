# WithCheck

## Basisgebruik

Validatie-HOC en zelfstandige berichtcomponent. Valideert modelgegevens via aangepaste `handle`-functies die worden getriggerd door reactieve veldbewaking.

---

## HxWithCheck (HOC)

Omhult elke reactieve component met validatie. Abonneert zich intern op veldwijzigingen via `ERO.on()`, roept de `handle`-functie aan wanneer bewaakte velden veranderen, en toont het resultaat als een fout-/waarschuwingsbericht onder de omhulde component.

Er zijn twee ingangspunten:

- `HxWithCheckWithSupplyOn(C, options)` levert het monitorpad bij creatie via het vereiste `options.$supplyOn`.
- `HxWithCheck(C)` levert `$supplyOn` per instantie via props.

Wanneer beide aanwezig zijn, heeft de `options.$supplyOn` van bij creatie voorrang boven de instantieprop.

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

Met `HxWithCheck(C)` geef je in plaats daarvan `$supplyOn` op elke instantie mee:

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

| Prop | Type | Standaard | Beschrijving |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Reactief model |
| `$check` | `DynamicCheck` | — | Validatiecontrole (één regel), zie DynamicCheck hieronder |
| `$supplyOn` | `(props: P) => string \| string[]` | — | Geeft veldpad(en) terug om te bewaken; gebruikt als `on` voor controles die hun eigen `on` weglaten. Beschikbaar op `HxWithCheck`; opties van bij creatie hebben voorrang |
| `alwaysKeepMessageDOM` | `boolean` | `false` | Altijd het bericht-DOM-element renderen om layoutverschuiving te voorkomen |
| `$domCheckBox` | HTML attributes | — | Extra attributen op de wrapper-`<div>` |
| `$domCheckMsg` | HTML attributes | — | Extra attributen op het bericht-`<span>` |

Elke prop van de omhulde component wordt ook geaccepteerd en doorgegeven. De HOC resolveert `$visible`, `$disabled` en `$readonly` zelf — dezelfde booleaanse / functie- / monitorvormen als elke andere component (de functievorm wordt geëvalueerd bij mount / opnieuw renderen van de parent en volgt geen modelwijzigingen; gebruik de monitorvorm voor modelgestuurde wijzigingen) — en geeft de geresolveerde booleans door, zodat de omhulde component en de wrapper-`<div>` altijd dezelfde status aanhouden. De layoutprops (`fGrow`, `fAlignSelf`, `gRow`, `gRows`, `gCol`, `gCols`, `gJustifySelf`, `gAlignSelf`) worden verbruikt door de wrapper in plaats van de omhulde component, en de geresolveerde `data-hx-visible`, `data-hx-disabled`, `data-hx-readonly` worden samen daarmee op de layoutwrapper `<div data-hx-with-check-box="">` geschreven, zodat de wrapper van buitenaf kan worden gestyled. De wrapper draagt ook `data-hx-with-check=""`, maar alleen wanneer een `$check`-regel is gedeclareerd.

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

`$check` neemt één regel. Voer meerdere controles van hetzelfde veld uit binnen één `handle` en geef de eerste fout terug; wanneer de controle van andere velden afhangt, zet ze allemaal in `on`.

- **`on`**: Welk(e) modelveldpad(en) te bewaken. Wanneer weggelaten, gebruikt de HOC `$supplyOn` — de creatieoptie op `HxWithCheckWithSupplyOn` of de prop `$supplyOn` op `HxWithCheck` (meestal het `$field` van de omhulde component). Zonder beide draait de regel niet bij waardewijzigingen: er wordt een waarschuwing gelogd, en de regel draait alleen wanneer deze [handmatig wordt geactiveerd](#manual-check). Alleen de vooraf gebouwde componenten (gemaakt met `HxWithCheckWithSupplyOn(HxInput, HxWithCheckWithSingleFieldOptions)`) leveren `$field` automatisch.
- **`handle`**: Wordt aangeroepen wanneer een bewaakt veld verandert, en wanneer de regel handmatig wordt geactiveerd. Geef `undefined` terug om te slagen, een `string` voor een foutbericht, of `{ level, message }` voor berichten op waarschuwings-/foutniveau (warn=geel, error=rood).
- **`scopes`**: Beperkt de regel tot handmatige dispatches die een van deze scopes noemen; waardewijzigingen negeren dit. Zie [Handmatige controle](#manual-check).

### Algemene patronen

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

Wanneer `true`, bestaat het bericht-DOM-element altijd (met lege tekst wanneer er geen fout is). Dit voorkomt layoutverschuiving wanneer validatieberichten verschijnen/verdwijnen.

Het geldt alleen wanneer een `$check`-regel is gedeclareerd: zonder een niet-null `handle` heeft de vlag geen effect en wordt er helemaal geen bericht-DOM gerenderd.

```tsx
<ValidatedInput
  $model={form} $field="email"
  $check={{ handle: validateEmail }}
  alwaysKeepMessageDOM
/>
```

### Handmatige controle

Elke gevalideerde component registreert zijn regel bij de provider, zodat één aanroep ze allemaal uitvoert, bijvoorbeeld bij verzenden. `useHxContext().checks.check(callback, options?)` voert de geregistreerde regels uit en werkt hun berichten bij. De callback ontvangt één object en wordt asynchroon aangeroepen: wanneer een regel een bericht teruggeeft, roept deze `callback({ hasError: true, errors })` aan nadat elke regel is uitgevoerd en de berichten zijn gerenderd; wanneer geen regel een bericht teruggeeft, roept deze `callback({ hasError: false })` aan zodra de regels zijn uitgevoerd. `options` accepteert `scopes` (dezelfde vormen als `$check.scopes`), plus `autofocus` en `ignoreWarn`, waarvan de standaardwaarden uit `configHxWithCheckContext` komen.

- `hasError` is `true` wanneer ten minste één regel een bericht teruggeeft. Een `warn`-niveau telt mee.
- `errors` somt de resultaten op in de volgorde waarin de regels zijn uitgevoerd, elk `{ error, context, el }`: de `HxCheckResultWithLevel`, de context van de component die deze heeft opgeworpen, en het element van zijn bericht.
- `el` helpt alleen bij scrollen naar of focussen op het bericht. Het is het berichtelement zodra dat element is gerenderd, en ontbreekt wanneer de regel geen bericht rendert.
- `scopes` selecteert de uit te voeren regels. Een regel met `scopes` draait alleen voor een dispatch die een van deze noemt. Een regel met `HxAnyCheckScope` in zijn `scopes`, of zonder `scopes`, draait bij elke dispatch. Een dispatch zonder `scopes`, of met `HxAnyCheckScope` in zijn array, draait elke regel.

Elke regel heeft een aanroepbudget van `invokeTimeout` (standaard 100 ms, minimum 100). Een regel die synchroon gooit, of niet binnen het budget rapporteert, laat de dispatch fail-closed mislukken: de callback krijgt `{ hasError: true, errors: [] }`. `errors` is opzettelijk leeg in plaats van een gedeeltelijke lijst, dus behandel `hasError: true` zonder errors als "een regel kon niet worden geëvalueerd".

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

De regel ontvangt een change-event waarvan `pathToParent` gelijk is aan `HxManualCheckField`, omdat er geen waarde is veranderd.

---

## HxCheckMessage

Zelfstandig validatiebericht — handig wanneer het bericht apart van de invoer moet verschijnen, of voor validatie over meerdere velden die niet aan één invoer is gekoppeld.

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

| Prop | Type | Standaard | Beschrijving |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Reactief model |
| `$check` | `DynamicCheck` | — | Validatiecontrole (één regel) |
| `$checkProps` | `P` | — | Props die aan `$supplyOn` worden doorgegeven |
| `$supplyOn` | `(props: P) => string \| string[]` | — | Geeft veldpad(en) terug om te bewaken; gebruikt als `on` voor controles die geen eigen `on` opgeven |
| `alwaysKeepMessageDOM` | `boolean` | `false` | Altijd bericht-DOM renderen |

Terwijl een bericht wordt getoond, draagt het element `data-hx-checked="warn"` of `data-hx-checked="error"`.

---

## Vooraf gebouwde gevalideerde componenten

Elk gemaakt via `HxWithCheckWithSupplyOn(BaseComponent, HxWithCheckWithSingleFieldOptions)` (de textarea- en uploadvarianten zijn handgeschreven wrappers). Ze accepteren alle props van de basiscomponent plus `$check`, `alwaysKeepMessageDOM`, `$domCheckBox`, `$domCheckMsg`:

| Component | Basis |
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

## Een aangepaste gevalideerde component maken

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

Wanneer `$supplyOn` is opgegeven — als creatieoptie op `HxWithCheckWithSupplyOn` of als instantieprop op `HxWithCheck` — gebruikt elke `DynamicCheck` die `on` weglaat het als monitorpad. Wanneer beide zijn opgegeven, wint de creatieoptie. Zo werkt `HxWithCheckInput`: `on` wordt afgeleid uit `$field`.

## Globale configuratie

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
