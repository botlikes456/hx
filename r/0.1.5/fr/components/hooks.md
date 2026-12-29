# Hooks

Hooks React exportés par `@hxbl/components`.

---

## useHxInputCompositionHandlers

Enveloppe les événements de composition IME d'un champ de saisie, en mettant le texte en mémoire tampon tant qu'une composition CJK est active afin que le modèle ne soit pas mis à jour au milieu de la composition.

```ts
import { useHxInputCompositionHandlers } from '@hxbl/components';

const { onCompositionStart, onCompositionEnd } = useHxInputCompositionHandlers({
  $model,
  context,
  compositionRef,      // { enabled, text }, shared with the value handlers
  onTextValueChange,   // receives the final text when composition ends
  onCompositionStart: onStart,   // optional, called after the built-in handling
  onCompositionEnd: onEnd        // optional, called after the built-in handling
});
```

Tant que `compositionRef.current.enabled` vaut `true`, les modifications de texte sont mises en mémoire tampon dans `compositionRef.current.text` au lieu d'atteindre le modèle. `onCompositionEnd` efface l'indicateur et transmet le texte final à `onTextValueChange`.

---

## useHxInputValueChangeAndCommit

Relie le texte d'affichage d'un champ de saisie à un modèle `@hxbl/data`, avec deux stratégies de mise à jour : temporisée (par défaut) et uniquement à la perte de focus. C'est le noyau partagé de `HxInput`, `HxTextarea` et `HxFormatInput` ; utiliser ces composants, sauf pour construire un champ de saisie personnalisé.

```ts
import { ERO } from '@hxbl/data';
import { useFuncResultRef, useHxInputValueChangeAndCommit } from '@hxbl/components';

const context = useHxContext();
const valueBeforeEmitRef = useFuncResultRef(() => ({
  $model,
  $field,
  value: fromModel(ERO.revoke(ERO.getValue($model, $field)), context)
}));
const compositionRef = useRef({ enabled: false, text: '' });

const { onTextValueChange, commitCurrentValue } = useHxInputValueChangeAndCommit({
  $model,
  $field,
  fromModelValue: fromModel,   // model value -> display string, required
  toModelValue: toModel,       // display string -> model value, identity when omitted
  emitChangeOnBlur,
  emitChangeDelay,
  context,
  valueBeforeEmitRef,
  compositionRef
});
```

- `onTextValueChange(text)` — à appeler à chaque modification et à la fin de la composition IME.
- `commitCurrentValue(text)` — à appeler à la perte de focus et sur Entrée : synchronise le modèle avec le texte d'affichage et émet l'événement de changement lorsque la valeur a réellement changé.

`emitChangeOnBlur` sélectionne la stratégie. Lorsqu'il vaut `true`, chaque frappe écrit le modèle silencieusement et seule la perte de focus / Entrée émet ; lorsqu'il vaut `false`, les mises à jour sont émises après `emitChangeDelay` millisecondes d'inactivité, et `0` émet immédiatement.

`valueBeforeEmitRef` est un `MutableRefObject<ValueBeforeEmitRefType<T>>` contenant la dernière valeur d'affichage émise avec le `$model` / `$field` auquel elle appartient. Le hook la redérive de la valeur actuelle du modèle lorsque cette liaison change, de sorte que relier à nouveau un champ de saisie monté n'émet pas d'événement de changement parasite.

---

## useSelectOptions

Charge la liste d'options d'un composant de type sélecteur et la conserve dans une ref.

```ts
import { useSelectOptions } from '@hxbl/components';

const optionsRef = useSelectOptions({
  $model,                       // required
  $field,                       // required
  captureValueChangeOnOptionsChange: true,  // default
  mainOptionsHolder: false      // true for the component that owns/loads the options
});

optionsRef.current; // { options: Array<HxSelectOption>, loaded: boolean }
```

Le hook s'abonne aussi aux événements de chargement/changement d'options et réécrit la nouvelle valeur via `$model` / `$field` lorsque `captureValueChangeOnOptionsChange` est vrai. Utiliser `useHxSelectOptions()` pour le contexte événementiel de bas niveau (`askOptions`, `onOptionsLoad`, `onValueChange`, etc.).

---

## useHxPopup

Accède au contexte de popup fourni par `HxPopupProvider`. L'utiliser dans le contenu de la popup pour contrôler celle-ci.

```ts
import { useHxPopup } from '@hxbl/components';

function PopupContent() {
  const { hide, relayout, on, off, emit } = useHxPopup();
  return <HxButton text="Close" onClick={hide} />;
}
```

`show(triggerEl, options)` nécessite l'élément déclencheur et les options de rendu ; l'ouverture est donc normalement pilotée par le composant déclencheur plutôt que par le contenu de la popup. `on` / `off` / `emit` fournissent un canal d'événements personnalisé partagé entre le déclencheur et le contenu de la popup.

---

## usePopupVisibleRef

Gestionnaire de visibilité côté déclencheur pour `HxPopup`, conçu pour être utilisé avec `useHxPopup`. Il regroupe les trois éléments dont un déclencheur de popup a toujours besoin :

