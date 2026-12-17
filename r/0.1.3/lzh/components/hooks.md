# 钩子

`@hxbl/components` 所出之 React 钩子。

---

## useHxInputCompositionHandlers

为输入框裹 IME 组合之事，CJK 组合之际暂蓄其文，使模型不于组合之中见更。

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

`compositionRef.current.enabled` 为 `true` 时，文之变蓄于 `compositionRef.current.text`，而不达于模型。`onCompositionEnd` 清其标，并以终文转致 `onTextValueChange`。

---

## useHxInputValueChangeAndCommit

系输入框所示之文于 `@hxbl/data` 模型，其更之法有二：一曰防抖（默认），一曰唯失焦。此乃 `HxInput`、`HxTextarea`、`HxFormatInput` 共用之核；非造自定义输入者，宜用彼组件。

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

- `onTextValueChange(text)` —— 每变及 IME 组合终时呼之。
- `commitCurrentValue(text)` —— 失焦与回车时呼之：齐模型于所示之文，值实变时乃发变更之事。

`emitChangeOnBlur` 定其法。为 `true` 时，每击键皆默书于模型，唯失焦／回车乃发；为 `false` 时，静候 `emitChangeDelay` 毫秒无动而后发，`0` 则立发。

`valueBeforeEmitRef` 为 `MutableRefObject<ValueBeforeEmitRefType<T>>`，藏末次所发之示值与所属之 `$model` / `$field`。所系既易，钩子即自当前模型之值重推之，故已挂之输入再系，不致妄发变更之事。

---

## useSelectOptions

为类选择之组件载其选项之列，而藏于 ref。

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

钩子亦订阅选项载入／变更之事，`captureValueChangeOnOptionsChange` 为真时，以其新值经 `$model` / `$field` 回书。欲得底层之事上下文（`askOptions`、`onOptionsLoad`、`onValueChange` 等），用 `useHxSelectOptions()`。

---

## useHxPopup

取 `HxPopupProvider` 所供之弹层上下文。于弹层内容之内用之，以御弹层。

```ts
import { useHxPopup } from '@hxbl/components';

function PopupContent() {
  const { hide, relayout, on, off, emit } = useHxPopup();
  return <HxButton text="Close" onClick={hide} />;
}
```

`show(triggerEl, options)` 须触发之元素与渲染之选项，故开启常由触发组件主之，非弹层内容之所为。`on` / `off` / `emit` 则供触发与弹层内容共用之自定义事件之道。

---

## usePopupVisibleRef

`HxPopup` 触发侧之显隐之管，宜与 `useHxPopup` 并用。凡弹层触发所恒需者三，皆束于此：

- 外于 `focusin` / `click` 之察 —— 交互落于触发与弹层之外时，闭其弹层，
- 先世 `scroll` / `resize` 之察 —— 弹层开启时呼 `relayout`，触发滚出视野则闭之，
- 弹层上下文之本 —— 以 `context` 返之，故触者不必别呼 `useHxPopup`。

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

`visibleRef.current` 出 `show(disabled, options?)`、`hide()`、`isVisible()` 与 `clean()`。

`isVisible()` 询弹层传送门之生命周期态（`useHxPopup().isVisible`），故触发与弹层常相合。自弹层示现至闭合动画毕，皆报 `true`。

`options` 为 `HxPopupRenderOptions` —— `position` / `alignTo` 定其位，`minWidth` / `maxWidth` / `minHeight` / `maxHeight` 定其大小。先世滚动或缩张、弹层重排之时，仍用此选项。

宜用 `visibleRef.current.show()` / `.hide()`，而勿用 `context.show()` / `context.hide()`：`show` 已呼 `context.show(elementRef.current, options)`，`hide` 已呼 `context.hide()`。二者并呼，则 `popup-hide` 两发。`clean()` 唯卸监听，宜于卸载之清。

`disabled` 之参不阻弹层之开 —— 唯定所装之监听应否而动。当自以 `!disabled` 为察而后呼之。

选项之回调于初次渲染即捕，后不复重构，故宜使之纯粹，或唯引稳定之 ref。`ignoreFocusIn` / `ignoreClick` 乃代默认之察，非增之也：既供，则内建「目标在 `elementRef` 内」之试不复行，故返 `false` 者，谓「勿略此事」也。

---

## useHxTabHeader

取所属标签首栏之事件上下文。唯可注册监听。自包之总出导出。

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

取所属标签主体之事件上下文：`checkActive(callback)`、`checkActiveable(callback)` 与 `active({markOrIndex, activeCheck?, activeableCheck?})` —— 其末者使标签内之组件自激活一标签（`activeCheck` 略已活之目标，`activeableCheck` 顾其显隐／禁用，二者皆默为 `true`）。自包之总出导出。出于标签子树之外者，以 `findClosestHxTabBody(useHxContext())` 及之。

