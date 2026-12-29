# Mengapa Data Reaktif

Komponen HX tidak mengikut corak komponen terkawal. Kawalan borang tidak dipacu oleh prop `value` campur panggilan balik `onChange`; ia mengikat terus kepada model bolehubah berasaskan proksi daripada [`@hxbl/data`](/data/overview). Model ialah satu-satunya sumber kebenaran, dikongsi oleh setiap komponen yang menunjuk kepadanya.

Ini ialah perbezaan seni bina utama antara HX dan kebanyakan pustaka komponen React, dan ia membentuk cara aplikasi yang menggunakan HX ditulis.

## Garis Dasar Komponen Terkawal

Dengan pustaka komponen terkawal, aplikasi memiliki keadaan borang dalam keadaan React. Setiap medan memerlukan nilai dan pengendali perubahan, dan medan berkaitan memerlukan pengendali yang membaca dan mengemas kini satu sama lain:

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

Data yang sama sering perlu diangkat ke induk, dihantar ke bawah semula, disalin ke pustaka borang, dan diselaraskan dengan cache pelayan. Setiap salinan ialah tempat lain di mana nilai boleh tersasar.

## Alternatif Reaktif

Dengan HX, aplikasi memiliki objek reaktif. Komponen membaca dan menulisnya mengikut laluan:

```tsx
import {reactive} from '@hxbl/data';

const user = reactive({name: '', email: ''});

<HxInput $model={user} $field="name"/>
<HxInput $model={user} $field="email"/>
<HxLabel $model={user} $field="name"/>
```

Tiada pengendali perubahan untuk ditulis, tiada penyebaran objek pada setiap ketukan kekunci, dan tiada salinan kedua bagi nilai medan. Menaip dalam mana-mana input mengemas kini model; apa-apa sahaja yang terikat pada laluan yang sama melihat nilai baharu. Logik perniagaan boleh membaca `user.name` secara langsung, pada bila-bila masa, tanpa meminta keadaan semasa daripada React.

Pertukaran itu disengajakan: model hidup di luar kitaran render React. Mengubahnya tidak merender semula pokok dengan sendirinya — komponen melanggan laluan yang mereka pedulikan, seperti yang diterangkan dalam [Pengikatan Model](/concepts/model-binding).
