# Hooks

`@hxbl/components`에서 내보내는 React 훅입니다.

---

## useHxInputCompositionHandlers

입력의 IME 구성 이벤트를 감쌉니다. CJK 구성이 활성화된 동안 텍스트를 버퍼링하여 구성 중간에 모델이 업데이트되지 않도록 합니다.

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

`compositionRef.current.enabled`가 `true`인 동안 텍스트 변경은 모델에 도달하는 대신 `compositionRef.current.text`에 버퍼링됩니다. `onCompositionEnd`는 플래그를 지우고 최종 텍스트를 `onTextValueChange`로 전달합니다.

---

## useHxInputValueChangeAndCommit

입력의 표시 텍스트를 `@hxbl/data` 모델에 연결하며, 디바운스(기본값)와 blur 전용의 두 가지 업데이트 전략이 있습니다. `HxInput`, `HxTextarea`, `HxFormatInput`의 공유 핵심이므로 사용자 지정 입력을 만드는 경우가 아니면 해당 컴포넌트를 사용하세요.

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

- `onTextValueChange(text)` — 모든 변경 시와 IME 구성 종료 시 호출합니다.
- `commitCurrentValue(text)` — blur 및 Enter 시 호출합니다. 모델을 표시 텍스트와 동기화하고 값이 실제로 변경된 경우 변경 이벤트를 발생시킵니다.

`emitChangeOnBlur`는 전략을 선택합니다. `true`이면 모든 키 입력이 모델에 조용히 기록되고 blur / Enter만 발생시킵니다. `false`이면 `emitChangeDelay`밀리초 동안 비활성이면 업데이트가 발생하며, `0`은 즉시 발생합니다.

`valueBeforeEmitRef`는 마지막으로 발생시킨 표시 값과 그에 속하는 `$model` / `$field`를 담는 `MutableRefObject<ValueBeforeEmitRefType<T>>`입니다. 훅은 해당 바인딩이 변경되면 현재 모델 값에서 이를 다시 파생하므로 마운트된 입력의 바인딩을 변경해도 잘못된 변경 이벤트가 발생하지 않습니다.

---

## useSelectOptions

select 유사 컴포넌트의 옵션 목록을 로드하고 ref에 유지합니다.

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

훅은 옵션 로드/변경 이벤트도 구독하며 `captureValueChangeOnOptionsChange`가 true일 때 `$model` / `$field`를 통해 새 값을 다시 기록합니다. 저수준 이벤트 컨텍스트(`askOptions`, `onOptionsLoad`, `onValueChange`, …)에는 `useHxSelectOptions()`를 사용하세요.

---

## useHxPopup

`HxPopupProvider`가 제공하는 팝업 컨텍스트에 접근합니다. 팝업을 제어하려면 팝업 콘텐츠 내부에서 사용하세요.

```ts
import { useHxPopup } from '@hxbl/components';

function PopupContent() {
  const { hide, relayout, on, off, emit } = useHxPopup();
  return <HxButton text="Close" onClick={hide} />;
}
```

`show(triggerEl, options)`는 트리거 요소와 렌더 옵션이 필요하므로 일반적으로 팝업 콘텐츠가 아닌 트리거 컴포넌트가 열기를 구동합니다. `on` / `off` / `emit`은 트리거와 팝업 콘텐츠가 공유하는 사용자 지정 이벤트 채널을 제공합니다.

---

## usePopupVisibleRef

`HxPopup`의 트리거 측 가시성 관리자로, `useHxPopup`과 함께 사용하도록 설계되었습니다. 팝업 트리거가 항상 필요로 하는 세 가지를 묶습니다:

- 외부 `focusin` / `click` 감지 — 상호작용이 트리거와 팝업 모두 바깥에 있으면 팝업을 닫습니다,
- 조상 `scroll` / `resize` 감지 — 팝업이 열려 있는 동안 `relayout`을 호출하고 트리거가 화면 밖으로 스크롤되면 닫습니다,
- 팝업 컨텍스트 자체 — `context`로 반환되므로 트리거가 `useHxPopup`을 별도로 호출할 필요가 없습니다.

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

`visibleRef.current`는 `show(disabled, options?)`, `hide()`, `isVisible()`, `clean()`을 노출합니다.

`isVisible()`은 팝업 포털에 수명 주기 상태(`useHxPopup().isVisible`)를 묻므로 트리거와 팝업이 항상 일치합니다. 팝업이 표시된 순간부터 닫기 애니메이션이 완료될 때까지 `true`를 보고합니다.