---

## useHxTabs

取标签容器之事件上下文。其中无 `tabs` / `activeMark` / `switchToTab` 之字段。自包之总出导出。出于标签子树之外者，以 `findClosestHxTabs(useHxContext())` 及之。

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

诸法皆有 `on…` / `off…` 之监听相对。全列见 `HxTabsContext`。

---

## useHxHierarchy

读最近 `HxHierarchyProvider` 之层系上下文。组件上下文（标签、标签主体、标签首栏、面板、浮层实例、表、表主体、表行、表单元格）皆裹为一条之链，以映 React 之树，故凡组件皆可循名及先世之上下文。传送门之内容，则归于其声明处之先世。

```ts
import { useHxContext, useHxHierarchy } from '@hxbl/components';

const hierarchy = useHxHierarchy();                    // or useHxContext().hierarchy
hierarchy?.closest('HxPanelContext');                 // nearest ancestor by registered name
hierarchy?.ancestors();                               // all React-tree ancestors, nearest first
```

`useHxHierarchyBound(ref)` 以最近之层系上下文系于一 DOM 元素，终其元素之生；元素载 `data-hx-hierarchy-context`，含注册之名与以符号为键之句柄。自纯 DOM 之码，不假 React 亦可得此信息：

```ts
import { closestComponentContextOf, componentContexts, componentContextsAndNames } from '@hxbl/components';

// cast to the structural context type you expect
const panel = closestComponentContextOf(el, 'HxPanelContext') as PanelContextLike | undefined;
componentContexts(el);          // every DOM-bound ancestor context, innermost first
componentContextsAndNames(el);  // the same list as { name, context } pairs
```

DOM 之遍历唯集系于 DOM 之先世；其外 React 树之先世，可由各条经 `closest()` / `ancestors()` 及之。

---

## useHxUpload

取上传之事件上下文。不直出文件之列。**不自包之总出导出** —— 属上传实现之内。

```ts
import { useHxUpload } from './upload-provider';

const upload = useHxUpload();
upload.fileUploaded(oldDetails, newDetails);
upload.fileDeleted(file);
upload.clearError();
upload.raiseError(errorNode);
```

诸法皆有 `on…` / `off…` 之监听相对（`onFileUploaded`、`onFileDeleted`、`onClearError`、`onRaiseError`）。

---

## useAcceptCheck

察画廊模式之上传是否声明图片 `accept` 类型，其未也，则记警告／表于控制台。无所返。**不自包之总出导出。**

```ts
import { useAcceptCheck } from './use-accept-check';

useAcceptCheck('gallery', ['image/jpeg', 'image/png']);
```

其签名为 `useAcceptCheck(variant: HxUploadVariant, accept?: string | string[])`。欲归一 accept 之字符串，用 `computeAccept(accept)` —— 其所返为以逗号相连之字符串或 `undefined`，非谓词也。

---

## useFuncResultRef

造一 ref，其 `current` 之值为 `func` 之果，于挂载时一评而已。

```ts
import { useFuncResultRef } from '@hxbl/components';

const optionsRef = useFuncResultRef(() => createExpensiveOptions());
const options = optionsRef.current;
```

异乎 `useRef(func())` —— 彼则每渲染皆重评其参而弃其果 —— 此之 `func` 唯行一次（若惰性之 `useState` 初值）。所返之物历渲染而恒其身份，故可安置于 effect 之依赖列。

`func` 后不复呼，故不可倚变易之 props 或状态；后之变皆略之，与 `useRef` 之初参同。

---

## 共用之内钩

此诸钩子之出，为使人循同一根基而造自定义之组件。

| 钩子 | 签名／所返 |
|------|--------------------|
| `useDataMonitor(options)` | 自组件 props 读 `$visible` / `$disabled` / `$readonly` / `$change` 而订阅其监；返 `{visible, disabled, readonly}` |
| `useCheckMonitor(options)` | 所监之字段变时行 `$check` 规则，且注册之以待手发；返 `{error?: HxCheckResultWithLevel}`。无 `on` 之规则用 `$supplyOn`；二者皆无，则唯手发时行之。`elementRef` 乃交付派发之消息元素之 ref |
| `computeMonitorPaths(on, $model, def)` | 将路径或路径之列归一为自根之绝对路径 |
| `useForceUpdate()` | 返一派发，**唯重渲其调用之组件**（绝不他组件或供者） |
| `useDualRef(fRef)` | 返一 ref 以置诸元素，并使转致之 ref 与之相齐：元素附则设，离则清 |
| `useDelayedFunc(defaultTimeout = 100)` | 返 `{delay(key, func, timeout?), clear(key?)}`；异步之函数必待其竟，有误则记之 |
| `usePropsToDomExpose(rest, $model, context, dataAttrs?)` | 行组件之属性计算器，裁其所耗之 props，益以提示悬停之联 |
