# Hooks

Các React hook được xuất khẩu bởi `@hxbl/components`.

---

## useHxInputCompositionHandlers

Bọc các sự kiện composition IME cho một ô nhập, đệm văn bản trong khi phiên composition CJK đang hoạt động để model không bị cập nhật giữa chừng.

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

Trong khi `compositionRef.current.enabled` là `true`, các thay đổi văn bản được đệm trong `compositionRef.current.text` thay vì đến model. `onCompositionEnd` xóa cờ và chuyển văn bản cuối cùng tới `onTextValueChange`.

---

## useHxInputValueChangeAndCommit

Nối văn bản hiển thị của một ô nhập với model `@hxbl/data`, với hai chiến lược cập nhật: debounce (mặc định) và chỉ khi blur. Đây là phần lõi dùng chung của `HxInput`, `HxTextarea` và `HxFormatInput`; hãy dùng các thành phần đó trừ khi bạn đang xây dựng một ô nhập tùy chỉnh.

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

- `onTextValueChange(text)` — gọi ở mọi thay đổi và khi kết thúc composition IME.
- `commitCurrentValue(text)` — gọi khi blur và khi Enter: đồng bộ model với văn bản hiển thị và phát sự kiện change khi giá trị thực sự thay đổi.

`emitChangeOnBlur` chọn chiến lược. Khi là `true`, mỗi lần gõ phím ghi model âm thầm và chỉ blur / Enter mới phát sự kiện; khi là `false`, cập nhật được phát sau `emitChangeDelay` mili giây không hoạt động, và `0` phát ngay lập tức.

`valueBeforeEmitRef` là một `MutableRefObject<ValueBeforeEmitRefType<T>>` giữ giá trị hiển thị đã phát gần nhất cùng với `$model` / `$field` mà nó thuộc về. Hook suy dẫn lại nó từ giá trị model hiện tại khi liên kết đó thay đổi, nên việc liên kết lại một ô nhập đã mount không phát ra sự kiện change thừa.

---

## useSelectOptions

Tải danh sách tùy chọn cho thành phần kiểu select và giữ nó trong một ref.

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

Hook cũng đăng ký theo dõi các sự kiện tải/thay đổi tùy chọn và ghi giá trị mới trở lại qua `$model` / `$field` khi `captureValueChangeOnOptionsChange` là true. Dùng `useHxSelectOptions()` cho context sự kiện cấp thấp (`askOptions`, `onOptionsLoad`, `onValueChange`, …).

---

## useHxPopup

Truy cập context popup do `HxPopupProvider` cung cấp. Dùng nó bên trong nội dung popup để điều khiển popup.

```ts
import { useHxPopup } from '@hxbl/components';

function PopupContent() {
  const { hide, relayout, on, off, emit } = useHxPopup();
  return <HxButton text="Close" onClick={hide} />;
}
```

`show(triggerEl, options)` yêu cầu phần tử trigger và các tùy chọn render, nên việc mở thường được điều khiển bởi thành phần trigger hơn là bởi nội dung popup. `on` / `off` / `emit` cung cấp một kênh sự kiện tùy chỉnh dùng chung giữa trigger và nội dung popup.

---

## usePopupVisibleRef

Trình quản lý hiển thị phía trigger cho `HxPopup`, được thiết kế để dùng cùng với `useHxPopup`. Nó gói ba thứ mà một trigger popup luôn cần:

- phát hiện `focusin` / `click` bên ngoài — đóng popup khi tương tác rơi ra ngoài cả trigger lẫn popup,
- phát hiện `scroll` / `resize` của tổ tiên — gọi `relayout` khi popup đang mở, và đóng nó khi trigger cuộn ra khỏi tầm nhìn,
- chính context popup — trả về thành `context`, nên trigger không phải tự gọi `useHxPopup` riêng.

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

`visibleRef.current` cung cấp `show(disabled, options?)`, `hide()`, `isVisible()` và `clean()`.

`isVisible()` hỏi portal popup về trạng thái vòng đời của nó (`useHxPopup().isVisible`), nên trigger và popup luôn nhất quán. Nó báo `true` từ lúc popup được hiển thị cho đến khi animation đóng hoàn tất.

