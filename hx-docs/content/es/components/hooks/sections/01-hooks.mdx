# Hooks

Hooks de React exportados por `@hxbl/components`.

---

## useHxInputCompositionHandlers

Envuelve los eventos de composición IME para una entrada, almacenando en búfer el texto mientras una composición CJK está activa para que el modelo no se actualice a mitad de la composición.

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

Mientras `compositionRef.current.enabled` es `true`, los cambios de texto se almacenan en búfer en `compositionRef.current.text` en lugar de llegar al modelo. `onCompositionEnd` borra el indicador y reenvía el texto final a `onTextValueChange`.

---

## useHxInputValueChangeAndCommit

Conecta el texto de visualización de una entrada a un modelo de `@hxbl/data`, con dos estrategias de actualización: con debounce (predeterminada) y solo al perder el foco. Es el núcleo compartido de `HxInput`, `HxTextarea` y `HxFormatInput`; usa esos componentes a menos que estés creando una entrada personalizada.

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

- `onTextValueChange(text)` — llámalo en cada cambio y al finalizar la composición IME.
- `commitCurrentValue(text)` — llámalo al perder el foco y al pulsar Enter: sincroniza el modelo con el texto de visualización y emite el evento de cambio cuando el valor cambió realmente.

`emitChangeOnBlur` selecciona la estrategia. Cuando es `true`, cada pulsación de tecla escribe el modelo silenciosamente y solo al perder el foco / Enter emite; cuando es `false`, las actualizaciones se emiten después de `emitChangeDelay` milisegundos de inactividad, y `0` emite inmediatamente.

`valueBeforeEmitRef` es un `MutableRefObject<ValueBeforeEmitRefType<T>>` que contiene el último valor de visualización emitido junto con el `$model` / `$field` al que pertenece. El hook lo vuelve a derivar del valor actual del modelo cuando cambia ese enlace, de modo que volver a enlazar una entrada montada no emite un evento de cambio espurio.

---

## useSelectOptions

Carga la lista de opciones para un componente tipo select y la mantiene en una ref.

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

El hook también se suscribe a los eventos de carga/cambio de opciones y escribe el nuevo valor de vuelta mediante `$model` / `$field` cuando `captureValueChangeOnOptionsChange` es true. Usa `useHxSelectOptions()` para el contexto de eventos de bajo nivel (`askOptions`, `onOptionsLoad`, `onValueChange`, …).

---

## useHxPopup

Accede al contexto de popup proporcionado por `HxPopupProvider`. Úsalo dentro del contenido del popup para controlar el popup.

```ts
import { useHxPopup } from '@hxbl/components';

function PopupContent() {
  const { hide, relayout, on, off, emit } = useHxPopup();
  return <HxButton text="Close" onClick={hide} />;
}
```

`show(triggerEl, options)` requiere el elemento activador y las opciones de renderizado, por lo que la apertura normalmente la impulsa el componente activador, no el contenido del popup. `on` / `off` / `emit` proporcionan un canal de eventos personalizado compartido entre el activador y el contenido del popup.

---

## usePopupVisibleRef

Gestor de visibilidad del lado del activador para `HxPopup`, diseñado para usarse junto con `useHxPopup`. Agrupa las tres cosas que un activador de popup siempre necesita:

- detección de `focusin` / `click` fuera — cierra el popup cuando la interacción cae fuera tanto del activador como del popup,
- detección de `scroll` / `resize` de ancestros — llama a `relayout` mientras el popup está abierto, y lo cierra cuando el activador sale de la vista al desplazarse,
- el propio contexto de popup — devuelto como `context`, para que el activador no tenga que llamar a `useHxPopup` por separado.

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

`visibleRef.current` expone `show(disabled, options?)`, `hide()`, `isVisible()` y `clean()`.

