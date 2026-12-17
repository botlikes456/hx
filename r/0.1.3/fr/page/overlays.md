# Superpositions

Les nœuds de superposition décrivent les modèles `HxOverlay`, `HxDialog`, `HxDrawer`, `HxAlert` et `HxToast`. Ils ne sont pas visibles tant qu'ils ne sont pas affichés. Chaque modèle est enregistré par un id chaîne unique ; `validatePage` signale les ids en double.

## Modèles et handles nommés

- Les constructeurs directs prennent un `id` explicite : `dialog({id: 'edit', ...}, children)`.
- Les raccourcis de handle nommés fixent l'id au nom de la méthode : `dialog.edit(options, children?)` enregistre l'id `'edit'`, `drawer.filters(...)` enregistre `'filters'` et `overlay.detail(...)` enregistre `'detail'`.
- Les handles de base d'alerte et de toast fonctionnent de la même manière : `alert.confirm(...)` et `toast.notice(...)` enregistrent ces noms de méthode.
- Les handles préréglés d'alerte et de toast utilisent des méthodes imbriquées : `alert.question.deleteConfirm(...)` enregistre l'id `'deleteConfirm'`, `toast.info.infoToast(...)` enregistre l'id `'infoToast'`. L'aliassage du préréglage préserve le comportement : `const infoToast = toast.info; infoToast.customHandle(...)`.
- Les appels directs aux préréglages (par exemple `alert.question({...})` ou `toast.success({...})`) exigent toujours un `id` unique explicite afin que plusieurs instances n'entrent jamais en collision.

Déclenchez les modèles depuis les gestionnaires d'événements, dont le troisième argument est le `HxContext` :

```ts
button('Edit', {
	$events: {
		onClick: (_event, model, context) => context.overlay.show('edit', model)
	}
});

dialog.edit({width: 'md', hideOnEscape: true}, [
	input({$field: 'name', $label: 'Name'}),
	button('Save', {
		$events: {
			onClick: (_event, _model, context) => findClosestHxOverlayInstance(context)?.hide(() => (void 0))
		}
	})
]);
```

- `context.overlay.show(id, model)` rend le modèle et transmet `model` à son contenu. Le modèle est interposé dans le contenu, de sorte que les nœuds de page dans une superposition peuvent omettre `$model` et lier `$field` relativement au modèle affiché.
- Masquez de l'extérieur avec `context.overlay.hide(instanceHandle, callback?)` en utilisant le handle d'instance natif transmis au rappel de show.
- Pour les actions de fermeture rendues dans le contenu d'une superposition, importez `findClosestHxOverlayInstance` depuis `@hxbl/components` et appelez `findClosestHxOverlayInstance(context)?.hide(...)`. Il remonte la hiérarchie de contexte jusqu'à l'instance de superposition la plus proche, il ne fonctionne donc qu'à l'intérieur du contenu de superposition et renvoie `undefined` en dehors des superpositions ; ne l'utilisez pas comme remplacement général du handle d'instance natif.

Les nœuds de superposition acceptent les groupes DOM et `$tooltip` lorsque leur contenu rendu les prend en charge, et `$model` est disponible sur le nœud de modèle. Ils n'héritent pas des jetons de taille/espacement de `HxCommonProps`.

## `overlay`

Constructeur : `overlay({id, role, ...options}, children?)` ou `overlay.<handle>({role, ...options}, children?)`. `id` et `role` sont requis sur la fabrique de base ; le raccourci de handle fournit `id`.

Modèle de superposition de base avec un rôle explicite. Champs :

| Option | Type | Description |
| --- | --- | --- |
| `id` | `string` | Id de modèle unique requis sur les appels directs. |
| `role` | `HxOverlayRole` | Rôle requis : `alert`, `dialog`, `drawer-top`/`drawer-left`/`drawer-right`/`drawer-bottom`, `toast-tl`/`toast-tr`/`toast-br`/`toast-bl`. |
| `width` | `HxSize` | Jeton de largeur de la superposition. |
| `maxHeight` | `HxSize` | Jeton de hauteur maximale de la superposition. |
| `autoGrabFocus` | `boolean` | Prend le focus à l'ouverture. |
| `zIndex` | `number` | Ordre de la pile de portails. |
| `hideOnClickBackdrop` | `boolean` | Ferme au clic sur l'arrière-plan. |
| `hideOnEscape` | `boolean` | Ferme sur Échap. |
| `tabTrap` | `boolean` | Piège le focus clavier à l'intérieur de la superposition. |

