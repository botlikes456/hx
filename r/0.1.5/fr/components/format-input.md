# FormatInput

## Utilisation de base

Champ de saisie formaté pour les nombres, les entiers, les dates, les heures et les date-heures. Créé via `HxInputBox(HxFormatInputDispatcher)`. Hérite de toutes les props du HOC `HxInputBox`, y compris les tableaux `prefix` / `suffix`.

`HxWithCheckFormatInput` ajoute la validation (voir [WithCheck](/components/with-check)).

```tsx
// Unsigned grouped integer, max 7 digits
<HxFormatInput $model={form} $field="amount" pattern="@nugd7" />

// Signed decimal, 5 integer + 2 fraction digits
<HxFormatInput $model={form} $field="price" pattern="@nd5f2" />

// Unsigned, grouped, padded to 2 fixed fraction digits
<HxFormatInput $model={form} $field="total" pattern="@nugd7f2x" />

// Date: year/month/day order
<HxFormatInput $model={form} $field="birthDate" pattern="@d/ymd" />

// Date: month/day/year with dash separator
<HxFormatInput $model={form} $field="eventDate" pattern="@d-mdy" />

// DateTime with seconds
<HxFormatInput $model={form} $field="createdAt" pattern="@d/ymd :hns" />

// Time only
<HxFormatInput $model={form} $field="startTime" pattern="@d:hns" />

// Integer bounded by min/max, zero-padded to 2 digits
<HxFormatInput $model={form} $field="hour" pattern="@iu23z" />

// Integer in an all-negative domain
<HxFormatInput $model={form} $field="temp" pattern="@il-100u-10" />

// Show character placeholders on empty (datetime option, not a prop)
<HxFormatInput $model={form} $field="date" pattern="@d/ymd"
                options={{charPlaceholderOnEmpty: true}} />
```

## Props

| Prop | Type | Défaut | Description |
|------|------|---------|-------------|
| `pattern` | `HxFormatInputNumberPattern \| HxFormatInputIntegerPattern \| HxFormatInputDateTimePattern \| ParsedPattern` | — | Chaîne de motif ou objet de motif analysé |
| `options` | `HxFormatInputDateTimeOptions` | — | Date-heure uniquement : `{valueFormat?, defaultValue?, charPlaceholderOnEmpty?}` |
| `selectAll` | `boolean` | `true` | Sélectionne tout le texte au focus |
| `emitChangeOnBlur` | `boolean` | `false` | Le modèle est écrit silencieusement à chaque changement ; l’événement de changement est déclenché au blur ou sur Entrée |
| `emitChangeDelay` | `number` | `150` | Délai avant l’émission de l’événement de changement lorsque `emitChangeOnBlur` vaut `false` ; `0` émet de manière synchrone |
| `toModel` | `(display, context) => model` | fourni par le kit | Convertit le texte affiché en valeur de modèle ; chaque kit installe son propre convertisseur |
| `fromModel` | `(model, context) => display` | fourni par le kit | Convertit la valeur de modèle en texte affiché ; chaque kit installe son propre convertisseur |

Plus toutes les props du HOC `HxInputBox` : `$model`, `$field`, `placeholder`, `prefix`, `suffix`, `$disabled`, `$readonly`, `$domInputBox`. L’attribut natif `type` est fixé à `"text"`.

`forceUseEnFormat` et `datetimeCharPlaceholderOnEmpty` sont des **clés de configuration globale**, et non des props de composant. L’équivalent par motif du forçage de l’anglais est le token `e` ; l’indicateur de placeholder date-heure par instance se trouve dans `options.charPlaceholderOnEmpty`.

Un motif non reconnu rétrograde silencieusement vers un simple `HxInput` et journalise une erreur dans la console.

## Syntaxe des motifs numériques

Ordre fixe : `@n[u][g][d{N}][f{N}[x]][e]`. Le motif `@n` seul est valide.

