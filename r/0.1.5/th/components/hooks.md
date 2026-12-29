# Hooks

React hooks ที่ส่งออกโดย `@hxbl/components`

---

## useHxInputCompositionHandlers

ครอบเหตุการณ์ IME composition ของอินพุต โดยบัฟเฟอร์ข้อความขณะที่การประกอบตัวอักษร CJK ทำงานอยู่ เพื่อไม่ให้โมเดลถูกอัปเดตกลางการประกอบ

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

ขณะที่ `compositionRef.current.enabled` เป็น `true` การเปลี่ยนแปลงข้อความจะถูกบัฟเฟอร์ไว้ใน `compositionRef.current.text` แทนที่จะส่งไปยังโมเดล `onCompositionEnd` จะล้างแฟล็กและส่งข้อความสุดท้ายต่อไปยัง `onTextValueChange`

---

## useHxInputValueChangeAndCommit

เชื่อมข้อความที่แสดงของอินพุตเข้ากับโมเดล `@hxbl/data` โดยมีกลยุทธ์การอัปเดตสองแบบ: แบบหน่วงเวลา (ค่าเริ่มต้น) และแบบ blur เท่านั้น นี่คือแกนกลางที่ใช้ร่วมกันของ `HxInput`, `HxTextarea` และ `HxFormatInput` ให้ใช้คอมโพเนนต์เหล่านั้นเว้นแต่คุณกำลังสร้างอินพุตแบบกำหนดเอง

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

- `onTextValueChange(text)` — เรียกทุกครั้งที่มีการเปลี่ยนแปลงและเมื่อสิ้นสุด IME composition
- `commitCurrentValue(text)` — เรียกเมื่อ blur และเมื่อกด Enter: ซิงก์โมเดลกับข้อความที่แสดงและส่งเหตุการณ์ change เมื่อค่ามีการเปลี่ยนแปลงจริง

`emitChangeOnBlur` เลือกกลยุทธ์การอัปเดต เมื่อเป็น `true` ทุกการกดปุ่มจะเขียนลงโมเดลแบบเงียบ และมีเพียง blur / Enter เท่านั้นที่ส่งเหตุการณ์ change เมื่อเป็น `false` การอัปเดตจะถูกส่งหลังไม่มีการใช้งานเป็นเวลา `emitChangeDelay` มิลลิวินาที และ `0` จะส่งทันที

`valueBeforeEmitRef` เป็น `MutableRefObject<ValueBeforeEmitRefType<T>>` ที่เก็บค่าที่แสดงล่าสุดที่ส่งออกพร้อมกับ `$model` / `$field` ที่ค่านั้นผูกอยู่ Hook จะคำนวณค่าใหม่จากโมเดลปัจจุบันเมื่อการผูกนั้นเปลี่ยน ดังนั้นการผูกอินพุตที่ mount อยู่ใหม่จะไม่ส่งเหตุการณ์ change ที่ไม่พึงประสงค์

---

## useSelectOptions

โหลดรายการตัวเลือกสำหรับคอมโพเนนต์ประเภท select และเก็บไว้ใน ref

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

Hook นี้ยังสมัครรับเหตุการณ์โหลด/เปลี่ยนแปลงตัวเลือก และเขียนค่าใหม่กลับผ่าน `$model` / `$field` เมื่อ `captureValueChangeOnOptionsChange` เป็น true ใช้ `useHxSelectOptions()` สำหรับบริบทเหตุการณ์ระดับต่ำ (`askOptions`, `onOptionsLoad`, `onValueChange`, …)

---

## useHxPopup

เข้าถึงบริบทป๊อปอัปที่ให้ไว้โดย `HxPopupProvider` ใช้ภายในเนื้อหาป๊อปอัปเพื่อควบคุมป๊อปอัป

```ts
import { useHxPopup } from '@hxbl/components';

function PopupContent() {
  const { hide, relayout, on, off, emit } = useHxPopup();
  return <HxButton text="Close" onClick={hide} />;
}
```

`show(triggerEl, options)` ต้องใช้องค์ประกอบทริกเกอร์และตัวเลือกการเรนเดอร์ ดังนั้นการเปิดจึงมักขับเคลื่อนโดยคอมโพเนนต์ทริกเกอร์มากกว่าเนื้อหาป๊อปอัป `on` / `off` / `emit` ให้ช่องเหตุการณ์แบบกำหนดเองที่ใช้ร่วมกันระหว่างทริกเกอร์และเนื้อหาป๊อปอัป

