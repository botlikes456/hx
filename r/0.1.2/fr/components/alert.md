# Alert

## Utilisation de base

Boîte de dialogue d'alerte modale avec icône propre au type, message et pied de page. Construite sur `HxOverlay`.

Une alerte est un **modèle** : lui donner un `id`, la rendre une fois, puis l'ouvrir avec `useHxOverlay().show(id, $model)`. Rien n'est rendu tant que `show` n'est pas appelé.

```tsx
const overlay = useHxOverlay();

// Template (render anywhere once)
<HxAlert
  id="save-alert"
  kind="info"
  message="Record saved successfully."
  tailingFooter={<HxButton text="OK" onClick={close} />}
/>

// Open it
overlay.show('save-alert', form);
```

`kind` sélectionne l'icône et la couleur ; un `HxAlert` simple ne rend **aucun bouton** sauf si `leadingFooter` / `tailingFooter` est fourni.

## Alerte de question

```tsx
<HxAlert
  id="delete-alert"
  kind="question"
  message="Delete this item?"
  leadingFooter={<HxButton text="No" variant="outline" onClick={close} />}
  tailingFooter={<HxButton text="Yes" color="danger" onClick={handleDelete} />}
/>
```

## Variantes prédéfinies

```tsx
// Single OK button
<HxInfoAlert id="info" message="Information message" confirm={close} />
<HxSuccessAlert id="success" message="Done!" confirm={close} />
<HxWarnAlert id="warn" message="Warning!" confirm={close} />
<HxErrorAlert id="error" message="Failed!" confirm={close} />

// Yes / No buttons
<HxQuestionAlert id="question" message="Are you sure?" yes={handleYes} no={handleNo} />
```

Tous les callbacks reçoivent `(event, $model, context)` et l'alerte se ferme d'elle-même après l'exécution du callback. `yes` est obligatoire ; `no` est facultatif.

## Props

| Prop | Type | Par défaut | Description |
|------|------|---------|-------------|
| `id` | `string` | — | **Obligatoire.** Id du modèle utilisé par `show()` |
| `kind` | `'info' \| 'success' \| 'question' \| 'warn' \| 'error' \| ReactNode` | — | Type d'alerte, ou élément d'icône personnalisé |
| `message` | `ReactNode` | — | Message du corps de l'alerte |
| `leadingFooter` | `ReactNode` | — | Contenu du pied de page à gauche |
| `tailingFooter` | `ReactNode` | — | Contenu du pied de page à droite |

Les variantes prédéfinies ajoutent :

| Variante | Prop | Type |
|---------|------|------|
| `HxInfoAlert` / `HxSuccessAlert` / `HxWarnAlert` / `HxErrorAlert` | `confirm` | `(ev, $model, context) => void` |
| `HxQuestionAlert` | `yes` (obligatoire), `no` | `(ev, $model, context) => void` |

`HxAlertProps` omet `role`, `maxHeight`, `hideOnClickBackdrop`, `hideOnEscape` et `children` des props de la superposition. `width` est accepté par le type mais toujours forcé à `"sm"`. Le clic sur l'arrière-plan et Échap ne ferment pas une alerte.

## Correspondance des types

| `kind` | Icône | Couleur | Boutons |
|--------|------|--------|---------|
| `'info'` | `Info` | `info` (bleu) | aucun sur un `HxAlert` simple ; OK sur `HxInfoAlert` |
| `'success'` | `Success` | `success` (vert) | OK sur `HxSuccessAlert` |
| `'warn'` | `Exclamation` | `warn` (orange) | OK sur `HxWarnAlert` |
| `'error'` | `Error` | `danger` (rouge) | OK sur `HxErrorAlert` |
| `'question'` | `Question` | `info` (bleu) | Oui / Non sur `HxQuestionAlert` |

## Confirmation

#### Demo: advanced

```tsx
import {useRef} from 'react';
import {ERO} from '@hxbl/data';
import {HxAlert, HxButton, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	const handle = useRef<Parameters<ReturnType<typeof useHxOverlay>['hide']>[0] | null>(null);
	const close = () => handle.current && overlay.hide(handle.current, () => void 0);
	return <>
		<HxButton text="Delete record" color="danger" onClick={() => {
			overlay.show('demo-alert-confirm', model, instance => {
				handle.current = instance;
			});
		}}/>
		<HxAlert id="demo-alert-confirm" kind="question" message="Delete this record? This cannot be undone."
			tailingFooter={<>
				<HxButton text="Cancel" variant="outline" onClick={close}/>
				<HxButton text="Delete" color="danger" onClick={close}/>
			</>}/>
	</>;
};
```


#### Demo: basic

```tsx
import {useRef} from 'react';
import {ERO} from '@hxbl/data';
import {HxAlert, HxButton, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	const handle = useRef<Parameters<ReturnType<typeof useHxOverlay>['hide']>[0] | null>(null);
	return <>
		<HxButton text="Show alert" onClick={() => {
			overlay.show('demo-alert', model, instance => {
				handle.current = instance;
			});
		}}/>
		<HxAlert
			id="demo-alert"
			kind="info"
			message="Record saved successfully."
			tailingFooter={<HxButton text="OK" onClick={() => {
				handle.current && overlay.hide(handle.current, () => void 0);
			}}/>}
		/>
	</>;
};
```