| Token | Description |
|-------|-------------|
| `u` | Non signé — pas de signe moins initial |
| `g` | Groupement — séparateurs de milliers |
| `d{N}` | Nombre maximal de chiffres entiers (`d0` signifie que la partie entière doit valoir `0`) |
| `f{N}` | Nombre maximal de chiffres fractionnaires |
| `x` | Affichage fixe : compléter l’**affichage du modèle** à au moins `N` chiffres fractionnaires. Les chiffres fractionnaires supplémentaires du modèle sont conservés ; la saisie reste plafonnée à `N` |
| `e` | Force la locale `en` pour les séparateurs et le groupement |

Le groupement et les séparateurs décimaux suivent la langue courante (`333` occidental ou `223` indien) ; `e` force `en`. Le formatage des nombres tronque au lieu d’arrondir. Les limites `d` / `f` sont des garde-fous de saisie : une valeur de modèle hors plage s’affiche sans modification.

Exemples :
- `@nugd7` → entier non signé groupé, 7 chiffres maximum
- `@nd5f2` → décimal signé, 5 chiffres entiers + 2 chiffres fractionnaires
- `@nugd7f2x` → non signé, groupé, affichage complété à 2 chiffres fractionnaires

`toModel` renvoie un `number` lorsque la conversion est sans perte, sinon la chaîne canonique. Un texte invalide est transmis tel quel.

## Syntaxe des motifs entiers

Motif : `@i[l{low}][u{upper}][z]`

Un motif léger pour les entiers simples : aucune règle de signe, aucun groupement, aucune décimale. Au moins une borne (`l` / `u`) est obligatoire ; un `@i` seul rétrograde.

| Token | Description |
|-------|-------------|
| `l{low}` | Valeur minimale autorisée, éventuellement négative. Omise = `0`, ou `-Infinity` lorsque `u` est négatif |
| `u{upper}` | Valeur maximale autorisée, éventuellement négative ; omise = non bornée |
| `z` | Complète l’affichage avec des zéros jusqu’à la largeur en chiffres de `upper` ; ignoré lorsque `min < 0` ou que `max` n’est pas borné |

Notes de comportement :
- La saisie négative est activée par le domaine : lorsque `min < 0` (par exemple `@il-5u59`), un signe moins initial devient saisissable.
- Un `max` négatif seul (`@iu-10`) signifie que la borne inférieure est absente : le domaine est `(-∞, -10]`.
- Les bornes sont comparées comme des chaînes, donc les valeurs de toute magnitude sont exactes ; les valeurs au-delà de `Number.MAX_SAFE_INTEGER` restent des chaînes dans le modèle.

Exemples :
- `@iu23z` → champ d’heure 0-23, complété à 2 chiffres
- `@il-100u-10` → domaine entièrement négatif
- `@iu-10` → toute valeur inférieure à -10

## Syntaxe des motifs date-heure

Motif : `@d[/-ymd ][:hns]`. Les caractères après `@d` définissent l’ordre d’affichage et les séparateurs.

- `y` année, `m` mois, `d` jour
- `h` heure, `n` minute, `s` seconde
- séparateurs `/`, `-`, `:` ; un espace sépare la date et l’heure

Les formes valides incluent `@d/ymd`, `@d-mdy`, `@d/ymd :hns`, `@d:hns`, ainsi que des formes compactes telles que `@dymd`, `@dhns`, `@d:h`, `@d:hn`, `@d:ns`. Pendant la saisie, `.` est accepté à la place de `/`, `-`, `:` et `T` à la place de l’espace.

Règles de grammaire (toute violation journalise une erreur et provoque une rétrogradation) :

- Les parties de date doivent être contiguës : `yd` est invalide.
- Les parties d’heure doivent être contiguës et dans l’ordre `h < n < s` ; `s` exige `n`.
- Un séparateur exige au moins deux parties dans son groupe.
- `h` avec une partie de date exige `d`.
- Minute/seconde sans heure interdit totalement les parties de date.
- Le séparateur espace exige à la fois un groupe date et un groupe heure.

### Options date-heure et valeur du modèle

```ts
interface HxFormatInputDateTimeOptions {
  valueFormat?: string;                 // dayjs-like, default 'y/m/dTh:n:s'
  defaultValue?: string | object;       // fills parts missing from the pattern
  charPlaceholderOnEmpty?: boolean;     // show '_' per character when empty
}
```

