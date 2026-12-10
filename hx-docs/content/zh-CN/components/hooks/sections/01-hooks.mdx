# Hooks（钩子）

由 `@hxbl/components` 导出的 React hooks。

---

## useHxInputCompositionHandlers

为输入框封装 IME 组合事件，在 CJK 组合输入激活期间缓冲文本，避免在组合过程中更新模型。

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

当 `compositionRef.current.enabled` 为 `true` 时，文本变更会缓冲在 `compositionRef.current.text` 中，而不会传给模型。`onCompositionEnd` 会清除该标记，并将最终文本转发给 `onTextValueChange`。

---

## useHxInputValueChangeAndCommit

将输入框的显示文本连接到 `@hxbl/data` 模型，支持两种更新策略：防抖（默认）和仅在失焦时更新。它是 `HxInput`、`HxTextarea` 和 `HxFormatInput` 的共享核心；除非你在构建自定义输入框，否则请使用这些组件。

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

- `onTextValueChange(text)` — 在每次变更时以及 IME 组合结束时调用。
- `commitCurrentValue(text)` — 在失焦和按下 Enter 时调用：将模型与显示文本同步，并在值确实发生变化时发出 change 事件。

`emitChangeOnBlur` 决定采用哪种策略。为 `true` 时，每次按键都会静默写入模型，只有失焦 / Enter 才发出事件；为 `false` 时，在 `emitChangeDelay` 毫秒无操作后发出更新，`0` 表示立即发出。

`valueBeforeEmitRef` 是一个 `MutableRefObject<ValueBeforeEmitRefType<T>>`，保存最后发出的显示值及其所属的 `$model` / `$field`。当绑定发生变化时，hook 会根据当前模型值重新推导该引用，因此重新绑定已挂载的输入框不会发出虚假的 change 事件。

---

## useSelectOptions

加载 select 类组件的选项列表，并将其保存在 ref 中。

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

该 hook 还会订阅选项加载 / 变更事件，并在 `captureValueChangeOnOptionsChange` 为 true 时，通过 `$model` / `$field` 写回新值。使用 `useHxSelectOptions()` 获取底层事件上下文（`askOptions`、`onOptionsLoad`、`onValueChange` 等）。

---

## useHxPopup

访问由 `HxPopupProvider` 提供的弹出层上下文。在弹出层内容中使用它来控制弹出层。

```ts
import { useHxPopup } from '@hxbl/components';

function PopupContent() {
  const { hide, relayout, on, off, emit } = useHxPopup();
  return <HxButton text="Close" onClick={hide} />;
}
```

`show(triggerEl, options)` 需要触发元素和渲染选项，因此打开操作通常由触发组件驱动，而不是由弹出层内容驱动。`on` / `off` / `emit` 提供触发器和弹出层内容之间共享的自定义事件通道。

---

## usePopupVisibleRef

`HxPopup` 的触发器侧可见性管理器，设计为与 `useHxPopup` 配合使用。它捆绑了弹出层触发器始终需要的三样东西：

- 外部 `focusin` / `click` 检测 — 当交互落在触发器和弹出层之外时关闭弹出层，
- 祖先 `scroll` / `resize` 检测 — 在弹出层打开时调用 `relayout`，并在触发器滚出视野时关闭弹出层，
- 弹出层上下文本身 — 以 `context` 返回，因此触发器无需单独调用 `useHxPopup`。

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

`visibleRef.current` 暴露 `show(disabled, options?)`、`hide()`、`isVisible()` 和 `clean()`。

`isVisible()` 向弹出层 portal 查询其生命周期状态（`useHxPopup().isVisible`），因此触发器和弹出层始终一致。从弹出层显示的那一刻起直到关闭动画完成，它都返回 `true`。

`options` 是一个 `HxPopupRenderOptions` — `position` / `alignTo` 强制指定位置，`minWidth` / `maxWidth` / `minHeight` / `maxHeight` 设置弹出层尺寸。当祖先滚动或调整大小、弹出层重新布局时，会复用相同的选项。

使用 `visibleRef.current.show()` / `.hide()`，而不是 `context.show()` / `context.hide()`：`show` 已经调用 `context.show(elementRef.current, options)`，`hide` 已经调用 `context.hide()`。同时调用两者会发出两次 `popup-hide`。`clean()` 仅卸载监听器，用于卸载清理。

`disabled` 参数不会阻止弹出层打开 — 它只决定已安装的监听器是否响应。请用你自己的 `!disabled` 检查来保护该调用。

选项回调在首次渲染时捕获，之后永远不会重建，因此请保持它们为纯函数，或只引用稳定的 ref。`ignoreFocusIn` / `ignoreClick` 会替换默认检查，而不是扩展它：一旦提供，内置的“目标位于 `elementRef` 内”测试就不再运行，因此返回 `false` 表示“不要忽略此事件”。

---

## useHxTabHeader

访问外层标签页表头的事件驱动上下文。它只提供监听器注册。从包的 barrel 导出。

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

访问外层标签页主体的事件驱动上下文：`checkActive(callback)`、`checkActiveable(callback)` 和 `active({markOrIndex, activeCheck?, activeableCheck?})` — 最后一个允许标签页内的组件自行激活标签页（`activeCheck` 跳过已激活的目标，`activeableCheck` 遵循可见性 / 禁用状态，二者默认均为 `true`）。从包的 barrel 导出。在标签页子树之外，可通过 `findClosestHxTabBody(useHxContext())` 获取它。

