# Échappatoires

La plupart des composants HX ont un nœud de page dédié. Deux échappatoires couvrent le reste : `hxc` pour les composants HX qui suivent les conventions de props HX, et `rc` pour les composants React standard ou les balises natives.

## `hxc`

Constructeur : `hxc(component, options?, children?)`.

Rend un composant React HX avec les props partagées de page. `component` est requis (un type de composant ou un nom de balise). Les options sont réparties automatiquement :

- Champs HX partagés stockés sur le nœud : `$model`, `$field`, `$visible`, `$change`, `$disabled`, `$readonly`, `minWidth`/`width`/`maxWidth`/`minHeight`/`height`/`maxHeight`, `paddingX`/`paddingY`/`paddingT`/`paddingB`, `marginX`/`marginY`/`marginT`/`marginR`/`marginB`/`marginL`, `border`, `borderRadius`, `flexGrow`/`flexAlignSelf`, `gridRow`/`gridRowSpan`/`gridColumn`/`gridColumnSpan`/`gridJustifySelf`/`gridAlignSelf`, `$attrs`, `$style`, `$events` et `$tooltip`.
- Toute autre option reste dans `props` et est transmise inchangée au composant.

Le composant reçoit des props de style HX : `$model`/`$field`, l'état réactif, les jetons de mise en page communs HX, les groupes DOM et l'infobulle rendue. Les `$children` sont rendus comme contenu de page et transmis comme enfants React. Lorsque `$model` est omis, les conteneurs de mise en page HX parents peuvent le fournir via leur propagation normale du modèle. `hxc` n'est pas lui-même une frontière de propagation, mais il n'en ajoute pas non plus de son propre chef.

```ts
import {HxInput} from '@hxbl/components';
import {hxc, page} from '@hxbl/page';

const tree = page.flex.vertical({$model: form}, [
	hxc(HxInput, {$field: 'name', placeholder: 'Name', paddingX: 'sm'})
]);
```

Utilisez `hxc` uniquement pour les composants HX qui n'ont pas de constructeur sémantique. `hxc` valide les champs partagés, la présence du composant, la forme de `props` et les groupes DOM. Un constructeur sémantique tel que `input(...)` est toujours préférable : il documente le nœud, sélectionne la bonne enveloppe et expose les props propres au composant au niveau supérieur.

## `rc`

Constructeur : `rc(component, props?, children?)`.

Échappatoire avancée pour un composant React standard ou une balise native sans gestion des props HX. `props` est transmis tel quel ; les enfants sont rendus comme contenu de page et transmis comme enfants positionnels. `component` est requis (un type de composant, un composant `forwardRef`/`memo` ou un nom de balise).

```ts
import {button, rc, page} from '@hxbl/page';

const tree = page.flex.vertical([
	rc('span', {className: 'muted', 'data-testid': 'muted-text'}, ['Rendered by React']),
	button(rc('strong', null, ['Bold label']))
]);
```

`rc` ne résout pas les props HX, `$model`/`$field`, `$attrs`, `$style`, `$events` ni `$tooltip` ; il transmet uniquement `props` et les enfants rendus. Utilisez `hxc` pour les composants HX, et préférez un constructeur sémantique pour les composants HX qui en ont un.

#### Demo: escape

```tsx
import {ERO} from '@hxbl/data';
import {HxInput} from '@hxbl/components';
import {flex, hxc, label, page, rc, renderPage} from '@hxbl/page';

const model = ERO.reactive({name: 'Ada Lovelace'});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		hxc(HxInput, {
			$field: 'name',
			placeholder: 'Name',
			paddingX: 'sm',
			$attrs: {'data-testid': 'escape-hx-input'}
		}),
		flex.horizontal({gapX: 'xs', alignItems: 'center'}, [
			label('Rendered by rc:'),
			rc('strong', {'data-testid': 'escape-rc-text'}, ['rich React content'])
		])
	])
);
```
