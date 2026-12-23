# Hooks

React hooks yang dieksport oleh `@hxbl/components`.

---

## useHxInputCompositionHandlers

Membungkus peristiwa komposisi IME untuk input, menampan teks semasa komposisi CJK aktif supaya model tidak dikemas kini di tengah komposisi.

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

Semasa `compositionRef.current.enabled` ialah `true`, perubahan teks ditampan dalam `compositionRef.current.text` dan bukannya sampai ke model. `onCompositionEnd` mengosongkan bendera itu dan menyalurkan teks akhir kepada `onTextValueChange`.

---

## useHxInputValueChangeAndCommit

Menghubungkan teks paparan input kepada model `@hxbl/data`, dengan dua strategi kemas kini: debounced (lalai) dan blur sahaja. Ia ialah teras kongsi bagi `HxInput`, `HxTextarea` dan `HxFormatInput`; gunakan komponen tersebut melainkan anda membina input tersuai.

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

- `onTextValueChange(text)` — panggil pada setiap perubahan dan pada akhir komposisi IME.
- `commitCurrentValue(text)` — panggil pada blur dan pada Enter: menyegerakkan model dengan teks paparan dan memancarkan peristiwa perubahan apabila nilai benar-benar berubah.

`emitChangeOnBlur` memilih strategi. Apabila `true`, setiap ketikan menulis model secara senyap dan hanya blur / Enter yang memancarkan; apabila `false`, kemas kini dipancarkan selepas `emitChangeDelay` milisaat tanpa aktiviti, dan `0` memancarkan serta-merta.

`valueBeforeEmitRef` ialah `MutableRefObject<ValueBeforeEmitRefType<T>>` yang memegang nilai paparan terakhir yang dipancarkan bersama `$model` / `$field` miliknya. Hook itu memperoleh semula nilainya daripada nilai model semasa apabila pengikatan itu berubah, jadi pengikatan semula input yang telah dipasang tidak memancarkan peristiwa perubahan palsu.

---

## useSelectOptions

Memuatkan senarai pilihan untuk komponen seperti select dan menyimpannya dalam ref.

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

Hook ini juga melanggan peristiwa muat/tukar pilihan dan menulis semula nilai baharu melalui `$model` / `$field` apabila `captureValueChangeOnOptionsChange` ialah true. Gunakan `useHxSelectOptions()` untuk konteks peristiwa peringkat rendah (`askOptions`, `onOptionsLoad`, `onValueChange`, …).

---

## useHxPopup

Mengakses konteks popup yang disediakan oleh `HxPopupProvider`. Gunakan di dalam kandungan popup untuk mengawal popup.

```ts
import { useHxPopup } from '@hxbl/components';

function PopupContent() {
  const { hide, relayout, on, off, emit } = useHxPopup();
  return <HxButton text="Close" onClick={hide} />;
}
```

`show(triggerEl, options)` memerlukan elemen pencetus dan pilihan render, jadi pembukaan biasanya dipacu oleh komponen pencetus dan bukannya kandungan popup. `on` / `off` / `emit` menyediakan saluran peristiwa tersuai yang dikongsi antara pencetus dan kandungan popup.

---

## usePopupVisibleRef

Pengurus keterlihatan di pihak pencetus untuk `HxPopup`, direka untuk digunakan bersama `useHxPopup`. Ia menggabungkan tiga perkara yang sentiasa diperlukan oleh pencetus popup:

- pengesanan `focusin` / `click` di luar — menutup popup apabila interaksi berlaku di luar kedua-dua pencetus dan popup,
- pengesanan `scroll` / `resize` pada nenek moyang — memanggil `relayout` semasa popup terbuka, dan menutupnya apabila pencetus terkeluar dari pandangan semasa menatal,
- konteks popup itu sendiri — dikembalikan sebagai `context`, jadi pencetus tidak perlu memanggil `useHxPopup` secara berasingan.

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

`visibleRef.current` mendedahkan `show(disabled, options?)`, `hide()`, `isVisible()` dan `clean()`.

`isVisible()` bertanyakan state kitaran hayat portal popup (`useHxPopup().isVisible`), jadi pencetus dan popup sentiasa sependapat. Ia melaporkan `true` dari saat popup ditunjukkan sehingga animasi tutup selesai.