`toModel` émet toujours la chaîne complète `valueFormat` ; les parties absentes du motif saisi proviennent de `options.defaultValue`, sinon `0`. Ainsi, un motif heure seule tel que `@d:hns` écrit `0000/00/00T14:30:00` sauf si `valueFormat` est défini (par exemple `'h:n:s'`).

Il n’y a **aucune validation de plage** : `2024/13/40` est accepté et transmis complété. Les kits ne proposent pas non plus de pas contrôlés par les touches fléchées.

## Autres comportements

- La copie valide d’abord toute valeur d’affichage en attente (lorsque `emitChangeOnBlur` est actif), puis écrit la valeur du **modèle** (et non le texte affiché) dans le presse-papiers et appelle `preventDefault`.
- Le dépôt est bloqué sauf si une prop `onDrop` est fournie.
- Au blur, l’affichage est recalculé à partir du modèle et réécrit s’il diffère.
- Pendant une composition IME active, le texte passe sans correction du kit ; la valeur corrigée est validée à la fin de la composition.
- La suppression d’un séparateur de groupement ou de date est une opération sans effet qui déplace le curseur au-delà ; Backspace et Delete se placent de part et d’autre d’un séparateur.
- Constantes exportées : `HxFormatDefaultDatePattern`, `HxFormatDefaultTimePattern`, `HxFormatDefaultDateTimePattern`, ainsi que les classes de kit et d’analyseur pour les nombres, les entiers et les date-heures.

## Événements DOM natifs

Mêmes recommandations pratiques que pour [HxInput](/components/input) : `onChange` / `onInput` sont disponibles mais généralement redondants — les changements de valeur sont gérés par `$model` / `$field`. `onFocus` / `onBlur` / `onKeyDown` sont les plus utiles en pratique.

## Concurrence d’émission différée (limite connue)

Avec `emitChangeOnBlur: false` et un `emitChangeDelay` positif (150 ms par défaut), le modèle est mis à jour silencieusement à chaque frappe, tandis que l’événement de changement est émis après le délai. Si la valeur du modèle est modifiée **de l’extérieur** pendant cette fenêtre, l’événement différé peut transporter des valeurs `old` / `new` obsolètes.

- L’**affichage** n’est jamais affecté : il est dérivé de la valeur du modèle lors du rendu.
- Seule la charge utile de l’événement peut être obsolète ; les consommateurs doivent considérer le modèle comme la source de vérité.
- `emitChangeOnBlur: true` ne présente pas cette concurrence : les événements sont émis une fois au blur.

## Configuration globale

```ts
import { configHxFormatInput } from '@hxbl/components';
configHxFormatInput({
  forceUseEnFormat: false,
  datetimeValueFormat: 'y/m/dTh:n:s',
  datetimeCharPlaceholderOnEmpty: false
});
```

`datetimeValueFormat` est réaffecté sans condition : un appel de configuration qui l’omet le réinitialise à la valeur transmise (utiliser l’objet complet).

## Kits de motifs

Kits intégrés : `HxFormatInputNumberPatternKit`, `HxFormatInputIntegerPatternKit`, `HxFormatInputDateTimePatternKit`, enregistrés dans `HxFormatInputPatternKitsInner`. La classe de base abstraite n’est pas exportée par le barrel du paquet, donc des kits personnalisés ne peuvent pas encore être créés en l’étendant ; `HxFormatInputPatternKitsInner.register(builder)` accepte un builder qui renvoie `[kit, remainingProps]` ou `false`.

## Fraction fixe

## Avec validation

La validation s’exécute au changement. Saisir `0` ou vider le champ.

## Motifs de date

Les motifs de date utilisent le préfixe `@d` et contrôlent l’ordre des champs et les séparateurs. Pendant la saisie, `.` est accepté à la place de `/`, `-`, `:` et `T` remplace l’espace.

Les valeurs du modèle restent dans `options.valueFormat` (`y/m/dTh:n:s` par défaut), indépendamment du motif d’affichage : le champ `@d-mdy` ci-dessus lit toujours `2026/12/09` depuis le modèle et l’affiche sous la forme `12-09-2026`.

