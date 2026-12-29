# Conception des composants

Cette page traite de la façon dont `@hxbl/components` est **conçu comme du code** — les motifs récurrents derrière chaque composant — et des avantages qu'ils apportent. Elle ne porte pas sur le design visuel (voir [Concepts communs](/components/common) pour les tokens de styles et la référence [Attributs de données](/components/data-attributes)). Une fois les neuf idées ci-dessous assimilées, les ~35 composants forment un seul système plutôt qu'un empilement de widgets.

---

## 1. Types de props composables — une seule API, partout

Les composants ne redéfinissent jamais deux fois le même concept. Un petit ensemble d'interfaces partagées est composé dans `src/types/` :

- `HxStdProps` = `$visible` + props de changement ; `HxEditProps` ajoute `$disabled` ; `HxEditSingleFieldProps` ajoute `$model`/`$field`.
- Les composants qui *peuvent* porter un modèle utilisent `HxComponentMightHaveDataProps` (`$model` facultatif) ou `HxComponentMightHaveDataSingleFieldProps` (`$model` + `$field` facultatifs) au lieu de déclarer les props en ligne ; les conteneurs de mise en page (box/flex/grid/panel/tabs), label, button, separator, actions et les props de pass-through tooltip/toast composent tous ceux-ci.
- `HxCommonProps<ExDAT, T>` regroupe les props de largeur/hauteur, d'espacement/marge, de bordure, de cellule flex et de cellule grid, **plus** une signature d'index de pass-through `data-hx-*` typée. Chaque composant déclare les attributs `data-hx-*` qu'il possède dans une union `Excluded…DataAttrNames` et la passe comme `ExDAT`, de sorte que les attributs qu'il écrit lui-même ne font pas partie de ses props publiques.
- Le dimensionnement utilise des unions de tokens strictes (`HxColor`, `HxSize`, `HxPadding`, `HxBorderRadius`, …) qui correspondent 1:1 aux tokens de design. Les longueurs CSS brutes passent par `style`, et non par ces props.

**Avantage — apprendre une fois, utiliser partout.** `color`, `variant`, `paddingX`, `border`, `$visible`, `$disabled` ont la même signification sur chaque composant. Les équipes cessent de relire les tableaux de props et commencent à anticiper les API. Les surcharges et ajouts atterrissent dans la signature d'index typée `data-hx-*`, de sorte que les composants restent ouverts à l'extension sans élargir leur propre surface de props.

## 2. Styles via les attributs de données — pas de CSS-in-JS

Les composants rendent du DOM brut et écrivent des attributs `data-hx-*` comme surface de styles/état :

```html
<button data-hx-button data-hx-color="danger" data-hx-button-variant="solid" data-hx-disabled="">Delete</button>
```

- Le **marqueur de type** du composant (`data-hx-button`, `data-hx-label`, …) se trouve toujours sur l'élément racine — un sélecteur stable sur lequel le CSS base chaque règle.
- L'état (survol, actif, focus, désactivé, coché, …) est aussi un attribut, de sorte que **le CSS réagit nativement à l'état** — pas de jonglage de classes JavaScript ni de diff de styles en ligne.
- Le mappage des props vers les attributs est centralisé dans un `HxDataPropToAttrValueComputer` par composant (voir [Utilities](/components/utilities)) ; `DOMUtils.exposePropsToDOM()` exécute le calculateur, **retire les props qu'il a consommées** (`trimOffKeys`) afin qu'elles ne fuient jamais sur le DOM, puis étale le reste. Les valeurs d'attribut peuvent être des fonctions de `($model, context)`, et sont normalisées (`true` → `''`, `false`/`null` → attribut absent).

**Avantage — des styles sans JS.** Il n'y a pas de runtime CSS-in-JS dans le bundle, pas de diff de balises de style à chaque changement d'état, et pas de devinette de spécificité dans le code applicatif : les consommateurs ciblent directement `[data-hx-button][data-hx-color="danger"]`. Comme l'état réside dans l'attribut, la même règle CSS couvre à la fois le focus souris et le focus clavier.

## 3. Variables de slot + couche de cascade — surcharger sans se battre

Chaque élément des arbres hx tire ses styles de **propriétés personnalisées de slot** (`--hx-*-this` / `--hx-*-this-default`) :

- Les règles partagées dans `src/styles/common/` consomment les slots ; les modules par composant dans `src/styles/components/<name>/` fournissent les valeurs par défaut des slots.
- Pour surcharger un aspect d'un composant, définir **un seul slot** (`--hx-button-font-family`, `--hx-bg-color-this-default`, …) au lieu de restyler les internes.

Toutes les feuilles de styles hx sont importées dans la couche de cascade `hx` (`@layer hx`). Le CSS applicatif non calqué **l'emporte donc toujours sur les règles hx, quelle que soit la spécificité** — pas de `!important`, pas de gymnastique `:where()` (voir [Common](/components/common#cascade-layer)).

**Avantage — les consommateurs gagnent par défaut.** Une règle non calquée d'une ligne change l'apparence de tout un composant. Elle empêche aussi la bibliothèque de lutter contre l'hôte : votre balisage, votre thème, votre dernier mot.

## 4. Les tokens de design comme unique échelle

Tout l'espacement, le dimensionnement, la couleur et la typographie proviennent de modules de tokens par catégorie dans `src/styles/variables/` (voir [Common](/components/common#styling-convention)). Comme les unions de props correspondent directement aux tokens, `paddingX="md"` et `--hx-padding-x-…` parlent le même langage.

**Avantage — un rythme cohérent et un basculement vers le thème.** Le re-skinning est un échange de tokens, et non une croisade composant par composant, et les composants ne peuvent jamais dériver vers des valeurs de pixels ad hoc.

