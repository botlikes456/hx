# Toast

## Utilisation de base

Notification non bloquante avec fermeture automatique facultative. Construite sur `HxOverlay` avec un positionnement de type toast.

Un toast est un **modèle** : lui donner un `id`, le rendre une fois, puis l'ouvrir avec `useHxOverlay().show(id, $model)`.

```tsx
const overlay = useHxOverlay();

// Plain toast: no auto-dismiss by default (dismissDelay is undefined → -1)
<HxToast id="processing-toast" type="info" message="Processing..." />

// Auto-dismiss after the global default (5000 ms)
<HxToast id="saved-toast" type="success" message="Saved!" dismissDelay />

// Custom dismiss delay (ms, minimum 2000)
<HxToast id="expiry-toast" type="warn" message="Session expires soon" dismissDelay={10000} />

// Screen position (default 'top-right', or toastPosition from config)
<HxToast id="low-disk" type="warn" message="Low disk space" position="bottom-right" />

// Dismiss callback
<HxToast id="refresh-toast" type="success" message="Saved!" onDismissed={refresh} />

overlay.show('saved-toast', form);
```

## Variantes prédéfinies

```tsx
<HxInfoToast id="info" message="Changes auto-saved" />
<HxSuccessToast id="success" message="Done!" />
<HxWarnToast id="warn" message="Low disk space" />
<HxErrorToast id="error" message="Upload failed" />
```

## Props

| Prop | Type | Par défaut | Description |
|------|------|---------|-------------|
| `id` | `string` | — | **Obligatoire.** Id du modèle utilisé par `show()` |
| `type` | `'info' \| 'success' \| 'question' \| 'warn' \| 'error' \| ReactNode` | — | Type de toast ou icône personnalisée |
| `position` | `'top-left' \| 'top-right' \| 'bottom-left' \| 'bottom-right'` | `'top-right'` | Coin de l'écran où le toast apparaît |
| `message` | `ReactNode` | — | Contenu du message du toast |
| `dismissDelay` | `boolean \| number` | — | `true` = valeur globale par défaut (5000 ms) ; `number` = ce délai, planché à 2000 ms ; `false` ou omis = aucune fermeture automatique |
| `leadingFooter` | `ReactNode` | — | Contenu du pied de page à gauche |
| `tailingFooter` | `ReactNode` | — | Contenu du pied de page à droite |
| `onDismissed` | `($model, context) => void` | — | Déclenché à la fermeture du toast — par le bouton Dismiss ou par le délai de fermeture (pas d'objet événement, donc pas de paramètre `ev`). Branché sur la vérification d'acceptation du masquage, il se déclenche donc au plus une fois par instance de toast |

`HxToastProps` omet `role`, `width`, `maxHeight`, `hideOnClickBackdrop`, `hideOnEscape`, `tabTrap`, `autoGrabFocus` et `children`. La largeur est fixée à `"md"`, et le clic sur l'arrière-plan / Échap ne ferment jamais un toast.

## Comportements prédéfinis

| Composant | Fermeture automatique | Bouton par défaut |
|-----------|-------------|----------------|
| `HxInfoToast` | Oui (5000 ms) | Dismiss |
| `HxSuccessToast` | Oui (5000 ms) | Dismiss |
| `HxWarnToast` | Oui (5000 ms) | Dismiss |
| `HxErrorToast` | Non | Dismiss |

Les variantes prédéfinies omettent `type`, `leadingFooter` et `tailingFooter` : leur bouton Dismiss ne peut pas être remplacé.

## Délai de fermeture

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxButton, HxToast, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	return <>
		<HxButton text="Show 10s warning" color="warn" onClick={() => overlay.show('demo-toast-warn', model)}/>
		<HxToast id="demo-toast-warn" type="warn" message="Session expires soon" dismissDelay={10000}/>
	</>;
};
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxButton, HxFlex, HxToast, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	return <>
		<HxFlex direction="dir-x" gapX="sm">
			<HxButton text="Info toast" onClick={() => overlay.show('demo-toast-info', model)}/>
			<HxButton text="Success toast" color="success" onClick={() => overlay.show('demo-toast-success', model)}/>
		</HxFlex>
		<HxToast id="demo-toast-info" type="info" message="Processing..." dismissDelay/>
		<HxToast id="demo-toast-success" type="success" message="Saved!" dismissDelay/>
	</>;
};
```