`options` là `HxPopupRenderOptions` — `position` / `alignTo` buộc vị trí đặt, `minWidth` / `maxWidth` / `minHeight` / `maxHeight` định kích thước popup. Các tùy chọn tương tự được dùng lại khi tổ tiên cuộn hoặc thay đổi kích thước và popup bố cục lại.

Hãy dùng `visibleRef.current.show()` / `.hide()` thay vì `context.show()` / `context.hide()`: `show` đã gọi `context.show(elementRef.current, options)`, và `hide` đã gọi `context.hide()`. Gọi cả hai sẽ phát `popup-hide` hai lần. `clean()` chỉ gỡ các trình lắng nghe và dùng cho việc dọn dẹp khi unmount.

Tham số `disabled` không ngăn popup mở — nó chỉ quyết định các trình lắng nghe đã cài có phản hồi hay không. Hãy tự bảo vệ lời gọi bằng kiểm tra `!disabled` của bạn.

Các callback tùy chọn được bắt ở lần render đầu và không bao giờ được dựng lại, nên hãy giữ chúng thuần túy hoặc chỉ tham chiếu các ref ổn định. `ignoreFocusIn` / `ignoreClick` thay thế kiểm tra mặc định thay vì mở rộng nó: một khi được cung cấp, phép thử tích hợp "mục tiêu nằm trong `elementRef`" không còn chạy nữa, nên trả về `false` nghĩa là "không bỏ qua sự kiện này".

---

## useHxTabHeader

Truy cập context hướng sự kiện của tab header bao quanh. Nó chỉ có đăng ký trình lắng nghe. Được xuất khẩu từ barrel của gói.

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

Truy cập context hướng sự kiện của tab body bao quanh: `checkActive(callback)`, `checkActiveable(callback)` và `active({markOrIndex, activeCheck?, activeableCheck?})` — cái cuối cho phép một thành phần bên trong tab tự kích hoạt một tab (`activeCheck` bỏ qua mục tiêu đã hoạt động, `activeableCheck` tôn trọng hiển thị/disabled, cả hai mặc định `true`). Được xuất khẩu từ barrel của gói. Bên ngoài cây con tabs, truy cập nó bằng `findClosestHxTabBody(useHxContext())`.

---

## useHxTabs

Truy cập context hướng sự kiện của vùng chứa tabs. Nó không có các trường `tabs` / `activeMark` / `switchToTab`. Được xuất khẩu từ barrel của gói. Bên ngoài cây con tabs, truy cập nó bằng `findClosestHxTabs(useHxContext())`.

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

Mỗi phương thức có các đối tác lắng nghe `on…` / `off…`. Xem `HxTabsContext` để biết danh sách đầy đủ.

---

## useHxHierarchy

Đọc context phân cấp của `HxHierarchyProvider` gần nhất. Các context thành phần (tabs, tab body, tab header, panel, phiên bản overlay, table, table body, table row, table cell) được bọc thành một chuỗi phản chiếu cây React, nên bất kỳ thành phần nào cũng có thể tiếp cận context tổ tiên theo tên. Nội dung portal phân giải tới các tổ tiên tại nơi khai báo.

```ts
import { useHxContext, useHxHierarchy } from '@hxbl/components';

const hierarchy = useHxHierarchy();                    // or useHxContext().hierarchy
hierarchy?.closest('HxPanelContext');                 // nearest ancestor by registered name
hierarchy?.ancestors();                               // all React-tree ancestors, nearest first
```

`useHxHierarchyBound(ref)` liên kết context phân cấp gần nhất với một phần tử DOM trong suốt vòng đời của phần tử; phần tử mang `data-hx-hierarchy-context` với tên đã đăng ký và một handle khóa bằng symbol. Từ mã DOM thuần, cùng thông tin đó có thể tiếp cận mà không cần React:

```ts
import { closestComponentContextOf, componentContexts, componentContextsAndNames } from '@hxbl/components';

// cast to the structural context type you expect
const panel = closestComponentContextOf(el, 'HxPanelContext') as PanelContextLike | undefined;
componentContexts(el);          // every DOM-bound ancestor context, innermost first
componentContextsAndNames(el);  // the same list as { name, context } pairs
```

