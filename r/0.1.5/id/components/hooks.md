# Hooks

Hook React yang diekspor oleh `@hxbl/components`.

---

## useHxInputCompositionHandlers

Membungkus event komposisi IME untuk input, membuffer teks selama komposisi CJK aktif sehingga model tidak diperbarui di tengah komposisi.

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

Selama `compositionRef.current.enabled` bernilai `true`, perubahan teks dibuffer di `compositionRef.current.text` alih-alih mencapai model. `onCompositionEnd` membersihkan flag dan meneruskan teks akhir ke `onTextValueChange`.

---

## useHxInputValueChangeAndCommit

Menyambungkan teks tampilan input ke model `@hxbl/data`, dengan dua strategi pembaruan: debounced (default) dan khusus blur. Ini adalah inti bersama `HxInput`, `HxTextarea`, dan `HxFormatInput`; gunakan komponen tersebut kecuali Anda membangun input kustom.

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

- `onTextValueChange(text)` — panggil pada setiap perubahan dan saat komposisi IME berakhir.
- `commitCurrentValue(text)` — panggil saat blur dan Enter: menyinkronkan model dengan teks tampilan dan memancarkan event perubahan saat nilai benar-benar berubah.

`emitChangeOnBlur` memilih strategi. Saat `true`, setiap ketikan menulis model secara senyap dan hanya blur / Enter yang memancarkan; saat `false`, pembaruan dipancarkan setelah `emitChangeDelay` milidetik tanpa aktivitas, dan `0` memancarkan segera.

`valueBeforeEmitRef` adalah `MutableRefObject<ValueBeforeEmitRefType<T>>` yang menyimpan nilai tampilan terakhir yang dipancarkan bersama `$model` / `$field` miliknya. Hook menurunkannya ulang dari nilai model saat ini ketika binding berubah, sehingga mengikat ulang input yang ter-mount tidak memancarkan event perubahan palsu.

---

## useSelectOptions

Memuat daftar opsi untuk komponen mirip select dan menyimpannya di ref.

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

Hook juga berlangganan ke event muat/ubah opsi dan menulis nilai baru kembali melalui `$model` / `$field` saat `captureValueChangeOnOptionsChange` bernilai true. Gunakan `useHxSelectOptions()` untuk context event tingkat rendah (`askOptions`, `onOptionsLoad`, `onValueChange`, …).

---

## useHxPopup

Mengakses context popup yang disediakan `HxPopupProvider`. Gunakan di dalam konten popup untuk mengontrol popup.

```ts
import { useHxPopup } from '@hxbl/components';

function PopupContent() {
  const { hide, relayout, on, off, emit } = useHxPopup();
  return <HxButton text="Close" onClick={hide} />;
}
```

`show(triggerEl, options)` memerlukan elemen pemicu dan opsi render, sehingga pembukaan biasanya digerakkan oleh komponen pemicu alih-alih konten popup. `on` / `off` / `emit` menyediakan kanal event kustom yang dibagi antara pemicu dan konten popup.

---

## usePopupVisibleRef

Manajer visibilitas sisi pemicu untuk `HxPopup`, dirancang untuk digunakan bersama `useHxPopup`. Ini membundel tiga hal yang selalu dibutuhkan pemicu popup:

- deteksi `focusin` / `click` di luar — menutup popup saat interaksi mendarat di luar pemicu maupun popup,
- deteksi `scroll` / `resize` leluhur — memanggil `relayout` saat popup terbuka, dan menutupnya saat pemicu menggulir keluar dari layar,
- context popup itu sendiri — dikembalikan sebagai `context`, sehingga pemicu tidak perlu memanggil `useHxPopup` secara terpisah.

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

`visibleRef.current` mengekspos `show(disabled, options?)`, `hide()`, `isVisible()` dan `clean()`.

`isVisible()` menanyakan state siklus hidup portal popup (`useHxPopup().isVisible`), sehingga pemicu dan popup selalu sepakat. Ini melaporkan `true` sejak popup ditampilkan hingga animasi tutup selesai.