---

## usePopupVisibleRef

ตัวจัดการการมองเห็นฝั่งทริกเกอร์สำหรับ `HxPopup` ออกแบบมาให้ใช้คู่กับ `useHxPopup` โดยรวมสิ่งที่ทริกเกอร์ป๊อปอัปต้องการเสมอไว้สามอย่าง:

- การตรวจจับ `focusin` / `click` ภายนอก — ปิดป๊อปอัปเมื่อการโต้ตอบอยู่ภายนอกทั้งทริกเกอร์และป๊อปอัป
- การตรวจจับ `scroll` / `resize` ของบรรพบุรุษ — เรียก `relayout` ขณะป๊อปอัปเปิดอยู่ และปิดเมื่อทริกเกอร์เลื่อนออกจากมุมมอง
- บริบทป๊อปอัปเอง — ส่งคืนเป็น `context` เพื่อให้ทริกเกอร์ไม่ต้องเรียก `useHxPopup` แยกต่างหาก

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

`visibleRef.current` เปิดเผย `show(disabled, options?)`, `hide()`, `isVisible()` และ `clean()`

`isVisible()` ถามพอร์ทัลป๊อปอัปเกี่ยวกับสถานะวงจรชีวิต (`useHxPopup().isVisible`) ดังนั้นทริกเกอร์และป๊อปอัปจึงเห็นตรงกันเสมอ โดยจะรายงาน `true` ตั้งแต่ช่วงที่ป๊อปอัปแสดงจนกว่าการเคลื่อนไหวปิดจะเสร็จสมบูรณ์

`options` เป็น `HxPopupRenderOptions` — `position` / `alignTo` กำหนดตำแหน่ง และ `minWidth` / `maxWidth` / `minHeight` / `maxHeight` กำหนดขนาดป๊อปอัป ตัวเลือกเดียวกันจะถูกใช้ซ้ำเมื่อบรรพบุรุษเลื่อนหรือปรับขนาดแล้วป๊อปอัปจัดวางใหม่

ใช้ `visibleRef.current.show()` / `.hide()` แทน `context.show()` / `context.hide()`: `show` มีการเรียก `context.show(elementRef.current, options)` อยู่แล้ว และ `hide` เรียก `context.hide()` อยู่แล้ว การเรียกทั้งสองจะทำให้เกิด `popup-hide` สองครั้ง `clean()` เพียงยกเลิกการติดตั้งตัวรับฟังและมีไว้สำหรับการล้างข้อมูลตอน unmount

อาร์กิวเมนต์ `disabled` ไม่ได้ป้องกันไม่ให้ป๊อปอัปเปิด — มันเพียงกำหนดว่าตัวรับฟังที่ติดตั้งไว้จะตอบสนองหรือไม่ ให้ป้องกันการเรียกด้วยการตรวจ `!disabled` ของคุณเอง

callbacks ของตัวเลือกจะถูกจับไว้ในการเรนเดอร์ครั้งแรกและไม่ถูกสร้างใหม่ ดังนั้นให้คงให้บริสุทธิ์หรืออ้างอิงเฉพาะ ref ที่เสถียร `ignoreFocusIn` / `ignoreClick` จะแทนที่การตรวจเริ่มต้นมากกว่าที่จะขยายเพิ่ม เมื่อระบุแล้ว การทดสอบในตัวว่า "เป้าหมายอยู่ภายใน `elementRef`" จะไม่ทำงานอีกต่อไป ดังนั้นการคืน `false` หมายถึง "อย่าเพิกเฉยต่อเหตุการณ์นี้"

---

## useHxTabHeader

เข้าถึงบริบทที่ขับเคลื่อนด้วยเหตุการณ์ของส่วนหัวแท็บที่ล้อมรอบ มีเฉพาะการลงทะเบียนตัวรับฟังเท่านั้น ส่งออกจาก barrel ของแพ็กเกจ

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