Les enfants acceptent du contenu de page et reçoivent le modèle affiché. Les groupes DOM et `$tooltip` s'appliquent au conteneur de contenu de la superposition.

```ts
overlay.detail({role: 'dialog', width: 'md', hideOnEscape: true}, [
	flex.vertical({gapY: 'sm'}, [label({$field: 'name'}), button('Close', {$events: {onClick: close}})])
]);
```

## `dialog`

Constructeur : `dialog({id, ...options}, children?)` ou `dialog.<handle>({...options}, children?)`. `id` est requis sur les appels directs.

Modèle de boîte de dialogue modale avec le rôle `"dialog"`. Il rend `HxDialog` et accepte `width`, `maxHeight`, `autoGrabFocus`, `zIndex`, `hideOnClickBackdrop`, `hideOnEscape` et `tabTrap`. Les enfants reçoivent le modèle affiché ; les groupes DOM et `$tooltip` s'appliquent au conteneur de contenu de la boîte de dialogue.

```ts
dialog.edit({width: 'md', hideOnClickBackdrop: true}, [
	flex.vertical({gapY: 'sm'}, [
		input({$field: 'name', $label: 'Name'}),
		button('Save', {$events: {onClick: save}})
	])
]);
```

## `drawer`

Constructeur : `drawer({id, position?, ...options}, children?)` ou `drawer.<handle>({position?, ...options}, children?)`. `id` est requis sur les appels directs.

Modèle de tiroir latéral rendu avec `HxDrawer`. Il accepte les mêmes champs d'affichage que `dialog`, plus `position` :

| Option | Type | Défaut | Description |
| --- | --- | --- | --- |
| `position` | `'top' \| 'right' \| 'bottom' \| 'left'` | `'right'` | Bord du tiroir. |

```ts
drawer.filters({position: 'bottom', width: 'lg', hideOnClickBackdrop: true}, [
	flex.horizontal({gapX: 'md'}, [label('Filters'), button('Apply', {color: 'primary'})])
]);
```

## `alert`

Constructeurs : `alert({id, kind, message, ...options})`, `alert.<handle>({kind, message, ...options})`, préréglage `alert.<preset>({id, message, ...options})` et handle préréglé `alert.<preset>.<handle>({message, ...options})`.

Modèle de superposition d'alerte : `HxAlert` de base ou les variantes préconstruites `HxInfoAlert`, `HxSuccessAlert`, `HxWarnAlert`, `HxErrorAlert` et `HxQuestionAlert`. Les préréglages sont `info`, `success`, `warn`, `error` et `question`. Les appels directs exigent `id` ; les méthodes de handle de base et préréglées utilisent le nom de la méthode comme id.

| Option | Type | Description |
| --- | --- | --- |
| `id` | `string` | Id unique requis sur les appels directs. |
| `kind` | `HxCalloutKind \| contenu de page` | Type préréglé ou icône personnalisée ; requis sur la fabrique de base. |
| `message` | contenu de page | Message principal requis. |
| `leadingFooter`, `tailingFooter` | contenu de page | Boutons de pied de page personnalisés ; fabrique de base uniquement. |
| `confirm` | fonction | Rappel OK sur les préréglages `info`, `success`, `warn` et `error`. |
| `yes` | fonction | Rappel de confirmation requis sur `alert.question`. |
| `no` | fonction | Rappel d'annulation optionnel sur `alert.question`. |
| `width`, `autoGrabFocus`, `zIndex`, `tabTrap` | champs d'affichage de superposition | Options de taille, de focus et d'empilement. |

La fermeture d'une alerte suit la sémantique du composant : l'alerte ne se ferme pas sur l'arrière-plan ni sur Échap. Les variantes préréglées remplacent les pieds de page construits à la main. Utilisez `alert.question` pour les confirmations.

```ts
alert.question.deleteConfirm({
	width: 'sm',
	message: 'Delete this order?',
	yes: (_event, model) => remove(model),
	no: () => (void 0)
});
```

## `toast`