`options`는 `HxPopupRenderOptions`입니다. `position` / `alignTo`는 배치를 강제하고 `minWidth` / `maxWidth` / `minHeight` / `maxHeight`는 팝업 크기를 지정합니다. 조상이 스크롤되거나 크기 조정되어 팝업이 재배치될 때 같은 옵션이 재사용됩니다.

`context.show()` / `context.hide()`가 아닌 `visibleRef.current.show()` / `.hide()`를 사용하세요. `show`는 이미 `context.show(elementRef.current, options)`를 호출하고 `hide`는 이미 `context.hide()`를 호출합니다. 둘 다 호출하면 `popup-hide`가 두 번 발생합니다. `clean()`은 리스너만 제거하며 언마운트 정리용입니다.

`disabled` 인수는 팝업이 열리는 것을 막지 않습니다. 설치된 리스너가 반응할지만 결정합니다. 자체 `!disabled` 검사로 호출을 보호하세요.

옵션 콜백은 첫 렌더 시 캡처되고 다시 빌드되지 않으므로 순수하게 유지하거나 안정적인 ref만 참조하세요. `ignoreFocusIn` / `ignoreClick`은 기본 검사를 확장하는 것이 아니라 대체합니다. 제공하면 내장된 "대상이 `elementRef` 내부에 있음" 검사가 더 이상 실행되지 않으므로 `false`를 반환하면 "이 이벤트를 무시하지 않음"을 의미합니다.

---

## useHxTabHeader

감싸는 탭 헤더의 이벤트 기반 컨텍스트에 접근합니다. 리스너 등록만 있습니다. 패키지 진입점(barrel)에서 내보냅니다.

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

감싸는 탭 본문의 이벤트 기반 컨텍스트에 접근합니다: `checkActive(callback)`, `checkActiveable(callback)`, `active({markOrIndex, activeCheck?, activeableCheck?})`. 마지막 것은 탭 내부 컴포넌트가 탭을 직접 활성화할 수 있게 합니다(`activeCheck`는 이미 활성인 대상을 건너뛰고 `activeableCheck`는 가시성/비활성화를 존중하며 둘 다 기본값 `true`). 패키지 진입점(barrel)에서 내보냅니다. 탭 하위 트리 외부에서는 `findClosestHxTabBody(useHxContext())`로 접근하세요.

---

## useHxTabs

탭 컨테이너의 이벤트 기반 컨텍스트에 접근합니다. `tabs` / `activeMark` / `switchToTab` 필드는 없습니다. 패키지 진입점(barrel)에서 내보냅니다. 탭 하위 트리 외부에서는 `findClosestHxTabs(useHxContext())`로 접근하세요.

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

각 메서드에는 `on…` / `off…` 리스너 대응물이 있습니다. 전체 목록은 `HxTabsContext`를 참고하세요.

---

## useHxHierarchy

가장 가까운 `HxHierarchyProvider`의 계층 컨텍스트를 읽습니다. 컴포넌트 컨텍스트(탭, 탭 본문, 탭 헤더, 패널, 오버레이 인스턴스, 테이블, 테이블 본문, 테이블 행, 테이블 셀)는 React 트리를 미러링하는 체인으로 래핑되므로 모든 컴포넌트가 이름으로 조상 컨텍스트에 접근할 수 있습니다. 포털 콘텐츠는 선언 위치의 조상으로 해석됩니다.

```ts
import { useHxContext, useHxHierarchy } from '@hxbl/components';

const hierarchy = useHxHierarchy();                    // or useHxContext().hierarchy
hierarchy?.closest('HxPanelContext');                 // nearest ancestor by registered name
hierarchy?.ancestors();                               // all React-tree ancestors, nearest first
```

`useHxHierarchyBound(ref)`는 요소 수명 동안 가장 가까운 계층 컨텍스트를 DOM 요소에 바인딩합니다. 요소는 등록된 이름과 심볼 키 핸들을 가진 `data-hx-hierarchy-context`를 가집니다. 일반 DOM 코드에서는 React 없이도 같은 정보에 접근할 수 있습니다:

```ts
import { closestComponentContextOf, componentContexts, componentContextsAndNames } from '@hxbl/components';

// cast to the structural context type you expect
const panel = closestComponentContextOf(el, 'HxPanelContext') as PanelContextLike | undefined;
componentContexts(el);          // every DOM-bound ancestor context, innermost first
componentContextsAndNames(el);  // the same list as { name, context } pairs
```