เข้าถึงบริบทที่ขับเคลื่อนด้วยเหตุการณ์ของเนื้อหาแท็บที่ล้อมรอบ: `checkActive(callback)`, `checkActiveable(callback)` และ `active({markOrIndex, activeCheck?, activeableCheck?})` — ตัวสุดท้ายให้คอมโพเนนต์ภายในแท็บเปิดใช้งานแท็บเองได้ (`activeCheck` ข้ามเป้าหมายที่เปิดอยู่แล้ว, `activeableCheck` เคารพการมองเห็น/การปิดใช้งาน ทั้งคู่มีค่าเริ่มต้นเป็น `true`) ส่งออกจาก barrel ของแพ็กเกจ นอก subtree ของแท็บ ให้เข้าถึงด้วย `findClosestHxTabBody(useHxContext())`

---

## useHxTabs

เข้าถึงบริบทที่ขับเคลื่อนด้วยเหตุการณ์ของคอนเทนเนอร์แท็บ ไม่มีฟิลด์ `tabs` / `activeMark` / `switchToTab` ส่งออกจาก barrel ของแพ็กเกจ นอก subtree ของแท็บ ให้เข้าถึงด้วย `findClosestHxTabs(useHxContext())`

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

ทุกเมธอดมีคู่ตัวรับฟัง `on…` / `off…` ดู `HxTabsContext` สำหรับรายการทั้งหมด

---

## useHxHierarchy

อ่านบริบทลำดับชั้นของ `HxHierarchyProvider` ที่ใกล้ที่สุด บริบทคอมโพเนนต์ (แท็บ, เนื้อหาแท็บ, ส่วนหัวแท็บ, พาเนล, อินสแตนซ์ overlay, ตาราง, เนื้อหาตาราง, แถวตาราง, เซลล์ตาราง) ถูกห่อเป็นห่วงโซ่ที่สะท้อน React tree ดังนั้นคอมโพเนนต์ใดก็เข้าถึงบริบทบรรพบุรุษตามชื่อได้ เนื้อหาพอร์ทัลจะอิงกับบรรพบุรุษ ณ จุดประกาศ

```ts
import { useHxContext, useHxHierarchy } from '@hxbl/components';

const hierarchy = useHxHierarchy();                    // or useHxContext().hierarchy
hierarchy?.closest('HxPanelContext');                 // nearest ancestor by registered name
hierarchy?.ancestors();                               // all React-tree ancestors, nearest first
```

`useHxHierarchyBound(ref)` ผูกบริบทลำดับชั้นที่ใกล้ที่สุดเข้ากับองค์ประกอบ DOM ตลอดอายุขององค์ประกอบนั้น องค์ประกอบจะถือ `data-hx-hierarchy-context` พร้อมชื่อที่ลงทะเบียนและตัวจับที่มีคีย์เป็น symbol จากโค้ด DOM ธรรมดาสามารถเข้าถึงข้อมูลเดียวกันได้โดยไม่ต้องใช้ React:

```ts
import { closestComponentContextOf, componentContexts, componentContextsAndNames } from '@hxbl/components';

// cast to the structural context type you expect
const panel = closestComponentContextOf(el, 'HxPanelContext') as PanelContextLike | undefined;
componentContexts(el);          // every DOM-bound ancestor context, innermost first
componentContextsAndNames(el);  // the same list as { name, context } pairs
```

การเดิน DOM เก็บเฉพาะบรรพบุรุษที่ผูกกับ DOM เท่านั้น ส่วนบรรพบุรุษใน React tree ที่อยู่นอกเหนือจากนั้นเข้าถึงได้จากแต่ละรายการผ่าน `closest()` / `ancestors()`

---

## useHxUpload

เข้าถึงบริบทเหตุการณ์การอัปโหลด ไม่ได้เปิดเผยรายการไฟล์โดยตรง **ไม่ได้ส่งออกจาก barrel ของแพ็กเกจ** — ใช้ภายในส่วนการอัปโหลด

```ts
import { useHxUpload } from './upload-provider';

const upload = useHxUpload();
upload.fileUploaded(oldDetails, newDetails);
upload.fileDeleted(file);
upload.clearError();
upload.raiseError(errorNode);
```

ทุกเมธอดมีคู่ตัวรับฟัง `on…` / `off…` (`onFileUploaded`, `onFileDeleted`, `onClearError`, `onRaiseError`)

---

## useAcceptCheck

