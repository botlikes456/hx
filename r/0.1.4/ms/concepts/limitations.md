# Had

Pengikatan reaktif sengaja kecil: ia memindahkan nilai, ia tidak menggantikan keadaan React atau sistem pengesahan. Ini ialah kekangan yang perlu direka di sekelilingnya.

## Kekangan Model

- **Akar mesti objek.** `reactive([])` melempar; bungkus tatasusunan dalam objek (`reactive({items: []})`).
- **`.` dan `*` ialah aksara laluan terpelihara.** Sifat yang namanya mengandungi `.` dipecahkan kepada segmen, dan sifat bernama `*` dianggap sebagai kad liar, jadi kedua-duanya tidak boleh ditujukan secara literal.
- **Ubah melalui proksi.** `ERO.revoke()` mengembalikan objek biasa asas; perubahan yang dibuat pada objek itu tidak memancarkan peristiwa. Perkara yang sama terpakai pada mana-mana salinan terpisah.
- **Laluan panjang ialah rentetan.** Laluan tidak disemak terhadap jenis model pada masa jalan. Membaca laluan yang salah taip mengembalikan `undefined`; menulisnya mewujudkan laluan yang diberikan, jadi salah taip boleh mencipta struktur yang tidak diingini dan bukannya gagal.

## Tulisan Senyap

`ERO.setValueSilent()` lalai kepada `mute-all`: tulisan diterapkan tetapi tiada peristiwa perubahan dicetuskan. Hantar `'loud'` atau `'mute-leaf'` apabila sesetengah pendengar masih perlu berjalan. Komponen input menggunakan bentuk senyap untuk menaip terdebounce, jadi logik pengikatan tidak boleh menganggap setiap ketukan kekunci menghasilkan peristiwa.

## Integrasi React

- **Jangan cerminkan model ke dalam keadaan React.** Mengekalkan salinan `useState` bagi data yang sama mewujudkan semula masalah penyegerakan yang wujud untuk dielakkan oleh model. Gunakan keadaan React untuk kebimbangan UI sahaja (`open`, `hovered`, draf tempatan) dan model reaktif untuk data perniagaan.
- **Model bukan enjin pengesahan.** Pengikatan memberi anda penyebaran nilai, bukan peraturan. Gunakan [`HxWithCheck`](/components/with-check) dan API konteks borang untuk pengesahan.
- **Mutasi bukan permintaan render.** Komponen render semula apabila laluan yang dilanggannya berubah. Menulis pada laluan yang tiada apa dipaparkan adalah betul dan murah, tetapi ia tidak akan mengemas kini komponen React sewenang-wenangnya yang membaca model semasa render.