DOM 순회는 DOM에 바인딩된 조상만 수집합니다. 그 너머의 React 트리 조상은 각 항목의 `closest()` / `ancestors()`를 통해 접근할 수 있습니다.

---

## useHxUpload

업로드 이벤트 컨텍스트에 접근합니다. 파일 목록을 직접 노출하지 않습니다. **패키지 진입점(barrel)에서 내보내지 않으며** 업로드 구현 내부용입니다.

```ts
import { useHxUpload } from './upload-provider';

const upload = useHxUpload();
upload.fileUploaded(oldDetails, newDetails);
upload.fileDeleted(file);
upload.clearError();
upload.raiseError(errorNode);
```

각 메서드에는 `on…` / `off…` 리스너 대응물이 있습니다(`onFileUploaded`, `onFileDeleted`, `onClearError`, `onRaiseError`).

---

## useAcceptCheck

갤러리 모드 업로드가 이미지 `accept` 유형을 선언하는지 확인하고, 선언하지 않으면 콘솔 경고/테이블을 로그합니다. 아무것도 반환하지 않습니다. **패키지 진입점(barrel)에서 내보내지 않습니다.**

```ts
import { useAcceptCheck } from './use-accept-check';

useAcceptCheck('gallery', ['image/jpeg', 'image/png']);
```

시그니처는 `useAcceptCheck(variant: HxUploadVariant, accept?: string | string[])`입니다. accept 문자열을 정규화하려면 `computeAccept(accept)`를 사용하세요. 술어가 아닌 쉼표로 연결된 문자열 또는 `undefined`를 반환합니다.

---

## useFuncResultRef

`current` 값이 `func`의 결과인 ref를 생성하며, 마운트 시 한 번 평가됩니다.

```ts
import { useFuncResultRef } from '@hxbl/components';

const optionsRef = useFuncResultRef(() => createExpensiveOptions());
const options = optionsRef.current;
```

매 렌더마다 인수가 다시 평가되고 결과가 버려지는 `useRef(func())`와 달리 여기서 `func`는 정확히 한 번 실행됩니다(지연 `useState` 초기화 함수처럼). 반환된 객체는 렌더 간에 안정적인 identity를 유지하므로 effect 의존성 배열에 넣어도 안전합니다.

`func`는 다시 호출되지 않으므로 변경되는 props나 state에 의존해서는 안 됩니다. 이후 변경 사항은 `useRef` 초기화 인수와 마찬가지로 무시됩니다.

---

## 공유 내부 훅

같은 기반 위에 사용자 지정 컴포넌트를 만들 수 있도록 내보냅니다.

| 훅 | 시그니처 / 결과 |
|------|--------------------|
| `useDataMonitor(options)` | 컴포넌트 props에서 `$visible` / `$disabled` / `$readonly` / `$change`를 읽고 모니터를 구독; `{visible, disabled, readonly}` 반환 |
| `useCheckMonitor(options)` | 모니터링되는 필드가 변경될 때 `$check` 규칙을 실행하고 수동 디스패치를 위해 등록; `{error?: HxCheckResultWithLevel}` 반환. `on`이 없는 규칙은 `$supplyOn`을 사용하며, 둘 다 없으면 수동 디스패치 시에만 실행됩니다. `elementRef`는 디스패치에 전달되는 메시지 요소의 ref입니다 |
| `computeMonitorPaths(on, $model, def)` | 경로 또는 경로 배열을 절대 루트 경로로 정규화 |
| `useForceUpdate()` | **호출한 컴포넌트만** 다시 렌더링하는 디스패치를 반환(다른 컴포넌트나 프로바이더는 절대 다시 렌더링하지 않음) |
| `useDualRef(fRef)` | 요소에 넣을 ref를 반환하고 전달된 ref를 그것과 동기화: 요소가 연결될 때 설정되고 분리될 때 지워짐 |
| `useDelayedFunc(defaultTimeout = 100)` | `{delay(key, func, timeout?), clear(key?)}` 반환; async 함수는 await되고 오류는 로그됨 |
| `usePropsToDomExpose(rest, $model, context, dataAttrs?)` | 컴포넌트의 속성 컴퓨터를 실행하고, 소비된 props를 제거하고, 툴팁 호버 연결을 추가 |