- détection externe de `focusin` / `click` — ferme la popup lorsque l'interaction se produit en dehors du déclencheur et de la popup ;
- détection de `scroll` / `resize` des ancêtres — appelle `relayout` tant que la popup est ouverte et la ferme lorsque le déclencheur sort de la vue ;
- le contexte de popup lui-même — renvoyé sous forme de `context`, de sorte que le déclencheur n'a pas à appeler `useHxPopup` séparément.

```ts
import { usePopupVisibleRef } from '@hxbl/components';

const triggerRef = useRef<HTMLDivElement>(null);
const { context, visibleRef } = usePopupVisibleRef({
  elementRef: triggerRef,
  beforeHideByFocusInOrClickOutPopup: () => triggerRef.current?.removeAttribute('data-hx-focus'),
  onFocusInOrClickInPopup: () => triggerRef.current?.setAttribute('data-hx-focus', '')
});

visibleRef.current.show(disabled, {minWidth, maxHeight, position: 'bottom'});  // open
visibleRef.current.hide();                                                    // close
```

`visibleRef.current` expose `show(disabled, options?)`, `hide()`, `isVisible()` et `clean()`.

`isVisible()` interroge le portail de popup sur son état de cycle de vie (`useHxPopup().isVisible`), de sorte que le déclencheur et la popup sont toujours d'accord. Il renvoie `true` dès l'affichage de la popup jusqu'à la fin de l'animation de fermeture.

`options` est un `HxPopupRenderOptions` — `position` / `alignTo` imposent le placement, `minWidth` / `maxWidth` / `minHeight` / `maxHeight` dimensionnent la popup. Les mêmes options sont réutilisées lorsqu'un ancêtre défile ou se redimensionne et que la popup se remet en page.

Utiliser `visibleRef.current.show()` / `.hide()` plutôt que `context.show()` / `context.hide()` : `show` appelle déjà `context.show(elementRef.current, options)`, et `hide` appelle déjà `context.hide()`. Appeler les deux émet `popup-hide` deux fois. `clean()` désinstalle uniquement les écouteurs et est destiné au nettoyage au démontage.

L'argument `disabled` n'empêche pas l'ouverture de la popup — il décide seulement si les écouteurs installés réagissent. Protéger l'appel par une vérification `!disabled` propre.

Les callbacks d'options sont capturés au premier rendu et ne sont jamais reconstruits ; les garder purs ou ne référencer que des refs stables. `ignoreFocusIn` / `ignoreClick` remplacent la vérification par défaut au lieu de l'étendre : une fois fournis, le test intégré « la cible est dans `elementRef` » ne s'exécute plus, donc renvoyer `false` signifie « ne pas ignorer cet événement ».

---

## useHxTabHeader

Accède au contexte événementiel de l'en-tête d'onglet englobant. Il propose uniquement l'enregistrement d'écouteurs. Exporté depuis le barrel du package.

```ts
import { useHxTabHeader } from './tab-header-provider';

const tabHeader = useHxTabHeader();
tabHeader.onCheckActive(listener);   // answer check requests
tabHeader.offCheckActive(listener);
tabHeader.onActive(listener);        // hear activation requests
tabHeader.offActive(listener);
```

---

## useHxTabBody

Accède au contexte événementiel du corps d'onglet englobant : `checkActive(callback)`, `checkActiveable(callback)` et `active({markOrIndex, activeCheck?, activeableCheck?})` — le dernier permet à un composant situé dans un onglet d'activer lui-même un onglet (`activeCheck` ignore une cible déjà active, `activeableCheck` respecte la visibilité/le caractère désactivé, les deux valant `true` par défaut). Exporté depuis le barrel du package. En dehors du sous-arbre des onglets, y accéder avec `findClosestHxTabBody(useHxContext())`.

---

## useHxTabs

Accède au contexte événementiel du conteneur d'onglets. Il n'a pas de champs `tabs` / `activeMark` / `switchToTab`. Exporté depuis le barrel du package. En dehors du sous-arbre des onglets, y accéder avec `findClosestHxTabs(useHxContext())`.

```ts
import { useHxTabs } from './tabs-provider';

const tabs = useHxTabs();
tabs.getActiveMarkAndIndex((index, mark) => { /* ... */ });
tabs.checkActive(markOrIndex, active => { /* ... */ });
tabs.checkActiveable(markOrIndex, activeable => { /* ... */ });
tabs.active(markOrIndex);        // request activation
tabs.doActive(index, mark);      // perform activation after validation
tabs.activeChanged(active, index, mark);
```

Chaque méthode a des contreparties d'écouteur `on…` / `off…`. Voir `HxTabsContext` pour la liste complète.

---

## useHxHierarchy

Lit le contexte de hiérarchie du `HxHierarchyProvider` le plus proche. Les contextes de composant (onglets, corps d'onglet, en-tête d'onglet, panneau, instance de superposition, tableau, corps de tableau, ligne de tableau, cellule de tableau) sont enveloppés dans une chaîne reflétant l'arborescence React, afin que tout composant puisse atteindre un contexte ancêtre par son nom. Le contenu du portail se résout vers ses ancêtres sur le site de déclaration.