## Kit des entiers

Les motifs entiers utilisent le préfixe `@i` et sont volontairement plus légers que le kit des nombres (`@n`) : pas de groupement, pas de décimales, pas de tokens de signe — seulement une borne inférieure ou supérieure facultative et un remplissage par zéros. Au moins une borne (`l` ou `u`) est obligatoire ; un `@i` seul rétrograde. Les bornes sont comparées comme des chaînes, donc les valeurs au-delà de `Number.MAX_SAFE_INTEGER` restent exactes.

| Motif | Signification |
|---------|---------|
| `@iu23z` | 0–23, affiché avec un zéro initial (`09`) |
| `@il-100u-10` | domaine entièrement négatif, le signe devient saisissable |
| `@iu-10` | non borné en dessous, jusqu’à -10 |

À comparer avec le kit des nombres ci-dessous : `@nugd7` groupe les chiffres et n’est pas signé ; `@nd5f2` autorise un signe et deux décimales.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxFormatInput} from '@hxbl/components';

const model = ERO.reactive({total: 98.5, price: 123.456});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 10, width: 240}}>
		<HxFormatInput $model={model} $field="total" pattern="@nugd7f2x"/>
		<HxFormatInput $model={model} $field="price" pattern="@nd5f2"/>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxFormatInput} from '@hxbl/components';

const model = ERO.reactive({amount: 1234567, price: 123.45, total: 98.5});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 10, width: 260}}>
		<HxFormatInput $model={model} $field="amount" pattern="@nugd7"/>
		<HxFormatInput $model={model} $field="price" pattern="@nd5f2"/>
		<HxFormatInput $model={model} $field="total" pattern="@nugd7f2x"/>
	</div>
);
```


#### Demo: date-patterns

```tsx
import {ERO} from '@hxbl/data';
import {HxFormatInput, HxFlex, HxLabel} from '@hxbl/components';

const model = ERO.reactive({
	ymd: '2026/12/09',
	mdy: '2026/12/09',
	datetime: '2026/12/09T10:30:45'
});

export default () => (
	<HxFlex direction="dir-y" gapY="sm" alignItems="start" style={{width: 280}}>
		<HxLabel text="@d/ymd"/>
		<HxFormatInput $model={model} $field="ymd" pattern="@d/ymd"/>
		<HxLabel text="@d-mdy"/>
		<HxFormatInput $model={model} $field="mdy" pattern="@d-mdy"/>
		<HxLabel text="@d/ymd :hns"/>
		<HxFormatInput $model={model} $field="datetime" pattern="@d/ymd :hns"/>
	</HxFlex>
);
```


#### Demo: integer-kit

```tsx
import {ERO} from '@hxbl/data';
import {HxFlex, HxFormatInput, HxLabel} from '@hxbl/components';

const model = ERO.reactive({hour: 9, offset: -20, amount: 1234567, price: 123.45});

export default () => (
	<HxFlex direction="dir-y" gapY="sm" alignItems="start" style={{width: 300}}>
		<HxLabel text="@iu23z — integer, 0-23, zero padded"/>
		<HxFormatInput $model={model} $field="hour" pattern="@iu23z"/>
		<HxLabel text="@il-100u-10 — integer, negative domain"/>
		<HxFormatInput $model={model} $field="offset" pattern="@il-100u-10"/>
		<HxLabel text="@nugd7 — number, grouped digits"/>
		<HxFormatInput $model={model} $field="amount" pattern="@nugd7"/>
		<HxLabel text="@nd5f2 — number, sign + decimals"/>
		<HxFormatInput $model={model} $field="price" pattern="@nd5f2"/>
	</HxFlex>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckFormatInput} from '@hxbl/components';

const model = ERO.reactive({amount: 10});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckFormatInput
			$model={model}
			$field="amount"
			pattern="@nugd7"
			$check={{handle: (_event, m) => ((m as {amount?: number}).amount ?? 0) > 0 ? void 0 : 'Amount must be greater than zero'}}
		/>
	</div>
);
```