## 5. Liaison réactive — `$model` / `$field`

Les composants compatibles formulaire lient la lecture/écriture via le système réactif `ERO`, et `$model` **se propage automatiquement aux enfants** (`DOMUtils.interposeToChildren()`), de sorte qu'il suffit de le définir une fois sur le conteneur de niveau supérieur. `$visible` / `$disabled` / `$readonly` acceptent un booléen, une fonction évaluée au montage / re-rendu du parent, ou un moniteur `{on, handle}` qui se réexécute lorsque le chemin surveillé change ; les gestionnaires d'événements transmis reçoivent `(event, model, context)`.

Si le `$field` d'un conteneur se résout en `null`/`undefined`, `resolveChildModel` écrit `{}` dans ce slot pendant le rendu afin que les enfants reçoivent un modèle inscriptible. L'écriture est silencieuse (`mute-all`) car elle a lieu pendant le rendu.

```ts
const form = reactive<{profile: {name?: string} | null}>({profile: null});
```

```tsx
<HxPanel $model={form} $field="profile">
    <HxInput $field="name"/>
</HxPanel>
```

Le premier rendu transforme `form.profile` en `{}` ; la saisie écrit `form.profile.name`. Aucun événement de changement n'est émis pour la matérialisation. Vider le slot (`ERO.setValue(form, 'profile', null)`) le rematérialise au rendu suivant.

Seuls les objets sont matérialisés — une clé numérique est une chaîne à l'exécution, donc `[]` ne peut pas être inféré. `resolveChildModel` ne traite donc que des objets : les composants Hx actuels ne propagent que des `$model` objets, tandis que les composants feuilles tels que `HxMCheckbox` lient directement des **valeurs** de tableau. Les conteneurs et composants tiers ne doivent pas l'utiliser pour un slot de tableau ; cela créerait `{}`. `HxObject` rejette aussi les tableaux comme `$model` au niveau du type.

**Avantage — pas de prop drilling, pas de plomberie d'état dérivé.** Un grand formulaire déclare son `$model` une fois ; les sous-champs gèrent leur propre `$field`. La visibilité/désactivation dépendant des données s'exprime comme un moniteur `{on, handle}`, et non comme une synchronisation d'état `useEffect` ad hoc.

## 6. Configuration globale lue au moment du rendu

Chaque groupe de composants expose une fonction `configHx*()`. Les valeurs par défaut vivent au niveau du module et sont **lues au moment du rendu** (et non capturées dans des fermetures), de sorte que la configuration s'applique globalement et immédiatement ; une prop explicite l'emporte toujours.

**Avantage — des valeurs par défaut au niveau de la bibliothèque, des surcharges au niveau de l'application, aucune douleur de migration.** Livrer les mêmes valeurs par défaut de composant à chaque consommateur, tout en permettant à un consommateur d'ajuster une seule instance sans toucher à la configuration.

## 7. Bus d'événements limité au fournisseur

Les popups, le sélecteur, le datetime-picker, les actions et le téléversement communiquent dans leur arbre interne via des instances `EventEmitter` limitées à un fournisseur (les noms de canal `EvtHx*`), au lieu de remonter l'état vers une racine partagée ou de forcer des callbacks de props à travers chaque couche.

**Avantage — des internes découplés, un re-rendu sélectif.** Un popup ouvert peut pousser des événements de focus/survol/sélection vers son enfant sans re-rendre tout l'arbre de la page ; le parent reste silencieux car rien de global n'a changé.

## 8. Réinitialisations sûres à intégrer

La bibliothèque ne réinitialise que ce qu'elle possède : `box-sizing` et `position: relative` ne s'appliquent qu'à l'intérieur des sous-arbres `[data-hx-root]` / `[data-hx-portal-root]`, et la réinitialisation de `html`/`body` est facultative via `data-hx-reset-styles` (voir [Common](/components/common#global-reset)).

**Avantage — prêt à l'emploi sans casser la page hôte.** Intégrer des composants hx dans une application existante ne peut pas écraser le modèle de boîte de l'hôte, et la couche de cascade empêche les styles hx de primer sur ceux de l'application.

## 9. Clavier et pointeur partagent un même état

Les popups focalisables pilotent la grille avec un unique surlignage : le vrai focus réside sur le conteneur, les cellules sont des marques visuelles, et le survol de la souris alimente le même surlignage (hover-follow). Voir [DateTimePicker](/components/date-time-picker#keyboard-navigation).

**Avantage — une parité d'accessibilité presque gratuite.** Le chemin clavier et le chemin souris ne peuvent pas diverger, car il s'agit du même état.

---

## Compromis

- **Le CSS fait partie de l'API.** La thématisation et la surcharge exigent d'écrire du CSS ciblant des sélecteurs d'attributs ; aucune prop `sx` conviviale pour JS ne sert de repli.
- **Des attributs dans le DOM.** La surface `data-hx-*` est visible dans les devtools et ajoute quelques octets par élément — le coût de styles en CSS pur.
- **De la discipline pour garder les sélecteurs délimités.** Cela ne fonctionne que parce que les composants acceptent d'écrire leur marqueur de type sur la racine et d'enregistrer leurs attributs possédés dans la liste d'exclusion ; un composant qui rompt ce contrat laisse discrètement fuiter des bizarreries de styles.

Pris ensemble, ce sont les propriétés qui se cumulent au fil de la vie d'une bibliothèque : **cohérence par construction, thématisation par tokens, surcharge en CSS pur, liaison par un modèle unique, et des internes qui ne re-rendent que ce qui a changé.**