```ts
import { useHxContext, useHxHierarchy } from '@hxbl/components';

const hierarchy = useHxHierarchy();                    // or useHxContext().hierarchy
hierarchy?.closest('HxPanelContext');                 // nearest ancestor by registered name
hierarchy?.ancestors();                               // all React-tree ancestors, nearest first
```

`useHxHierarchyBound(ref)` lie le contexte de hiérarchie le plus proche à un élément DOM pendant toute la durée de vie de l'élément ; l'élément porte `data-hx-hierarchy-context` avec le nom enregistré et un handle indexé par symbole. Depuis du code DOM brut, les mêmes informations sont accessibles sans React :

```ts
import { closestComponentContextOf, componentContexts, componentContextsAndNames } from '@hxbl/components';

// cast to the structural context type you expect
const panel = closestComponentContextOf(el, 'HxPanelContext') as PanelContextLike | undefined;
componentContexts(el);          // every DOM-bound ancestor context, innermost first
componentContextsAndNames(el);  // the same list as { name, context } pairs
```

Le parcours DOM ne collecte que les ancêtres liés au DOM ; les ancêtres de l'arborescence React au-delà sont accessibles depuis chaque entrée via `closest()` / `ancestors()`.

---

## useHxUpload

Accède au contexte événementiel du téléversement. Il n'expose pas directement la liste de fichiers. **Non exporté depuis le barrel du package** — interne à l'implémentation du téléversement.

```ts
import { useHxUpload } from './upload-provider';

const upload = useHxUpload();
upload.fileUploaded(oldDetails, newDetails);
upload.fileDeleted(file);
upload.clearError();
upload.raiseError(errorNode);
```

Chaque méthode a des contreparties d'écouteur `on…` / `off…` (`onFileUploaded`, `onFileDeleted`, `onClearError`, `onRaiseError`).

---

## useAcceptCheck

Vérifie que les téléversements en mode galerie déclarent des types d'image `accept` et consigne un avertissement/tableau dans la console lorsqu'ils ne le font pas. Il ne renvoie rien. **Non exporté depuis le barrel du package.**

```ts
import { useAcceptCheck } from './use-accept-check';

useAcceptCheck('gallery', ['image/jpeg', 'image/png']);
```

La signature est `useAcceptCheck(variant: HxUploadVariant, accept?: string | string[])`. Pour normaliser une chaîne accept, utiliser `computeAccept(accept)` — il renvoie une chaîne jointe par des virgules ou `undefined`, pas un prédicat.

---

## useFuncResultRef

Crée une ref dont la valeur `current` est le résultat de `func`, évalué une fois au montage.

```ts
import { useFuncResultRef } from '@hxbl/components';

const optionsRef = useFuncResultRef(() => createExpensiveOptions());
const options = optionsRef.current;
```

Contrairement à `useRef(func())` — où l'argument est réévalué à chaque rendu et le résultat ignoré — `func` ici s'exécute exactement une fois (comme initialiseur paresseux de `useState`). L'objet renvoyé conserve une identité stable entre les rendus ; il est donc sûr de le placer dans les tableaux de dépendances d'un effet.

`func` n'est jamais rappelé ; il ne doit donc pas dépendre de props ou d'états changeants ; les changements ultérieurs sont ignorés, comme pour un argument d'initialisation de `useRef`.

---

## Hooks internes partagés

Ils sont exportés pour construire des composants personnalisés sur les mêmes fondations.

| Hook | Signature / résultat |
|------|--------------------|
| `useDataMonitor(options)` | Lit `$visible` / `$disabled` / `$readonly` / `$change` depuis les props du composant et s'abonne aux moniteurs ; renvoie `{visible, disabled, readonly}` |
| `useCheckMonitor(options)` | Exécute la règle `$check` lorsqu'un champ surveillé change et l'enregistre pour un envoi manuel ; renvoie `{error?: HxCheckResultWithLevel}`. Une règle sans `on` utilise `$supplyOn`, sans les deux elle ne s'exécute que lors d'un envoi manuel. `elementRef` est la ref de l'élément de message remis à l'envoi |
| `computeMonitorPaths(on, $model, def)` | Normalise un chemin ou un tableau de chemins en chemins racine absolus |
| `useForceUpdate()` | Renvoie une fonction de dispatch qui re-rend **uniquement le composant appelant** (jamais un autre composant ni le fournisseur) |
| `useDualRef(fRef)` | Renvoie une ref à placer sur l'élément et maintient la ref transmise synchronisée avec elle : définie lorsque l'élément est attaché, effacée lorsqu'il est détaché |
| `useDelayedFunc(defaultTimeout = 100)` | Renvoie `{delay(key, func, timeout?), clear(key?)}` ; les fonctions asynchrones sont attendues et les erreurs consignées |
| `usePropsToDomExpose(rest, $model, context, dataAttrs?)` | Exécute le calculateur d'attributs du composant, élague les props consommées et ajoute le câblage du survol d'infobulle |
