# Exécution et validation

Les constructeurs ne construisent que des données simples. Le runtime valide l'arbre et le rend en éléments React HX. Les points d'entrée publics sont exportés depuis la racine du paquet avec les types de nœuds et la classe `HxPageRuntime`.

## Rendu

### `renderRoot(node, initializer?)`

Valide l'arbre, le rend et enveloppe le résultat dans `HxRoot`, afin que l'élément retourné puisse être monté directement sans configuration supplémentaire de fournisseur. Le nœud racine doit être un nœud `$hx-flex` ou `$hx-grid` (utilisez `page.flex` ou `page.grid` pour le marquer comme racine de page).

```tsx
import {page, button, renderRoot} from '@hxbl/page';
import {createRoot} from 'react-dom/client';

const element = renderRoot(page.flex.vertical({gapY: 'md'}, [button('Save')]));
createRoot(document.getElementById('root')!).render(element);
```

### `renderPage(node, initializer?)`

Valide l'arbre et le rend sans l'envelopper dans `HxRoot`. L'utiliser lorsque l'application fournit déjà un `HxRoot` (par exemple dans une coque d'application ou les démos de documentation). `renderRoot` et `renderPage` acceptent tous deux un [`PageInitOptions`](#page-initialization) facultatif. Lorsque l'arbre est invalide, ils renvoient un élément `<pre>` au lieu de lever une exception ; le texte de l'élément liste chaque problème de validation sur des lignes numérotées `Path=..., Message=...` :

```text
1. Path=$hx-flex[0] > $hx-button, Message=Property[text] must be a non-empty string, a page node or a React element.
```

Le rendu parcourt l'arbre de façon récursive : les nœuds de page sont distribués au moteur de rendu enregistré pour leur `$nodeType`, les tableaux et les emplacements de contenu sont rendus récursivement, et les nœuds React passent inchangés.

### Initialisation de page

`renderRoot(node, initializer?)` et `renderPage(node, initializer?)` acceptent un objet `PageInitOptions` pour la configuration asynchrone au niveau de la page :

| Option | Type | Comportement |
| --- | --- | --- |
| `authorize` | `() => Promise<PageAuthorization>` | Facultatif. Résout l'autorisation courante, transmise à la récupération du modèle. |
| `params` | `() => PageParameters` | Facultatif. Lit les paramètres de page de façon synchrone, transmis à la récupération du modèle. |
| `model` | `(params?, auth?) => Promise<M extends object>` | Facultatif. Récupère le modèle de page ; le résultat est attaché comme `$model` racine avant le rendu. |
| `ReadyPage` | `FC<ReadyPageProps>` | Facultatif. Rend `{page}` pendant que l'initialisation est en attente. |
| `ErrorPage` | `FC<ErrorPageProps>` | Facultatif. Rend `{page, error, reload}` lorsque `authorize`, `params` ou `model` lève ; appeler `reload()` réinitialise et relance l'initialisation. |
| `Page` | `FC<PageProps>` | Enveloppe avancée facultative remplaçant le `PageWithHxRoot` par défaut (pour `renderRoot`) ou `PageWithoutHxRoot` (pour `renderPage`) ; reçoit `{page, options}`. |

```tsx
import {ERO} from '@hxbl/data';
import {page, input, label, renderPage} from '@hxbl/page';

const tree = page.flex.vertical({gapY: 'md', $model: ERO.reactive({name: ''})}, [
	label({$field: 'name'}),
	input({$field: 'name'})
]);

const element = renderPage(tree, {
	authorize: () => authService.current(),
	params: () => ({orderId: 'SO-1001'}),
	model: async (params, auth) => {
		await Promise.resolve();
		return api.loadOrder(params.orderId, auth);
	},
	ReadyPage: () => label('Loading...'),
	ErrorPage: ({error, reload}) => button('Retry', {
		$events: {onClick: reload}
	})
});
```

L'initialisation s'exécute lorsque la page est montée et se réinitialise/relance chaque fois que la prop `page` change. `authorize`, `params` et `model` s'exécutent dans cet ordre ; un échec définit l'état d'erreur et rend `ErrorPage` au lieu de la page. La validation s'exécute avant l'initialisation, donc une page dont les descendants lient `$field` doit porter un `$model` racine temporaire (comme ci-dessus) ou désactiver la validation.

## Validation

### `validatePage(tree)`

Valide tout arbre produit par les constructeurs ou écrit en données simples et collecte chaque problème au lieu de lever une exception. Le collecteur retourné dispose de `result()` :

```ts
import {validatePage} from '@hxbl/page';

const {valid, errors} = validatePage({
	$nodeType: '$hx-flex',
	direction: 'dir-y',
	$children: [{$nodeType: '$hx-button'}]
}).result();

// valid === false
// errors === [{
//   path: '$hx-flex[0] > $hx-button',
//   message: 'Property[text] must be a non-empty string, a page node or a React element.'
// }]
```

Un nœud sans `$nodeType` signale le chemin du nœud lui-même :

```ts
validatePage({
	$nodeType: '$hx-flex',
	direction: 'dir-y',
	$children: [{type: '$hx-button'}]
}).result();
// errors[0] === {path: '$hx-flex[0]', message: 'Node.$nodeType must be a non-empty string.'}
```

La forme du résultat est :

```ts
interface PageContentNodeValidationResult {
	readonly valid: boolean;
	readonly errors: readonly {readonly path: string; readonly message: string;}[];
}
```

Les chemins identifient le nœud et le champ en échec : le chemin racine est le `$nodeType` racine ; les enfants sont adressés par `parent[index] > $hx-child` ; les champs imbriqués utilisent `parent.field` ou `parent > $tooltip > $hx-child`.

Vérifications de validation :

- Forme du nœud et présence/enregistrement de `$nodeType` ; les types de nœuds inconnus signalent `Unknown node type "..."`.
- Champs requis, types de champs, valeurs d'énumération, valeurs littérales et valeurs de contenu (chaînes non vides, nœuds de page, nœuds React, tableaux).
- État réactif, règles de changement, règles de validation, clés/positions/délais d'infobulle, groupes DOM (`$attrs`/`$style`/`$events`) et champs with-label/with-check.
- Liaison au modèle : `$model` est requis sauf si un conteneur ancêtre le fournit via la propagation du modèle ; `$field` est requis sur les nœuds de formulaire à champ unique.
- Ids des modèles de superposition : les ids doivent être uniques dans tout l'arbre de page (sauf si le même objet de nœud est référencé deux fois, ce qui est tout de même rejeté comme doublon), en ignorant les données du modèle et les éléments React pendant le parcours.

### Interrupteurs de configuration

La validation et le message de console d'indication IA `[hx-page]` sont activés par défaut hors production et désactivés en production (`NODE_ENV=production` ou `import.meta.env.PROD` / `MODE=production`). En production, `validatePage(tree).result()` renvoie `{valid: true, errors: []}` sans parcourir l'arbre, et `renderPage` / `renderRoot` rendent directement.

```ts
import {configHxPageAiGuidance, configHxPageValidation} from '@hxbl/page';

configHxPageValidation({enabled: true});   // force validation in production
configHxPageAiGuidance({enabled: false});  // silence console guidance
configHxPageValidation({enabled: undefined}); // restore the environment default
```

Le message d'indication est journalisé à chaque validation ou rendu, que la validation réussisse ou échoue, indépendamment de l'interrupteur de validation.

## Exports et types

La racine du paquet (`@hxbl/page`) exporte :

- Constructeurs : `page`, `flex`, `grid`, `box`, `separator`, `badge`, `callout`, `basic`, `icon`, `button`, `label`, `input`, `textarea`, `checkbox`, `radio`, `mCheckbox`, `mRadio`, `select`, `mSelect`, `optionsLabel`, `datetime`, `date`, `time`, `upload`, `actions`, `buttonBar`, `pagination`, `panel`, `tabs`, `table`, `overlay`, `dialog`, `drawer`, `alert`, `toast`, `rc`, `hxc`.
- Constantes : `ICON_NAMES`.
- Runtime : `renderRoot`, `renderPage`, `validatePage`, `configHxPageValidation`, `configHxPageAiGuidance`, `HxPageRuntime`.
- Types : types de nœuds et d'options tels que `PageContentNode`, `PageContentOrReactNode`, `PageContentNodeValidationResult`, `PageContentNodeValidationError`, `PageInitOptions`, `PageProps`, `ReadyPageProps`, `ErrorPageProps`, `PageAuthorization`, `PageParameters`, `FlexNode`, `GridNode`, `InputNode`, `TableNode`, et les types de nœuds/options propres aux composants.

`HxPageRuntime` est la classe derrière les assistants de runtime exportés. Elle contient le registre de nœuds (`register(type, render, validate)`), les méthodes `validatePage` / `renderPage` / `renderRoot` / `renderContent` / `renderNode`, des assistants de fabrique de nœuds (`buildContentNode`, `isContentNode`, `isReactNode`, `isChildrenNodes`, `isNodeOptions`) et des assistants partagés (`resolveAttrs`, `resolveDomAttrs`, `buildDomGroup`, `buildReactProps`, `renderTooltip`, `renderWithLabelTooltip`, `buildWithLabelProps`, `validateDomGroup`, `validateTooltip`, `validateContentValue`, `validateChildren`, ...). Les pages standard n'ont pas besoin de l'appeler directement ; elle est publique pour les intégrations avancées et le travail sur des nœuds personnalisés.

#### Demo: validation

```tsx
import {callout, flex, label, page, renderPage, validatePage} from '@hxbl/page';

const invalidResult = validatePage({
	$nodeType: '$hx-flex',
	direction: 'dir-y',
	$children: [{$nodeType: '$hx-button', text: ''}]
}).result();

const validResult = validatePage(
	page.flex.vertical([label('Valid page')])
).result();

export default () => renderPage(
	page.flex.vertical({gapY: 'sm', paddingX: 'md', paddingY: 'md'}, [
		label(`Valid tree: ${String(validResult.valid)}`),
		label(`Invalid tree: ${String(invalidResult.valid)}`),
		label(`Errors found: ${String(invalidResult.errors.length)}`),
		flex.vertical({gapY: 'xs'}, invalidResult.errors.map(error => callout.error({
			message: label(`${error.path} — ${error.message}`)
		})))
	])
);
```
