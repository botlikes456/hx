# Hooks

Hooks React exportados por `@hxbl/components`.

---

## useHxInputCompositionHandlers

Envolve eventos de composição IME para uma entrada, armazenando em buffer o texto enquanto uma composição CJK está ativa para que o modelo não seja atualizado no meio da composição.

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

Enquanto `compositionRef.current.enabled` for `true`, as alterações de texto são armazenadas em buffer em `compositionRef.current.text` em vez de chegarem ao modelo. `onCompositionEnd` limpa a flag e encaminha o texto final para `onTextValueChange`.

---

## useHxInputValueChangeAndCommit

Conecta o texto exibido de uma entrada a um modelo `@hxbl/data`, com duas estratégias de atualização: com debounce (padrão) e somente ao perder o foco. É o núcleo compartilhado de `HxInput`, `HxTextarea` e `HxFormatInput`; use esses componentes a menos que esteja construindo uma entrada personalizada.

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

- `onTextValueChange(text)` — chame em cada alteração e no fim da composição IME.
- `commitCurrentValue(text)` — chame ao perder o foco e ao pressionar Enter: sincroniza o modelo com o texto exibido e emite o evento de alteração quando o valor realmente mudou.

`emitChangeOnBlur` seleciona a estratégia. Quando `true`, cada tecla escreve o modelo silenciosamente e apenas blur / Enter emitirão; quando `false`, as atualizações são emitidas após `emitChangeDelay` milissegundos de inatividade, e `0` emite imediatamente.

`valueBeforeEmitRef` é um `MutableRefObject<ValueBeforeEmitRefType<T>>` que contém o último valor exibido emitido junto com o `$model` / `$field` a que pertence. O hook o rederiva do valor atual do modelo quando essa vinculação muda, então revincular uma entrada montada não emite um evento de alteração espúrio.

---

## useSelectOptions

Carrega a lista de opções para um componente semelhante a select e a mantém em uma ref.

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

O hook também se inscreve em eventos de carregamento/alteração de opções e grava o novo valor de volta por `$model` / `$field` quando `captureValueChangeOnOptionsChange` é true. Use `useHxSelectOptions()` para o contexto de eventos de baixo nível (`askOptions`, `onOptionsLoad`, `onValueChange`, …).

---

## useHxPopup

Acessa o contexto de popup fornecido por `HxPopupProvider`. Use-o dentro do conteúdo do popup para controlar o popup.

```ts
import { useHxPopup } from '@hxbl/components';

function PopupContent() {
  const { hide, relayout, on, off, emit } = useHxPopup();
  return <HxButton text="Close" onClick={hide} />;
}
```

`show(triggerEl, options)` requer o elemento gatilho e as opções de renderização, então a abertura normalmente é acionada pelo componente gatilho em vez do conteúdo do popup. `on` / `off` / `emit` fornecem um canal de eventos personalizado compartilhado entre o gatilho e o conteúdo do popup.

---

## usePopupVisibleRef

Gerenciador de visibilidade do lado do gatilho para `HxPopup`, projetado para ser usado junto com `useHxPopup`. Ele agrupa as três coisas que um gatilho de popup sempre precisa:

- detecção externa de `focusin` / `click` — fecha o popup quando a interação cai fora tanto do gatilho quanto do popup,
- detecção de `scroll` / `resize` de ancestrais — chama `relayout` enquanto o popup está aberto e o fecha quando o gatilho rola para fora da vista,
- o próprio contexto de popup — retornado como `context`, então o gatilho não precisa chamar `useHxPopup` separadamente.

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

`visibleRef.current` expõe `show(disabled, options?)`, `hide()`, `isVisible()` e `clean()`.

`isVisible()` pergunta ao portal do popup seu estado de ciclo de vida (`useHxPopup().isVisible`), então o gatilho e o popup sempre concordam. Ele reporta `true` do momento em que o popup é exibido até a animação de fechamento completar.

`options` é um `HxPopupRenderOptions` — `position` / `alignTo` forçam a colocação, `minWidth` / `maxWidth` / `minHeight` / `maxHeight` dimensionam o popup. As mesmas opções são reutilizadas quando um ancestral rola ou redimensiona e o popup relayouta.

Use `visibleRef.current.show()` / `.hide()` em vez de `context.show()` / `context.hide()`: `show` já chama `context.show(elementRef.current, options)`, e `hide` já chama `context.hide()`. Chamar ambos emite `popup-hide` duas vezes. `clean()` apenas desinstala os ouvintes e se destina à limpeza no unmount.

O argumento `disabled` não impede o popup de abrir — ele só decide se os ouvintes instalados reagem. Proteja a chamada com sua própria verificação `!disabled`.

Os callbacks de opção são capturados na primeira renderização e nunca são reconstruídos, então mantenha-os puros ou referencie apenas refs estáveis. `ignoreFocusIn` / `ignoreClick` substituem a verificação padrão em vez de estendê-la: uma vez fornecidos, o teste integrado "o alvo está dentro de `elementRef`" não roda mais, então retornar `false` significa "não ignore este evento".

---

## useHxTabHeader

Acessa o contexto orientado a eventos do cabeçalho de aba circundante. Tem apenas registro de ouvintes. Exportado pelo barrel do pacote.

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

Acessa o contexto orientado a eventos do corpo de aba circundante: `checkActive(callback)`, `checkActiveable(callback)` e `active({markOrIndex, activeCheck?, activeableCheck?})` — o último permite que um componente dentro de uma aba ative uma aba por conta própria (`activeCheck` pula um alvo já ativo, `activeableCheck` respeita visibilidade/disabled, ambos com padrão `true`). Exportado pelo barrel do pacote. Fora da subárvore de abas, alcance-o com `findClosestHxTabBody(useHxContext())`.