`isVisible()` pregunta al portal del popup por su estado del ciclo de vida (`useHxPopup().isVisible`), por lo que el activador y el popup siempre coinciden. Informa `true` desde el momento en que se muestra el popup hasta que termina la animación de cierre.

`options` es un `HxPopupRenderOptions`: `position` / `alignTo` fuerzan la colocación, `minWidth` / `maxWidth` / `minHeight` / `maxHeight` dimensionan el popup. Las mismas opciones se reutilizan cuando un ancestro se desplaza o redimensiona y el popup vuelve a maquetarse.

Usa `visibleRef.current.show()` / `.hide()` en lugar de `context.show()` / `context.hide()`: `show` ya llama a `context.show(elementRef.current, options)`, y `hide` ya llama a `context.hide()`. Llamar a ambos emite `popup-hide` dos veces. `clean()` solo desinstala las escuchas y está pensado para la limpieza al desmontar.

El argumento `disabled` no impide que el popup se abra: solo decide si las escuchas instaladas reaccionan. Protege la llamada con tu propia comprobación `!disabled`.

Las devoluciones de llamada de las opciones se capturan en el primer renderizado y nunca se reconstruyen, así que mantenlas puras o referencia solo refs estables. `ignoreFocusIn` / `ignoreClick` reemplazan la comprobación predeterminada en lugar de ampliarla: una vez proporcionadas, la prueba integrada «el objetivo está dentro de `elementRef`» ya no se ejecuta, así que devolver `false` significa «no ignorar este evento».

---

## useHxTabHeader

Accede al contexto basado en eventos del encabezado de pestaña envolvente. Solo tiene registro de escuchas. Exportado desde el barrel del paquete.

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

Accede al contexto basado en eventos del cuerpo de pestaña envolvente: `checkActive(callback)`, `checkActiveable(callback)` y `active({markOrIndex, activeCheck?, activeableCheck?})` — el último permite que un componente dentro de una pestaña active una pestaña por sí mismo (`activeCheck` omite un objetivo ya activo, `activeableCheck` respeta la visibilidad/deshabilitado, ambos `true` por defecto). Exportado desde el barrel del paquete. Fuera del subárbol de pestañas, accede a él con `findClosestHxTabBody(useHxContext())`.

---

## useHxTabs

Accede al contexto basado en eventos del contenedor de pestañas. No tiene campos `tabs` / `activeMark` / `switchToTab`. Exportado desde el barrel del paquete. Fuera del subárbol de pestañas, accede a él con `findClosestHxTabs(useHxContext())`.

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

Cada método tiene contrapartes de escucha `on…` / `off…`. Consulta `HxTabsContext` para la lista completa.

---

## useHxHierarchy

Lee el contexto de jerarquía del `HxHierarchyProvider` más cercano. Los contextos de componente (tabs, tab body, tab header, panel, overlay instance, table, table body, table row, table cell) se envuelven en una cadena que refleja el árbol React, por lo que cualquier componente puede alcanzar un contexto ancestro por nombre. El contenido de portal se resuelve a sus ancestros del sitio de declaración.

```ts
import { useHxContext, useHxHierarchy } from '@hxbl/components';

const hierarchy = useHxHierarchy();                    // or useHxContext().hierarchy
hierarchy?.closest('HxPanelContext');                 // nearest ancestor by registered name
hierarchy?.ancestors();                               // all React-tree ancestors, nearest first
```

`useHxHierarchyBound(ref)` vincula el contexto de jerarquía más cercano a un elemento DOM durante la vida del elemento; el elemento lleva `data-hx-hierarchy-context` con el nombre registrado y un manejador con clave de símbolo. Desde código DOM simple se puede alcanzar la misma información sin React:

```ts
import { closestComponentContextOf, componentContexts, componentContextsAndNames } from '@hxbl/components';

// cast to the structural context type you expect
const panel = closestComponentContextOf(el, 'HxPanelContext') as PanelContextLike | undefined;
componentContexts(el);          // every DOM-bound ancestor context, innermost first
componentContextsAndNames(el);  // the same list as { name, context } pairs
```