ตรวจสอบว่าการอัปโหลดโหมดแกลเลอรีประกาศประเภท `accept` ของรูปภาพ และบันทึกคำเตือน/ตารางในคอนโซลเมื่อไม่ได้ประกาศ โดยไม่คืนค่าใด **ไม่ได้ส่งออกจาก barrel ของแพ็กเกจ**

```ts
import { useAcceptCheck } from './use-accept-check';

useAcceptCheck('gallery', ['image/jpeg', 'image/png']);
```

ลายเซ็นคือ `useAcceptCheck(variant: HxUploadVariant, accept?: string | string[])` หากต้องการปรับรูปแบบสตริง accept ให้ใช้ `computeAccept(accept)` — โดยจะคืนสตริงที่คั่นด้วยจุลภาคหรือ `undefined` ไม่ใช่เพรดิเคต

---

## useFuncResultRef

สร้าง ref ที่ค่า `current` เป็นผลลัพธ์ของ `func` ซึ่งประเมินหนึ่งครั้งตอน mount

```ts
import { useFuncResultRef } from '@hxbl/components';

const optionsRef = useFuncResultRef(() => createExpensiveOptions());
const options = optionsRef.current;
```

ต่างจาก `useRef(func())` — ที่อาร์กิวเมนต์ถูกประเมินใหม่ทุกการเรนเดอร์และผลลัพธ์ถูกทิ้ง — `func` ในที่นี้ทำงานเพียงครั้งเดียว (ในฐานะ initializer แบบ lazy ของ `useState`) วัตถุที่คืนมามีเอกลักษณ์ที่เสถียรข้ามการเรนเดอร์ จึงปลอดภัยที่จะใส่ใน dependency array ของ effect

`func` จะไม่ถูกเรียกอีก ดังนั้นจึงต้องไม่ขึ้นกับ props หรือ state ที่เปลี่ยนแปลง การเปลี่ยนแปลงภายหลังจะถูกเพิกเฉย เช่นเดียวกับอาร์กิวเมนต์ initializer ของ `useRef`

---

## Hook ภายในที่ใช้ร่วมกัน

Hook เหล่านี้ถูกส่งออกเพื่อสร้างคอมโพเนนต์แบบกำหนดเองบนพื้นฐานเดียวกัน

| Hook | ลายเซ็น / ผลลัพธ์ |
|------|--------------------|
| `useDataMonitor(options)` | อ่าน `$visible` / `$disabled` / `$readonly` / `$change` จากพร็อพของคอมโพเนนต์และสมัครรับมอนิเตอร์ คืน `{visible, disabled, readonly}` |
| `useCheckMonitor(options)` | รันกฎ `$check` เมื่อฟิลด์ที่ถูกมอนิเตอร์เปลี่ยน และลงทะเบียนไว้สำหรับการสั่งทำงานด้วยมือ คืน `{error?: HxCheckResultWithLevel}` กฎที่ไม่มี `on` จะใช้ `$supplyOn` หากไม่มีทั้งคู่จะรันเฉพาะเมื่อสั่งด้วยมือ `elementRef` คือ ref ขององค์ประกอบข้อความที่ส่งให้การสั่งทำงาน |
| `computeMonitorPaths(on, $model, def)` | ปรับเส้นทางหรืออาร์เรย์เส้นทางให้เป็นเส้นทางรากแบบสัมบูรณ์ |
| `useForceUpdate()` | คืนฟังก์ชันสั่งที่เรนเดอร์ **เฉพาะคอมโพเนนต์ที่เรียก** (ไม่เคยเรนเดอร์คอมโพเนนต์อื่นหรือ provider) |
| `useDualRef(fRef)` | คืน ref สำหรับวางบนองค์ประกอบและซิงก์ ref ที่ส่งต่อกับมัน: ตั้งค่าเมื่อองค์ประกอบถูกแนบ และล้างเมื่อถูกถอด |
| `useDelayedFunc(defaultTimeout = 100)` | คืน `{delay(key, func, timeout?), clear(key?)}`; ฟังก์ชัน async จะถูก await และข้อผิดพลาดจะถูกบันทึก |
| `usePropsToDomExpose(rest, $model, context, dataAttrs?)` | รันตัวคำนวณแอตทริบิวต์ของคอมโพเนนต์ ตัดพร็อพที่ใช้แล้ว และเพิ่มการเชื่อมต่อการเลื่อนเมาส์ของ tooltip |
