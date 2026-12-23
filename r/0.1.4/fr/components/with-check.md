# WithCheck

## Utilisation de base

HOC de validation et composant de message autonome. Valide les données du modèle via des fonctions `handle` personnalisées déclenchées par la surveillance réactive des champs.

---

## HxWithCheck (HOC)

Enveloppe n’importe quel composant réactif avec validation. S’abonne en interne aux changements de champs via `ERO.on()`, appelle la fonction `handle` lorsque les champs surveillés changent, et affiche le résultat sous forme de message d’erreur ou d’avertissement sous le composant enveloppé.

Il existe deux points d’entrée :

- `HxWithCheckWithSupplyOn(C, options)` fournit le chemin surveillé à la création via `options.$supplyOn`, obligatoire.
- `HxWithCheck(C)` fournit `$supplyOn` sur chaque instance via les props.

Lorsque les deux sont fournis, `options.$supplyOn` de la création est prioritaire sur la prop d’instance.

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

Avec `HxWithCheck(C)`, transmettez `$supplyOn` sur chaque instance :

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

| Prop | Type | Défaut | Description |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modèle réactif |
| `$check` | `DynamicCheck` | — | Contrôle de validation (une seule règle), voir DynamicCheck ci-dessous |
| `$supplyOn` | `(props: P) => string \| string[]` | — | Renvoie le(s) chemin(s) de champ à surveiller ; utilisé comme `on` pour les contrôles qui ne spécifient pas leur propre `on`. Disponible sur `HxWithCheck` ; les options de création sont prioritaires |
| `alwaysKeepMessageDOM` | `boolean` | `false` | Rend toujours l’élément DOM du message pour éviter les décalages de mise en page |
| `$domCheckBox` | HTML attributes | — | Attributs supplémentaires sur le `<div>` enveloppe |
| `$domCheckMsg` | HTML attributes | — | Attributs supplémentaires sur le `<span>` du message |

Toutes les props du composant enveloppé sont également acceptées et transmises à celui-ci. Le HOC résout lui-même `$visible`, `$disabled` et `$readonly` — mêmes formes booléenne, fonction et moniteur que tout autre composant (la forme fonction est évaluée au montage ou au nouveau rendu du parent et ne suit pas les changements du modèle ; utiliser la forme moniteur pour les changements pilotés par le modèle) — et transmet les booléens résolus, de sorte que le composant enveloppé et le `<div>` enveloppe s’accordent toujours sur l’état. Les props de mise en page (`fGrow`, `fAlignSelf`, `gRow`, `gRows`, `gCol`, `gCols`, `gJustifySelf`, `gAlignSelf`) sont consommées par l’enveloppe au lieu du composant enveloppé, et les attributs résolus `data-hx-visible`, `data-hx-disabled`, `data-hx-readonly` sont écrits sur le `<div data-hx-with-check-box="">` de mise en page en même temps, afin que l’enveloppe puisse être stylée depuis l’extérieur. L’enveloppe porte également `data-hx-with-check=""`, mais uniquement lorsqu’une règle `$check` est déclarée.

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

`$check` prend une seule règle. Exécuter plusieurs contrôles du même champ dans un même `handle` et renvoyer le premier échec ; lorsque le contrôle dépend d’autres champs, les lister tous dans `on`.

