# Aplikasi yang Direkomendasikan

## Cocok Digunakan

HX ditujukan untuk aplikasi yang formulir dan datanya merupakan inti produk:

- **Alat internal perusahaan dan konsol admin** — layar CRUD, alur persetujuan, konfigurasi back office.
- **Aplikasi yang padat formulir** — formulir panjang, kumpulan field dinamis, dan wizard bertahap di mana banyak kontrol membaca dan menulis ke satu model.
- **Ruang kerja yang padat data** — tabel, filter, panel detail, dan editor atas objek yang sama; pengikatan menghindari penyalinan baris antar komponen.
- **Koordinasi antar komponen** — pemilih di satu panel memperbarui ringkasan di panel lain, atau tabel menyegarkan diri dari model formulir, tanpa mengangkat state ke induk bersama.
- **Bundle yang sensitif terhadap dependensi** — aplikasi yang tidak dapat menanggung runtime CSS-in-JS atau pustaka formulir di atas React.

## Kurang Cocok

- **Halaman statis yang sangat kecil** di mana beberapa input terkontrol lebih sederhana daripada mengadopsi lapisan data.
- **Arsitektur yang berkomitmen menjadikan state React sebagai satu-satunya sumber kebenaran** (misalnya, store Redux immutable dengan kebutuhan time-travel). HX tetap dapat merender data semacam itu, tetapi mempertahankan model reaktif sebagai sumber kebenaran kedua justru meniadakan tujuannya.