`options` ialah `HxPopupRenderOptions` — `position` / `alignTo` memaksa penempatan, `minWidth` / `maxWidth` / `minHeight` / `maxHeight` menetapkan saiz popup. Pilihan yang sama digunakan semula apabila nenek moyang menatal atau menukar saiz dan popup melakukan susun semula.

Gunakan `visibleRef.current.show()` / `.hide()` dan bukannya `context.show()` / `context.hide()`: `show` sudah memanggil `context.show(elementRef.current, options)`, dan `hide` sudah memanggil `context.hide()`. Memanggil kedua-duanya memancarkan `popup-hide` dua kali. `clean()` hanya menanggalkan pendengar dan bertujuan untuk pembersihan semasa unmount.

Argumen `disabled` tidak menghalang popup daripada dibuka — ia hanya menentukan sama ada pendengar yang dipasang bertindak balas. Lindungi panggilan dengan semakan `!disabled` anda sendiri.

Callback pilihan ditangkap pada render pertama dan tidak pernah dibina semula, jadi kekalkan ia tulen atau hanya rujuk ref yang stabil. `ignoreFocusIn` / `ignoreClick` menggantikan semakan lalai dan bukannya melanjutkannya: sebaik sahaja dibekalkan, ujian terbina "sasaran berada di dalam `elementRef`" tidak lagi dijalankan, jadi memulangkan `false` bermaksud "jangan abaikan peristiwa ini".

---

## useHxTabHeader

Mengakses konteks dipacu peristiwa bagi pengepala tab yang membungkus. Ia hanya mempunyai pendaftaran pendengar. Dieksport daripada barrel pakej.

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

Mengakses konteks dipacu peristiwa bagi badan tab yang membungkus: `checkActive(callback)`, `checkActiveable(callback)` dan `active({markOrIndex, activeCheck?, activeableCheck?})` — yang terakhir membolehkan komponen di dalam tab mengaktifkan tab itu sendiri (`activeCheck` melangkau sasaran yang sudah aktif, `activeableCheck` menghormati keterlihatan/disabled, kedua-duanya lalai `true`). Dieksport daripada barrel pakej. Di luar subtree tabs, capai dengan `findClosestHxTabBody(useHxContext())`.

---

## useHxTabs

Mengakses konteks dipacu peristiwa bagi bekas tabs. Ia tidak mempunyai medan `tabs` / `activeMark` / `switchToTab`. Dieksport daripada barrel pakej. Di luar subtree tabs, capai dengan `findClosestHxTabs(useHxContext())`.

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

Setiap kaedah mempunyai pasangan pendengar `on…` / `off…`. Lihat `HxTabsContext` untuk senarai penuh.

---

## useHxHierarchy

Membaca konteks hierarki bagi `HxHierarchyProvider` terdekat. Konteks komponen (tabs, tab body, tab header, panel, instans overlay, table, table body, table row, table cell) dibungkus menjadi rantaian yang mencerminkan pokok React, jadi mana-mana komponen boleh mencapai konteks nenek moyang mengikut nama. Kandungan portal diselesaikan kepada nenek moyang di tapak pengisytiharannya.

```ts
import { useHxContext, useHxHierarchy } from '@hxbl/components';

const hierarchy = useHxHierarchy();                    // or useHxContext().hierarchy
hierarchy?.closest('HxPanelContext');                 // nearest ancestor by registered name
hierarchy?.ancestors();                               // all React-tree ancestors, nearest first
```

`useHxHierarchyBound(ref)` mengikat konteks hierarki terdekat kepada elemen DOM sepanjang hayat elemen itu; elemen membawa `data-hx-hierarchy-context` dengan nama berdaftar dan pemegang berkunci simbol. Daripada kod DOM biasa, maklumat yang sama boleh dicapai tanpa React:

```ts
import { closestComponentContextOf, componentContexts, componentContextsAndNames } from '@hxbl/components';

// cast to the structural context type you expect
const panel = closestComponentContextOf(el, 'HxPanelContext') as PanelContextLike | undefined;
componentContexts(el);          // every DOM-bound ancestor context, innermost first
componentContextsAndNames(el);  // the same list as { name, context } pairs
```

