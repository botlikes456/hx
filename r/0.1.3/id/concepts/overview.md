# Mengapa Data Reaktif

Komponen HX tidak mengikuti pola komponen terkontrol. Kontrol formulir tidak dikendalikan oleh prop `value` ditambah callback `onChange`; kontrol tersebut mengikat langsung ke model berbasis proxy yang dapat diubah dari [`@hxbl/data`](/data/overview). Model adalah satu-satunya sumber kebenaran, yang dibagi oleh setiap komponen yang menunjuk padanya.

Inilah perbedaan arsitektur utama antara HX dan sebagian besar pustaka komponen React, dan inilah yang membentuk cara aplikasi yang menggunakan HX ditulis.

## Dasar Komponen Terkontrol

Pada pustaka komponen terkontrol, aplikasi memiliki state formulir di dalam state React. Setiap field membutuhkan nilai dan handler perubahan, dan field yang saling terkait membutuhkan handler yang membaca dan memperbarui satu sama lain:

```tsx
const [user, setUser] = useState({name: '', email: ''});

<Input
  value={user.name}
  onChange={event => setUser({...user, name: event.target.value})}
/>
<Input
  value={user.email}
  onChange={event => setUser({...user, email: event.target.value})}
/>
```

Data yang sama sering harus diangkat ke induknya, diturunkan kembali, disalin ke pustaka formulir, dan dijaga tetap sinkron dengan cache server. Setiap salinan adalah tempat lain di mana nilainya dapat melenceng.

## Alternatif Reaktif

Dengan HX, aplikasi memiliki objek reaktif. Komponen membaca dan menulisnya berdasarkan path:

```tsx
import {reactive} from '@hxbl/data';

const user = reactive({name: '', email: ''});

<HxInput $model={user} $field="name"/>
<HxInput $model={user} $field="email"/>
<HxLabel $model={user} $field="name"/>
```

Tidak ada handler perubahan yang perlu ditulis, tidak ada spread objek pada setiap ketikan, dan tidak ada salinan kedua dari nilai field. Mengetik di salah satu input memperbarui model; apa pun yang terikat ke path yang sama akan melihat nilai baru tersebut. Logika bisnis dapat membaca `user.name` secara langsung, kapan saja, tanpa meminta state terkini kepada React.

Trade-off ini disengaja: model hidup di luar siklus render React. Memutasinya tidak dengan sendirinya me-render ulang pohon — komponen berlangganan ke path yang mereka pedulikan, seperti dijelaskan di [Pengikatan Model](/concepts/model-binding).