---

## useHxTabs

Acessa o contexto orientado a eventos do contêiner de abas. Ele não tem os campos `tabs` / `activeMark` / `switchToTab`. Exportado pelo barrel do pacote. Fora da subárvore de abas, alcance-o com `findClosestHxTabs(useHxContext())`.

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

Cada método tem contrapartes de ouvinte `on…` / `off…`. Veja `HxTabsContext` para a lista completa.

---

## useHxHierarchy

Lê o contexto de hierarquia do `HxHierarchyProvider` mais próximo. Contextos de componente (abas, corpo de aba, cabeçalho de aba, painel, instância de overlay, tabela, corpo da tabela, linha da tabela, célula da tabela) são envolvidos em uma cadeia que espelha a árvore React, então qualquer componente pode alcançar um contexto ancestral pelo nome. O conteúdo do portal resolve para seus ancestrais no local de declaração.

```ts
import { useHxContext, useHxHierarchy } from '@hxbl/components';

const hierarchy = useHxHierarchy();                    // or useHxContext().hierarchy
hierarchy?.closest('HxPanelContext');                 // nearest ancestor by registered name
hierarchy?.ancestors();                               // all React-tree ancestors, nearest first
```

`useHxHierarchyBound(ref)` vincula o contexto de hierarquia mais próximo a um elemento DOM durante o tempo de vida do elemento; o elemento carrega `data-hx-hierarchy-context` com o nome registrado e um handle indexado por símbolo. A partir de código DOM simples, a mesma informação é alcançável sem React:

```ts
import { closestComponentContextOf, componentContexts, componentContextsAndNames } from '@hxbl/components';

// cast to the structural context type you expect
const panel = closestComponentContextOf(el, 'HxPanelContext') as PanelContextLike | undefined;
componentContexts(el);          // every DOM-bound ancestor context, innermost first
componentContextsAndNames(el);  // the same list as { name, context } pairs
```

A caminhada pelo DOM coleta apenas ancestrais vinculados ao DOM; ancestrais da árvore React além deles são alcançáveis a partir de cada entrada por meio de `closest()` / `ancestors()`.

---

## useHxUpload

Acessa o contexto de eventos de upload. Ele não expõe a lista de arquivos diretamente. **Não exportado pelo barrel do pacote** — interno à implementação de upload.

```ts
import { useHxUpload } from './upload-provider';

const upload = useHxUpload();
upload.fileUploaded(oldDetails, newDetails);
upload.fileDeleted(file);
upload.clearError();
upload.raiseError(errorNode);
```

Cada método tem contrapartes de ouvinte `on…` / `off…` (`onFileUploaded`, `onFileDeleted`, `onClearError`, `onRaiseError`).

---

## useAcceptCheck

Verifica se uploads no modo galeria declaram tipos de `accept` de imagem e registra um aviso/tabela no console quando não o fazem. Não retorna nada. **Não exportado pelo barrel do pacote.**

```ts
import { useAcceptCheck } from './use-accept-check';

useAcceptCheck('gallery', ['image/jpeg', 'image/png']);
```

A assinatura é `useAcceptCheck(variant: HxUploadVariant, accept?: string | string[])`. Para normalizar uma string accept, use `computeAccept(accept)` — ele retorna uma string unida por vírgulas ou `undefined`, não um predicado.

---

## useFuncResultRef

Cria uma ref cujo valor `current` é o resultado de `func`, avaliado uma vez na montagem.

```ts
import { useFuncResultRef } from '@hxbl/components';

const optionsRef = useFuncResultRef(() => createExpensiveOptions());
const options = optionsRef.current;
```

Diferentemente de `useRef(func())` — onde o argumento é reavaliado a cada renderização e o resultado descartado — `func` aqui roda exatamente uma vez (como inicializador preguiçoso de `useState`). O objeto retornado mantém uma identidade estável entre renderizações, então é seguro colocá-lo em arrays de dependência de efeitos.

`func` nunca é chamado novamente, então não deve depender de props ou estado em mudança; mudanças posteriores são ignoradas, o mesmo que um argumento inicializador de `useRef`.

---

## Hooks internos compartilhados

Estes são exportados para construir componentes personalizados sobre os mesmos fundamentos.

| Hook | Assinatura / resultado |
|------|--------------------|
| `useDataMonitor(options)` | Lê `$visible` / `$disabled` / `$readonly` / `$change` das props do componente e assina monitores; retorna `{visible, disabled, readonly}` |
| `useCheckMonitor(options)` | Executa a regra `$check` quando um campo monitorado muda e a registra para despacho manual; retorna `{error?: HxCheckResultWithLevel}`. Uma regra sem `on` usa `$supplyOn`; sem nenhum dos dois, só executa no despacho manual. `elementRef` é a ref do elemento de mensagem entregue ao despacho |
| `computeMonitorPaths(on, $model, def)` | Normaliza um caminho ou array de caminhos para caminhos absolutos a partir da raiz |
| `useForceUpdate()` | Retorna um despacho que re-renderiza **apenas o componente chamador** (nunca outro componente ou o provedor) |
| `useDualRef(fRef)` | Retorna uma ref para colocar no elemento e mantém a ref encaminhada sincronizada com ela: definida quando o elemento é anexado, limpa quando é desanexado |
| `useDelayedFunc(defaultTimeout = 100)` | Retorna `{delay(key, func, timeout?), clear(key?)}`; funções assíncronas são aguardadas e erros são registrados em log |
| `usePropsToDomExpose(rest, $model, context, dataAttrs?)` | Executa o computador de atributos do componente, remove props consumidas e adiciona a conexão de hover do tooltip |
