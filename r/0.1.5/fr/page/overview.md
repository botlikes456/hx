# @hxbl/page

`@hxbl/page` est un petit DSL de page lisible pour le système de design HX. Une page s'écrit sous la forme d'un arbre simple, afin que le code à l'écran ait la même forme que la page à l'écran. Les constructeurs renvoient des objets simples et ne rendent rien eux-mêmes ; `renderRoot` valide l'arbre et le rend via les mêmes composants React HX documentés sous [`@hxbl/components`](/components/overview).

```tsx
import '@hxbl/components/hx-components.css';
import {page, flex, button, renderRoot} from '@hxbl/page';

const ordersPage = page.flex.vertical(
	{gapY: 'md'},
	[
		flex.horizontal([
			button('New order', {color: 'primary'}),
			button('Export')
		])
	]
);

const element = renderRoot(ordersPage);
```

## Installation

```bash
pnpm add @hxbl/page
```

`@hxbl/components` et `@hxbl/data` sont tirés automatiquement en tant que dépendances d'exécution. Importez la feuille de styles des composants une fois dans le point d'entrée de votre application, par exemple `import '@hxbl/components/hx-components.css';`. Le DSL de page rend les composants HX mais n'embarque pas leur CSS.

## Démarrage rapide

L'exemple construit une racine flex en colonne avec une rangée d'actions et la rend avec `renderRoot`. `renderRoot` valide l'arbre, le rend et enveloppe le résultat dans `HxRoot`, afin que l'élément retourné puisse être monté directement. Utilisez `renderPage` lorsque l'application fournit déjà un `HxRoot`.

## Choisir la mise en page de la page

La racine de la page doit d'abord choisir son mode de mise en page :

```ts
page.flex.vertical({gapY: 'md'}, [...]);   // flex column
page.flex.horizontal({gapX: 'md'}, [...]); // flex row
page.grid({gapX: 'md'}, [...]);            // 12-column grid by default
page.grid.c15([...]);                      // 15-column grid
```

Chaque constructeur prend les options du parent en premier et les enfants en dernier. L'une ou l'autre partie peut être omise, de sorte que `page.flex.vertical([...])`, `page.flex.vertical({gapY: 'md'})` et `page.flex.vertical({gapY: 'md'}, [...])` sont tous valides.

`page.flex` et `page.grid` construisent les mêmes nœuds `$hx-flex` et `$hx-grid` que les constructeurs imbriqués `flex` et `grid` ; la seule différence est le marqueur `data-hx-page` qu'ils ajoutent au nœud racine. La racine de la page est simplement le nœud flex ou grid le plus externe — il n'existe pas de type de nœud de page distinct.

## Options, props et groupes

L'objet d'options aplatit les props de composant au niveau supérieur (`gapX`, `alignItems`, `$visible`, `$model`, ...). Les attributs DOM, le CSS, les gestionnaires d'événements et l'infobulle forment des groupes distincts :

```ts
flex.vertical(
	{
		gapY: 'md',
		$attrs: {'data-testid': 'orders', className: 'orders'},
		$style: {minHeight: '100vh'},
		$events: {onClick: (event, model, context) => (void 0)},
		$tooltip: {content: 'Orders', position: 'top'}
	},
	[...]
);
```

- `$attrs` — attributs DOM transmis tels quels, y compris les valeurs réactives `data-*`.
- `$style` — CSS en ligne.
- `$events` — gestionnaires `onXxx` avec la signature `(event, model, context)`.
- `$tooltip` — texte, nœud de page ou `{content, position, showDelay, hideDelay}`.

Chaque nœud accepte les groupes pris en charge par son élément rendu ; voir [Concepts](/page/concepts) pour les règles complètes et les props partagées préfixées par `$`.

## Catalogue des nœuds