Bước duyệt DOM chỉ thu thập các tổ tiên gắn với DOM; các tổ tiên trong cây React vượt ra ngoài chúng có thể tiếp cận từ mỗi mục qua `closest()` / `ancestors()`.

---

## useHxUpload

Truy cập context sự kiện upload. Nó không trực tiếp phơi bày danh sách tệp. **Không được xuất khẩu từ barrel của gói** — nội bộ trong phần cài đặt upload.

```ts
import { useHxUpload } from './upload-provider';

const upload = useHxUpload();
upload.fileUploaded(oldDetails, newDetails);
upload.fileDeleted(file);
upload.clearError();
upload.raiseError(errorNode);
```

Mỗi phương thức có các đối tác lắng nghe `on…` / `off…` (`onFileUploaded`, `onFileDeleted`, `onClearError`, `onRaiseError`).

---

## useAcceptCheck

Kiểm tra rằng upload ở chế độ gallery có khai báo kiểu `accept` cho ảnh và ghi cảnh báo/bảng ra console khi không có. Nó không trả về gì. **Không được xuất khẩu từ barrel của gói.**

```ts
import { useAcceptCheck } from './use-accept-check';

useAcceptCheck('gallery', ['image/jpeg', 'image/png']);
```

Chữ ký là `useAcceptCheck(variant: HxUploadVariant, accept?: string | string[])`. Để chuẩn hóa chuỗi accept, dùng `computeAccept(accept)` — nó trả về chuỗi nối bằng dấu phẩy hoặc `undefined`, không phải vị từ.

---

## useFuncResultRef

Tạo một ref mà giá trị `current` của nó là kết quả của `func`, được đánh giá một lần khi mount.

```ts
import { useFuncResultRef } from '@hxbl/components';

const optionsRef = useFuncResultRef(() => createExpensiveOptions());
const options = optionsRef.current;
```

Khác với `useRef(func())` — nơi đối số được đánh giá lại ở mỗi lần render và kết quả bị bỏ — `func` ở đây chỉ chạy đúng một lần (như bộ khởi tạo `useState` lười). Đối tượng trả về giữ danh tính ổn định qua các lần render, nên an toàn để đặt trong mảng phụ thuộc của effect.

`func` không bao giờ được gọi lại, nên nó không được phụ thuộc vào props hay state thay đổi; các thay đổi về sau bị bỏ qua, giống đối số khởi tạo của `useRef`.

---

## Các hook nội bộ dùng chung

Các hook này được xuất khẩu để xây dựng thành phần tùy chỉnh trên cùng nền tảng.

| Hook | Chữ ký / kết quả |
|------|--------------------|
| `useDataMonitor(options)` | Đọc `$visible` / `$disabled` / `$readonly` / `$change` từ props thành phần và đăng ký theo dõi monitor; trả về `{visible, disabled, readonly}` |
| `useCheckMonitor(options)` | Chạy quy tắc `$check` khi trường được theo dõi thay đổi và đăng ký nó cho kích hoạt thủ công; trả về `{error?: HxCheckResultWithLevel}`. Quy tắc không có `on` dùng `$supplyOn`, không có cả hai thì chỉ chạy khi kích hoạt thủ công. `elementRef` là ref của phần tử thông báo được trao cho lần kích hoạt |
| `computeMonitorPaths(on, $model, def)` | Chuẩn hóa một đường dẫn hoặc mảng đường dẫn thành các đường dẫn gốc tuyệt đối |
| `useForceUpdate()` | Trả về một hàm dispatch render lại **chỉ thành phần gọi nó** (không bao giờ thành phần khác hay provider) |
| `useDualRef(fRef)` | Trả về một ref để đặt lên phần tử và giữ ref được chuyển tiếp đồng bộ với nó: được đặt khi phần tử được gắn, được xóa khi nó được tách |
| `useDelayedFunc(defaultTimeout = 100)` | Trả về `{delay(key, func, timeout?), clear(key?)}`; hàm async được await và lỗi được ghi log |
| `usePropsToDomExpose(rest, $model, context, dataAttrs?)` | Chạy máy tính thuộc tính của thành phần, cắt bỏ các prop đã tiêu thụ, và thêm dây nối hover tooltip |