Constructeurs : `toast({id, type, message, ...options})`, `toast.<handle>({type, message, ...options})`, préréglage `toast.<preset>({id, message, ...options})` et handle préréglé `toast.<preset>.<handle>({message, ...options})`.

Modèle de notification toast : `HxToast` de base ou les variantes préconstruites `HxInfoToast`, `HxSuccessToast`, `HxQuestionToast`, `HxWarnToast` et `HxErrorToast`. Les préréglages sont `info`, `success`, `question`, `warn` et `error`. Les appels directs exigent `id` ; les méthodes de handle utilisent le nom de la méthode comme id.

| Option | Type | Défaut | Description |
| --- | --- | --- | --- |
| `id` | `string` | requis sur les appels directs | Id unique. |
| `type` | `HxCalloutKind \| contenu de page` | — | Type préréglé ou icône personnalisée sur la fabrique de base. |
| `message` | contenu de page | — | Message requis. |
| `position` | `'top-left' \| 'top-right' \| 'bottom-left' \| 'bottom-right'` | `'top-right'` | Coin du toast. |
| `dismissDelay` | `boolean \| number` | — | Activation de la fermeture automatique ou délai. |
| `onDismissed` | fonction | — | Rappel de fermeture. |
| `leadingFooter`, `tailingFooter` | contenu de page | — | Pieds de page personnalisés ; fabrique de base uniquement. |
| `zIndex` | `number` | — | Ordre de la pile de portails. |

Les toasts préréglés rendent un bouton Fermer. `info`, `success`, `question` et `warn` se ferment automatiquement par défaut ; `error` reste ouvert. Toast ne prend pas en charge les props communes de mise en page.

```ts
toast.success.saved({message: 'Order saved'});
toast.error.saveFailed({message: 'Could not save the order'});
```

Toast n'a pas les champs `width`/`maxHeight`/`hideOnClickBackdrop`/`hideOnEscape`/`tabTrap`/`autoGrabFocus`. Voir [Overlay](/components/overlay), [Alert](/components/alert) et [Toast](/components/toast).

#### Demo: overlays

```tsx
import {ERO} from '@hxbl/data';
import {findClosestHxOverlayInstance, type HxContext} from '@hxbl/components';
import {alert, button, dialog, flex, input, label, page, renderPage, toast} from '@hxbl/page';

const model = ERO.reactive({
	customer: {name: 'Ada Lovelace', email: 'ada@example.com'},
	lastAction: 'None'
});

const show = (id: string) => (_event: unknown, boundModel: unknown, context: HxContext) => {
	context.overlay.show(id, (boundModel ?? model) as never);
};

const record = (name: string) => (_event: unknown, boundModel: unknown) => {
	if (boundModel != null) {
		const target = boundModel as {lastAction?: string};
		target.lastAction = name;
	}
};

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
			button('Edit customer', {$events: {onClick: show('edit')}}),
			button('Delete', {color: 'danger', $events: {onClick: show('deleteConfirm')}}),
			button('Show toast', {variant: 'outline', $events: {onClick: show('savedToast')}})
		]),
		flex.horizontal({gapX: 'sm', alignItems: 'center'}, [
			label('Last action:'),
			label({$field: 'lastAction', color: 'success', opaque: true, paddingX: 'sm', borderRadius: 'sm'})
		]),
		dialog.edit({width: 'md', hideOnClickBackdrop: true, hideOnEscape: true}, [
			flex.vertical({gapY: 'sm'}, [
				input({$field: 'customer.name', $label: 'Name'}),
				input({$field: 'customer.email', $label: 'Email'}),
				flex.horizontal({gapX: 'sm', justifyContent: 'end'}, [
					button('Cancel', {
						variant: 'ghost',
						$events: {onClick: (_event, _model, context) => findClosestHxOverlayInstance(context)?.hide(() => (void 0))}
					}),
					button('Save', {
						color: 'primary',
						$events: {onClick: (_event, _model, context) => findClosestHxOverlayInstance(context)?.hide(() => (void 0))}
					})
				])
			])
		]),
		alert.question.deleteConfirm({
			width: 'sm',
			message: label('Delete this customer?'),
			yes: record('deleted'),
			no: record('kept')
		}),
		toast.success.savedToast({message: label('Customer saved'), onDismissed: record('toast dismissed')})
	])
);
```
