# Keterbatasan

Pengikatan reaktif sengaja dibuat kecil: ia memindahkan nilai, tetapi tidak menggantikan state React atau sistem validasi. Berikut adalah batasan yang perlu dipertimbangkan saat merancang solusi.

## Batasan Model

- **Root harus berupa objek.** `reactive([])` akan melempar error; bungkus array dalam objek (`reactive({items: []})`).
- **`.` dan `*` adalah karakter path yang dicadangkan.** Properti yang namanya mengandung `.` akan dipecah menjadi segmen, dan properti bernama `*` diperlakukan sebagai wildcard, sehingga keduanya tidak dapat dialamatkan secara literal.
- **Mutasi melalui proxy.** `ERO.revoke()` mengembalikan objek biasa yang mendasarinya; perubahan pada objek tersebut tidak memancarkan event. Hal yang sama berlaku untuk salinan terlepas apa pun.
- **Path panjang berupa string.** Path tidak diperiksa terhadap tipe model saat runtime. Membaca path yang salah ketik mengembalikan `undefined`; menulis path yang salah ketik akan merealisasikan path yang diberikan, sehingga salah ketik dapat membuat struktur yang tidak diinginkan alih-alih gagal.

## Penulisan Senyap

`ERO.setValueSilent()` default-nya `mute-all`: penulisan diterapkan tetapi tidak ada event perubahan yang dipancarkan. Berikan `'loud'` atau `'mute-leaf'` saat sebagian listener tetap harus berjalan. Komponen input menggunakan bentuk senyap untuk pengetikan yang di-debounce, jadi logika pengikatan tidak boleh berasumsi bahwa setiap ketikan menghasilkan event.

## Integrasi React

- **Jangan menyalin model ke state React.** Menyimpan salinan `useState` dari data yang sama akan menciptakan kembali masalah sinkronisasi yang ingin dihindari oleh model. Gunakan state React untuk hal-hal khusus UI (`open`, `hovered`, draf lokal) dan model reaktif untuk data bisnis.
- **Model bukan mesin validasi.** Pengikatan memberi Anda propagasi nilai, bukan aturan. Gunakan [`HxWithCheck`](/components/with-check) dan API form-context untuk validasi.
- **Mutasi bukan permintaan render.** Komponen di-render ulang ketika path yang dilangganinya berubah. Menulis ke path yang tidak ditampilkan siapa pun adalah benar dan murah, tetapi tidak akan memperbarui komponen React arbitrer yang membaca model saat render.