El recorrido por el DOM recoge solo ancestros vinculados al DOM; los ancestros del árbol React más allá de ellos son alcanzables desde cada entrada mediante `closest()` / `ancestors()`.

---

## useHxUpload

Accede al contexto de eventos de upload. No expone directamente la lista de archivos. **No se exporta desde el barrel del paquete**: es interno a la implementación de upload.

```ts
import { useHxUpload } from './upload-provider';

const upload = useHxUpload();
upload.fileUploaded(oldDetails, newDetails);
upload.fileDeleted(file);
upload.clearError();
upload.raiseError(errorNode);
```

Cada método tiene contrapartes de escucha `on…` / `off…` (`onFileUploaded`, `onFileDeleted`, `onClearError`, `onRaiseError`).

---

## useAcceptCheck

Comprueba que las subidas en modo galería declaren tipos `accept` de imagen y registra una advertencia/tabla en consola cuando no lo hacen. No devuelve nada. **No se exporta desde el barrel del paquete.**

```ts
import { useAcceptCheck } from './use-accept-check';

useAcceptCheck('gallery', ['image/jpeg', 'image/png']);
```

La firma es `useAcceptCheck(variant: HxUploadVariant, accept?: string | string[])`. Para normalizar una cadena de accept, usa `computeAccept(accept)`: devuelve una cadena separada por comas o `undefined`, no un predicado.

---

## useFuncResultRef

Crea una ref cuyo valor `current` es el resultado de `func`, evaluado una vez al montar.

```ts
import { useFuncResultRef } from '@hxbl/components';

const optionsRef = useFuncResultRef(() => createExpensiveOptions());
const options = optionsRef.current;
```

A diferencia de `useRef(func())`, donde el argumento se reevalúa en cada renderizado y el resultado se descarta, aquí `func` se ejecuta exactamente una vez (como inicializador perezoso de `useState`). El objeto devuelto mantiene una identidad estable entre renderizados, por lo que es seguro ponerlo en arrays de dependencias de efectos.

`func` nunca se vuelve a llamar, por lo que no debe depender de props o estado cambiantes; los cambios posteriores se ignoran, igual que un argumento inicializador de `useRef`.

---

## Hooks internos compartidos

Estos se exportan para crear componentes personalizados sobre las mismas bases.

| Hook | Firma / resultado |
|------|--------------------|
| `useDataMonitor(options)` | Lee `$visible` / `$disabled` / `$readonly` / `$change` de las props del componente y se suscribe a monitores; devuelve `{visible, disabled, readonly}` |
| `useCheckMonitor(options)` | Ejecuta la regla `$check` cuando cambia un campo monitorizado y la registra para despacho manual; devuelve `{error?: HxCheckResultWithLevel}`. Una regla sin `on` usa `$supplyOn`, y sin ninguno de los dos solo se ejecuta en despacho manual. `elementRef` es la ref del elemento de mensaje entregado al despacho |
| `computeMonitorPaths(on, $model, def)` | Normaliza una ruta o array de rutas a rutas absolutas desde la raíz |
| `useForceUpdate()` | Devuelve un despacho que vuelve a renderizar **solo el componente que lo llama** (nunca otro componente ni el proveedor) |
| `useDualRef(fRef)` | Devuelve una ref para poner en el elemento y mantiene la ref reenviada sincronizada con ella: se establece cuando el elemento se adjunta, se borra cuando se separa |
| `useDelayedFunc(defaultTimeout = 100)` | Devuelve `{delay(key, func, timeout?), clear(key?)}`; las funciones asíncronas se esperan y los errores se registran en el log |
| `usePropsToDomExpose(rest, $model, context, dataAttrs?)` | Ejecuta el ordenador de atributos del componente, recorta las props consumidas y añade el cableado hover del tooltip |

