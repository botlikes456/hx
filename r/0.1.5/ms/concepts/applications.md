# Aplikasi Disyorkan

## Padanan Baik

HX disasarkan untuk aplikasi di mana borang dan data adalah produknya:

- **Alat dalaman perusahaan dan konsol pentadbir** — skrin CRUD, aliran kelulusan, konfigurasi pejabat belakang.
- **Aplikasi berat borang** — borang panjang, set medan dinamik, dan wizard berbilang langkah di mana banyak kawalan membaca dan menulis satu model.
- **Ruang kerja padat data** — jadual, penapis, panel butiran dan penyunting atas objek yang sama; pengikatan mengelakkan penyalinan baris antara komponen.
- **Penyelarasan merentas komponen** — pemilih dalam satu panel mengemas kini ringkasan dalam panel lain, atau jadual menyegar semula daripada model borang, tanpa mengangkat keadaan ke induk bersama.
- **Bundel sensitif kebergantungan** — aplikasi yang tidak mampu menanggung masa jalan CSS-in-JS atau pustaka borang di atas React.

## Padanan Lemah

- **Halaman statik kecil** di mana beberapa input terkawal lebih mudah daripada mengamalkan lapisan data.
- **Seni bina yang komited kepada keadaan React sebagai satu-satunya sumber kebenaran** (contohnya, stor Redux tidak berubah dengan keperluan perjalanan masa). HX masih boleh memaparkan data sedemikian, tetapi mengekalkan model reaktif sebagai sumber kebenaran kedua menewaskan tujuannya.