---

## useHxTabs

访问标签页容器的事件驱动上下文。它没有 `tabs` / `activeMark` / `switchToTab` 字段。从包的 barrel 导出。在标签页子树之外，可通过 `findClosestHxTabs(useHxContext())` 获取它。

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

每个方法都有对应的 `on…` / `off…` 监听器。完整列表参见 `HxTabsContext`。

---

## useHxHierarchy

读取最近的 `HxHierarchyProvider` 的层级上下文。组件上下文（标签页、标签页主体、标签页表头、面板、浮层实例、表格、表格主体、表格行、表格单元格）会包装成一条镜像 React 树的链，因此任何组件都可以按名称访问祖先上下文。Portal 内容会解析到其声明位置的祖先。

```ts
import { useHxContext, useHxHierarchy } from '@hxbl/components';

const hierarchy = useHxHierarchy();                    // or useHxContext().hierarchy
hierarchy?.closest('HxPanelContext');                 // nearest ancestor by registered name
hierarchy?.ancestors();                               // all React-tree ancestors, nearest first
```

`useHxHierarchyBound(ref)` 在元素的整个生命周期内，将最近的层级上下文绑定到该 DOM 元素；该元素会携带注册名称的 `data-hx-hierarchy-context` 以及一个以 symbol 为键的句柄。在普通 DOM 代码中，无需 React 也能获取相同信息：

```ts
import { closestComponentContextOf, componentContexts, componentContextsAndNames } from '@hxbl/components';

// cast to the structural context type you expect
const panel = closestComponentContextOf(el, 'HxPanelContext') as PanelContextLike | undefined;
componentContexts(el);          // every DOM-bound ancestor context, innermost first
componentContextsAndNames(el);  // the same list as { name, context } pairs
```

DOM 遍历只收集与 DOM 绑定的祖先；在此之外的 React 树祖先可以通过每个条目的 `closest()` / `ancestors()` 获取。

---

## useHxUpload

访问上传事件上下文。它不直接暴露文件列表。**不从包的 barrel 导出** — 仅供上传内部实现使用。

```ts
import { useHxUpload } from './upload-provider';

const upload = useHxUpload();
upload.fileUploaded(oldDetails, newDetails);
upload.fileDeleted(file);
upload.clearError();
upload.raiseError(errorNode);
```

每个方法都有对应的 `on…` / `off…` 监听器（`onFileUploaded`、`onFileDeleted`、`onClearError`、`onRaiseError`）。

---

## useAcceptCheck

检查画廊模式的上传是否声明了图片 `accept` 类型，并在未声明时输出控制台警告 / 表格。它不返回任何内容。**不从包的 barrel 导出。**

```ts
import { useAcceptCheck } from './use-accept-check';

useAcceptCheck('gallery', ['image/jpeg', 'image/png']);
```

签名为 `useAcceptCheck(variant: HxUploadVariant, accept?: string | string[])`。要规范化 accept 字符串，请使用 `computeAccept(accept)` — 它返回逗号连接的字符串或 `undefined`，而不是一个谓词函数。

---

## useFuncResultRef

创建一个 ref，其 `current` 值是在挂载时求值一次的 `func` 结果。

```ts
import { useFuncResultRef } from '@hxbl/components';

const optionsRef = useFuncResultRef(() => createExpensiveOptions());
const options = optionsRef.current;
```

与 `useRef(func())` 不同 — 后者的参数会在每次渲染时重新求值并丢弃结果 — 这里的 `func` 只运行一次（作为惰性的 `useState` 初始化器）。返回的对象在多次渲染之间保持稳定的标识，因此可以安全地放入 effect 依赖数组。

`func` 永远不会再次调用，因此它不能依赖会变化的 props 或 state；后续变更会被忽略，与 `useRef` 初始化器参数相同。

---

## 共享内部 Hooks

这些 hook 导出用于在同一套基础上构建自定义组件。

| Hook | 签名 / 结果 |
|------|--------------------|
| `useDataMonitor(options)` | 从组件 props 读取 `$visible` / `$disabled` / `$readonly` / `$change` 并订阅监视器；返回 `{visible, disabled, readonly}` |
| `useCheckMonitor(options)` | 当被监视的字段发生变化时运行 `$check` 规则，并将其注册为可手动派发；返回 `{error?: HxCheckResultWithLevel}`。没有 `on` 的规则使用 `$supplyOn`；两者都没有时，仅在手动派发时运行。`elementRef` 是传给派发的消息元素的 ref |
| `computeMonitorPaths(on, $model, def)` | 将路径或路径数组规范化为绝对根路径 |
| `useForceUpdate()` | 返回一个仅重新渲染**调用组件**的派发函数（绝不会渲染其他组件或 Provider） |
| `useDualRef(fRef)` | 返回一个用于放在元素上的 ref，并让转发 ref 与它保持同步：元素挂载时设置，卸载时清除 |
| `useDelayedFunc(defaultTimeout = 100)` | 返回 `{delay(key, func, timeout?), clear(key?)}`；异步函数会被 await，错误会被记录 |
| `usePropsToDomExpose(rest, $model, context, dataAttrs?)` | 运行组件的属性计算器，裁剪已消费的 props，并添加提示的悬停关联逻辑 |