| Nœud | Signification |
| --- | --- |
| `page.flex.vertical(children)` ou `(options, children)` | Page flex disposée de haut en bas. |
| `page.flex.horizontal(children)` ou `(options, children)` | Page flex disposée de gauche à droite. |
| `page.grid(children)` ou `(options, children)` | Page grille ; `page.grid.c12/c15/c16` fixe le nombre de colonnes. |
| `flex` / `flex.horizontal` / `flex.vertical` | Conteneur flex imbriqué. |
| `grid` / `grid.c12` / `grid.c15` / `grid.c16` | Conteneur grille imbriqué. |
| `box` | Conteneur de regroupement stylé avec propagation du modèle. |
| `panel` | Panneau repliable avec en-tête et corps en grille. |
| `separator` | Séparateur horizontal/vertical. |
| `basic(tag, options?, children?)` | Élément de base sémantique (`div`, `section`, `h1`-`h6`, listes, ...) ou `fragment`. |
| `icon(name, options?)` | Préréglage d'icône SVG intégré. |
| `label(text?, options?)` / `badge(text?, options?)` | Libellé texte et badge (liés au modèle, compatibles i18n/format). |
| `callout({kind, message, ...})` / `callout.<kind>({message, ...})` | Bannière d'encadré icône + message ; `callout.info/success/question/warn/error` fournissent les types préréglés. |
| `optionsLabel({options, $field, ...})` | Texte d'affichage de l'option ou des options sélectionnées. |
| `button(text, options?)` | Bouton ; `text` est une chaîne, un nœud React ou un nœud de page. |
| `actions({tailing, ...})` | Menu d'actions déroulant avec prise en charge native du popup/clavier. |
| `buttonBar` / `buttonBar.compact` | Barre de boutons avec groupes de tête et de queue. |
| `input(options)` / `input.text(options)` / `input.pwd(options)` | Saisie texte/mot de passe liée à `$model`/`$field`. |
| `input.number(pattern, options)` / `input.integer(pattern, options)` / `input.datetime(pattern, options)` | Saisie formatée nombre, entier ou date-heure ; les motifs date-heure possèdent `valueFormat`, `defaultValue` et `charPlaceholderOnEmpty`. |
| `textarea(options)` | Saisie de texte multiligne. |
| `checkbox(text?, options?)` / `radio(text?, options?)` | Contrôles uniques de case à cocher et de bouton radio. |
| `mCheckbox` / `mRadio` / `select` / `mSelect` | Contrôles multi-options et listes déroulantes avec options statiques/synchrones/asynchrones. |
| `datetime({...})` / `date({...})` / `time({...})` | Sélecteurs de date-heure, de date et d'heure avec popup calendrier/heure ; les valeurs par défaut d'affichage sont `@d/ymd :hns`, `@d/ymd` et `@d:hns`. |
| `upload({upload, download, ...})` | Téléversement par bouton, glisser-déposer ou galerie. |
| `tabs({content, ...})` | Onglets avec en-têtes/corps de contenu de page. |
| `table({headers, columns, ...})` | Tableau de données avec tri, filtrage, recherche floue, pagination et actions de pied de page. |
| `pagination(options)` | Contrôle de pagination avec liaison au modèle et rappels. |
| `overlay`, `dialog`, `drawer`, `alert`, `toast` | Modèles de superposition avec un id unique ; les raccourcis de handle nommés fixent l'id au nom de la méthode, et les préréglages utilisent des handles imbriqués ou un `id` explicite sur les appels directs. |
| `hxc(component, options?, children?)` | Échappatoire pour un composant React HX avec les props partagées de page. |
| `rc(type, props?, children?)` | Échappatoire avancée pour les composants/balises React standard. |

## Carte de la documentation

| Domaine | Page | Contenu |
| --- | --- | --- |
| Guide | [Vue d'ensemble](/page/overview) | Installation, démarrage rapide, racines de mise en page, catalogue des nœuds. |
| Guide | [Concepts](/page/concepts) | Arbres de données simples, props partagées, liaison au modèle, validation et rendu. |
| Mise en page | [Mise en page](/page/layout) | `flex`, `grid`, `box`, `panel`, `separator`, `basic`, `icon`, jetons de mise en page. |
| Affichage | [Affichage](/page/display) | `label`, `badge`, `callout`, `optionsLabel`. |
| Formulaire | [Entrées de formulaire](/page/form-inputs) | `input`, saisies formatées, `textarea`, `checkbox`, `radio`. |
| Formulaire | [Options et sélecteurs](/page/form-options) | `mCheckbox`, `mRadio`, `select`, `mSelect`, `datetime`/`date`/`time`, `upload`. |
| Structure | [Actions et structure](/page/actions-structure) | `button`, `actions`, `buttonBar`, `tabs`, `table`, `pagination`. |
| Superposition | [Superpositions](/page/overlays) | `overlay`, `dialog`, `drawer`, `alert`, `toast`, handles nommés, `context.overlay`. |
| Développement | [Échappatoires](/page/escape-hatch) | `hxc` et `rc`. |
| Développement | [Exécution et validation](/page/runtime) | `renderRoot`, `renderPage`, `validatePage`, résultats d'erreur. |
| Développement | [Vocabulaire IA](/page/ai-vocabulary) | `@hxbl/page/ai/vocabulary.json`, schéma, guide et motifs. |

## Données simples et rédaction par IA

Parce que l'arbre est une donnée simple, il peut être inspecté, testé, stocké et généré par une IA :

```ts
page.flex.vertical({gapY: 'md'}, [button('Save')]);
// {
//   $nodeType: '$hx-flex',
//   direction: 'dir-y',
//   gapY: 'md',
//   $children: [{$nodeType: '$hx-button', text: 'Save'}]
// }
```

Le vocabulaire lisible par machine est un actif JSON statique fourni à l'emplacement `@hxbl/page/ai/vocabulary.json` ; il est disponible sans exécuter la bibliothèque et sans dépendre des exports d'exécution. Voir [Vocabulaire IA](/page/ai-vocabulary).

## Licence

L'utilisation non commerciale est sous licence MIT. L'utilisation commerciale nécessite un enregistrement et une certification gratuits. Chaque projet commercial doit être enregistré séparément. Voir [LICENSE](https://github.com/botlikes456/hx/blob/main/LICENSE).


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {button, flex, input, label, page, renderPage} from '@hxbl/page';

const model = ERO.reactive({customer: 'Ada Lovelace', orderNo: 'SO-1001'});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		label('New order', {color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
		flex.horizontal({gapX: 'md', wrap: true, alignItems: 'end'}, [
			input({$field: 'customer', placeholder: 'Customer', $label: 'Customer'}),
			input({$field: 'orderNo', placeholder: 'Order number', $label: 'Order number'})
		]),
		flex.horizontal({gapX: 'sm'}, [
			button('Save', {color: 'primary'}),
			button('Export', {variant: 'outline'})
		])
	])
);
```