Perjalanan DOM hanya mengumpul nenek moyang terikat DOM; nenek moyang pokok React di luarnya boleh dicapai daripada setiap entri melalui `closest()` / `ancestors()`.

---

## useHxUpload

Mengakses konteks peristiwa muat naik. Ia tidak mendedahkan senarai fail secara langsung. **Tidak dieksport daripada barrel pakej** — dalaman kepada pelaksanaan muat naik.

```ts
import { useHxUpload } from './upload-provider';

const upload = useHxUpload();
upload.fileUploaded(oldDetails, newDetails);
upload.fileDeleted(file);
upload.clearError();
upload.raiseError(errorNode);
```

Setiap kaedah mempunyai pasangan pendengar `on…` / `off…` (`onFileUploaded`, `onFileDeleted`, `onClearError`, `onRaiseError`).

---

## useAcceptCheck

Menyemak bahawa muat naik mod galeri mengisytiharkan jenis `accept` imej dan mencatat amaran/jadual konsol apabila tidak. Ia tidak memulangkan apa-apa. **Tidak dieksport daripada barrel pakej.**

```ts
import { useAcceptCheck } from './use-accept-check';

useAcceptCheck('gallery', ['image/jpeg', 'image/png']);
```

Tandatangannya ialah `useAcceptCheck(variant: HxUploadVariant, accept?: string | string[])`. Untuk menormalkan rentetan accept, gunakan `computeAccept(accept)` — ia memulangkan rentetan disambung koma atau `undefined`, bukan predikat.

---

## useFuncResultRef

Mencipta ref yang nilai `current`-nya ialah hasil `func`, dinilai sekali semasa mount.

```ts
import { useFuncResultRef } from '@hxbl/components';

const optionsRef = useFuncResultRef(() => createExpensiveOptions());
const options = optionsRef.current;
```

Berbeza daripada `useRef(func())` — di mana argumen dinilai semula pada setiap render dan hasilnya dibuang — `func` di sini berjalan tepat sekali (sebagai pemberi nilai `useState` malas). Objek yang dikembalikan mengekalkan identiti stabil merentas render, jadi selamat untuk diletakkan dalam tatasusunan kebergantungan effect.

`func` tidak pernah dipanggil lagi, jadi ia tidak boleh bergantung pada prop atau state yang berubah; perubahan kemudian diabaikan, sama seperti argumen pemberi nilai `useRef`.

---

## Hooks Dalaman yang Dikongsi

Ini dieksport untuk membina komponen tersuai atas asas yang sama.

| Hook | Tandatangan / hasil |
|------|--------------------|
| `useDataMonitor(options)` | Membaca `$visible` / `$disabled` / `$readonly` / `$change` daripada prop komponen dan melanggan monitor; memulangkan `{visible, disabled, readonly}` |
| `useCheckMonitor(options)` | Menjalankan peraturan `$check` apabila medan yang dipantau berubah dan mendaftarkannya untuk penghantaran manual; memulangkan `{error?: HxCheckResultWithLevel}`. Peraturan tanpa `on` menggunakan `$supplyOn`, dengan kedua-duanya tiada ia hanya berjalan pada penghantaran manual. `elementRef` ialah ref elemen mesej yang diberikan kepada penghantaran |
| `computeMonitorPaths(on, $model, def)` | Menormalkan laluan atau tatasusunan laluan kepada laluan akar mutlak |
| `useForceUpdate()` | Memulangkan penghantar yang menjadikan **hanya komponen yang memanggil** render semula (bukan komponen lain atau provider) |
| `useDualRef(fRef)` | Memulangkan ref untuk diletakkan pada elemen dan menyegerakkan ref yang diteruskan dengannya: ditetapkan apabila elemen dipasang, dikosongkan apabila ditanggalkan |
| `useDelayedFunc(defaultTimeout = 100)` | Memulangkan `{delay(key, func, timeout?), clear(key?)}`; fungsi async ditunggu dan ralat dicatat |
| `usePropsToDomExpose(rest, $model, context, dataAttrs?)` | Menjalankan komputer atribut komponen, memangkas prop yang digunakan, dan menambah pendawaian hover tooltip |