- **`on`** : Chemin(s) de champ de modèle à surveiller. Lorsqu’il est omis, le HOC utilise `$supplyOn` — l’option de création sur `HxWithCheckWithSupplyOn` ou la prop `$supplyOn` sur `HxWithCheck` (généralement le `$field` du composant enveloppé). Sans l’un ni l’autre, la règle ne s’exécute pas sur les changements de valeur : un avertissement est journalisé, et la règle ne s’exécute que lorsqu’elle est [déclenchée manuellement](#manual-check). Seuls les composants préconstruits (créés avec `HxWithCheckWithSupplyOn(HxInput, HxWithCheckWithSingleFieldOptions)`) fournissent automatiquement `$field`.
- **`handle`** : Appelée lorsqu’un champ surveillé change, et lorsque la règle est déclenchée manuellement. Renvoyer `undefined` pour réussir, une `string` pour un message d’erreur, ou `{ level, message }` pour des messages de niveau avertissement ou erreur (avertissement = jaune, erreur = rouge).
- **`scopes`** : Limite la règle aux déclenchements manuels qui nomment l’un de ces scopes ; les changements de valeur l’ignorent. Voir [Contrôle manuel](#manual-check).

### Modèles courants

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

Lorsque `true`, l’élément DOM du message existe toujours (avec un texte vide en l’absence d’erreur). Cela évite les décalages de mise en page lorsque les messages de validation apparaissent ou disparaissent.

Cela ne s’applique que lorsqu’une règle `$check` est déclarée : sans `handle` non nul, l’indicateur n’a aucun effet et aucun DOM de message n’est rendu.

```tsx
<ValidatedInput
  $model={form} $field="email"
  $check={{ handle: validateEmail }}
  alwaysKeepMessageDOM
/>
```

### Contrôle manuel

Chaque composant validé enregistre sa règle auprès du provider, de sorte qu’un seul appel les exécute toutes, par exemple à la soumission. `useHxContext().checks.check(callback, options?)` exécute les règles enregistrées et met à jour leurs messages. Le callback reçoit un objet et est invoqué de manière asynchrone : lorsqu’une règle a renvoyé un message, il appelle `callback({ hasError: true, errors })` après l’exécution de toutes les règles et le rendu des messages ; lorsqu’aucune règle n’a renvoyé de message, il appelle `callback({ hasError: false })` une fois les règles exécutées. `options` accepte `scopes` (mêmes formes que `$check.scopes`), ainsi que `autofocus` et `ignoreWarn`, dont les valeurs par défaut proviennent de `configHxWithCheckContext`.

- `hasError` vaut `true` lorsqu’au moins une règle a renvoyé un message. Un niveau `warn` compte.
- `errors` liste les résultats dans l’ordre d’exécution des règles, chacun sous la forme `{ error, context, el }` : le `HxCheckResultWithLevel`, le contexte du composant qui l’a levé, et l’élément de son message.
- `el` sert uniquement à faire défiler jusqu’au message ou à lui donner le focus. Il s’agit de l’élément du message une fois celui-ci rendu, et il est absent lorsque la règle ne rend aucun message.
- `scopes` sélectionne les règles à exécuter. Une règle avec `scopes` ne s’exécute que pour un déclenchement qui en nomme un. Une règle avec `HxAnyCheckScope` dans ses `scopes`, ou sans `scopes`, s’exécute à chaque déclenchement. Un déclenchement sans `scopes`, ou avec `HxAnyCheckScope` dans son tableau, exécute toutes les règles.

Chaque règle dispose d’un budget d’invocation de `invokeTimeout` (100 ms par défaut, minimum 100). Une règle qui lève une exception de manière synchrone, ou qui ne répond pas dans le budget, fait échouer le déclenchement par défaut de sécurité : le callback reçoit `{ hasError: true, errors: [] }`. `errors` est volontairement vide plutôt que partiel ; interpréter `hasError: true` sans erreurs comme « une règle n’a pas pu être évaluée ».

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

La règle reçoit un événement de changement dont `pathToParent` est `HxManualCheckField`, car aucune valeur n’a changé.

---

## HxCheckMessage

Message de validation autonome — utile lorsque le message doit apparaître séparément du champ de saisie, ou pour une validation croisée entre champs non liée à un seul champ de saisie.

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

| Prop | Type | Défaut | Description |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modèle réactif |
| `$check` | `DynamicCheck` | — | Contrôle de validation (une seule règle) |
| `$checkProps` | `P` | — | Props transmises à `$supplyOn` |
| `$supplyOn` | `(props: P) => string \| string[]` | — | Renvoie le(s) chemin(s) de champ à surveiller ; utilisé comme `on` pour les contrôles qui ne spécifient pas leur propre `on` |
| `alwaysKeepMessageDOM` | `boolean` | `false` | Rend toujours le DOM du message |

Pendant qu’un message est affiché, l’élément porte `data-hx-checked="warn"` ou `data-hx-checked="error"`.

---

## Composants validés préconstruits

Chacun est créé via `HxWithCheckWithSupplyOn(BaseComponent, HxWithCheckWithSingleFieldOptions)` (les variantes zone de texte et téléversement sont des enveloppes écrites à la main). Ils acceptent toutes les props du composant de base, plus `$check`, `alwaysKeepMessageDOM`, `$domCheckBox`, `$domCheckMsg` :

| Composant | Base |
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

## Créer un composant validé personnalisé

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

Lorsque `$supplyOn` est fourni — comme option de création sur `HxWithCheckWithSupplyOn` ou comme prop d’instance sur `HxWithCheck` — tout `DynamicCheck` qui omet `on` l’utilise comme chemin de surveillance. Si les deux sont fournis, l’option de création l’emporte. C’est ainsi que fonctionne `HxWithCheckInput` : `on` est déduit de `$field`.

## Configuration globale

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