`options` adalah `HxPopupRenderOptions` — `position` / `alignTo` memaksa penempatan, `minWidth` / `maxWidth` / `minHeight` / `maxHeight` mengatur ukuran popup. Opsi yang sama digunakan ulang saat leluhur menggulir atau mengubah ukuran dan popup melakukan relayout.

Gunakan `visibleRef.current.show()` / `.hide()` alih-alih `context.show()` / `context.hide()`: `show` sudah memanggil `context.show(elementRef.current, options)`, dan `hide` sudah memanggil `context.hide()`. Memanggil keduanya memancarkan `popup-hide` dua kali. `clean()` hanya melepas listener dan ditujukan untuk pembersihan unmount.

Argumen `disabled` tidak mencegah popup terbuka — ia hanya memutuskan apakah listener yang terpasang bereaksi. Jaga panggilannya dengan pemeriksaan `!disabled` Anda sendiri.

Callback opsi ditangkap pada render pertama dan tidak pernah dibangun ulang, jadi jaga agar murni atau hanya mereferensikan ref yang stabil. `ignoreFocusIn` / `ignoreClick` menggantikan pemeriksaan default alih-alih memperluasnya: setelah diberikan, tes bawaan "target berada di dalam `elementRef`" tidak lagi berjalan, sehingga mengembalikan `false` berarti "jangan abaikan event ini".

---

## useHxTabHeader

Mengakses context berbasis event dari header tab yang membungkusnya. Hanya memiliki pendaftaran listener. Diekspor dari barrel paket.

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

Mengakses context berbasis event dari body tab yang membungkusnya: `checkActive(callback)`, `checkActiveable(callback)` dan `active({markOrIndex, activeCheck?, activeableCheck?})` — yang terakhir memungkinkan komponen di dalam tab mengaktifkan tab itu sendiri (`activeCheck` melewati target yang sudah aktif, `activeableCheck` menghormati visibilitas/disabled, keduanya default `true`). Diekspor dari barrel paket. Di luar subtree tabs, jangkau dengan `findClosestHxTabBody(useHxContext())`.

---

## useHxTabs

Mengakses context berbasis event dari kontainer tabs. Tidak memiliki field `tabs` / `activeMark` / `switchToTab`. Diekspor dari barrel paket. Di luar subtree tabs, jangkau dengan `findClosestHxTabs(useHxContext())`.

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

Setiap metode memiliki pasangan listener `on…` / `off…`. Lihat `HxTabsContext` untuk daftar lengkapnya.

---

## useHxHierarchy

Membaca context hierarki dari `HxHierarchyProvider` terdekat. Context komponen (tabs, tab body, tab header, panel, overlay instance, table, table body, table row, table cell) dibungkus menjadi rantai yang mencerminkan pohon React, sehingga komponen mana pun dapat menjangkau context leluhur berdasarkan nama. Konten portal resolves ke leluhur di situs deklarasinya.

```ts
import { useHxContext, useHxHierarchy } from '@hxbl/components';

const hierarchy = useHxHierarchy();                    // or useHxContext().hierarchy
hierarchy?.closest('HxPanelContext');                 // nearest ancestor by registered name
hierarchy?.ancestors();                               // all React-tree ancestors, nearest first
```

`useHxHierarchyBound(ref)` mengikat context hierarki terdekat ke elemen DOM selama masa hidup elemen; elemen membawa `data-hx-hierarchy-context` dengan nama terdaftar dan handle berkunci simbol. Dari kode DOM biasa informasi yang sama dapat dijangkau tanpa React:

```ts
import { closestComponentContextOf, componentContexts, componentContextsAndNames } from '@hxbl/components';

// cast to the structural context type you expect
const panel = closestComponentContextOf(el, 'HxPanelContext') as PanelContextLike | undefined;
componentContexts(el);          // every DOM-bound ancestor context, innermost first
componentContextsAndNames(el);  // the same list as { name, context } pairs
```

Penelusuran DOM hanya mengumpulkan leluhur yang terikat DOM; leluhur pohon React di luarnya dapat dijangkau dari setiap entri melalui `closest()` / `ancestors()`.

---

## useHxUpload

Mengakses context event upload. Ini tidak mengekspos daftar file secara langsung. **Tidak diekspor dari barrel paket** — internal untuk implementasi upload.

```ts
import { useHxUpload } from './upload-provider';

const upload = useHxUpload();
upload.fileUploaded(oldDetails, newDetails);
upload.fileDeleted(file);
upload.clearError();
upload.raiseError(errorNode);
```

Setiap metode memiliki pasangan listener `on…` / `off…` (`onFileUploaded`, `onFileDeleted`, `onClearError`, `onRaiseError`).

---

## useAcceptCheck

Memeriksa bahwa upload mode galeri mendeklarasikan tipe `accept` gambar dan mencatat peringatan/tabel konsol bila tidak. Ini tidak mengembalikan apa pun. **Tidak diekspor dari barrel paket.**

```ts
import { useAcceptCheck } from './use-accept-check';

useAcceptCheck('gallery', ['image/jpeg', 'image/png']);
```

Signature-nya adalah `useAcceptCheck(variant: HxUploadVariant, accept?: string | string[])`. Untuk menormalkan string accept, gunakan `computeAccept(accept)` — ia mengembalikan string yang digabung dengan koma atau `undefined`, bukan predikat.

---

## useFuncResultRef

Membuat ref yang nilai `current`-nya adalah hasil `func`, dievaluasi sekali saat mount.

```ts
import { useFuncResultRef } from '@hxbl/components';

const optionsRef = useFuncResultRef(() => createExpensiveOptions());
const options = optionsRef.current;
```

Berbeda dengan `useRef(func())` — di mana argumennya dievaluasi ulang pada setiap render dan hasilnya dibuang — `func` di sini berjalan tepat sekali (sebagai initializer `useState` yang lazy). Objek yang dikembalikan mempertahankan identitas stabil antar render, sehingga aman dimasukkan ke array dependensi effect.

`func` tidak pernah dipanggil lagi, sehingga tidak boleh bergantung pada prop atau state yang berubah; perubahan selanjutnya diabaikan, sama seperti argumen initializer `useRef`.

---

## Hook Internal Bersama

Ini diekspor untuk membangun komponen kustom di atas fondasi yang sama.

| Hook | Signature / hasil |
|------|--------------------|
| `useDataMonitor(options)` | Membaca `$visible` / `$disabled` / `$readonly` / `$change` dari prop komponen dan berlangganan monitor; mengembalikan `{visible, disabled, readonly}` |
| `useCheckMonitor(options)` | Menjalankan aturan `$check` saat field yang dipantau berubah dan mendaftarkannya untuk dispatch manual; mengembalikan `{error?: HxCheckResultWithLevel}`. Aturan tanpa `on` menggunakan `$supplyOn`, tanpa keduanya hanya berjalan pada dispatch manual. `elementRef` adalah ref elemen pesan yang diberikan ke dispatch |
| `computeMonitorPaths(on, $model, def)` | Menormalkan path atau array path menjadi path root absolut |
| `useForceUpdate()` | Mengembalikan dispatch yang me-render ulang **hanya komponen pemanggil** (tidak pernah komponen lain atau provider) |
| `useDualRef(fRef)` | Mengembalikan ref untuk dipasang pada elemen dan menjaga forwarded ref tetap sinkron: ditetapkan saat elemen terpasang, dibersihkan saat terlepas |
| `useDelayedFunc(defaultTimeout = 100)` | Mengembalikan `{delay(key, func, timeout?), clear(key?)}`; fungsi async di-await dan error dicatat |
| `usePropsToDomExpose(rest, $model, context, dataAttrs?)` | Menjalankan computer atribut komponen, memangkas prop yang dikonsumsi, dan menambahkan penyambungan hover tooltip |
