# Waarom reactieve data

HX-componenten volgen het patroon van gecontroleerde componenten niet. Een formulierbesturingselement wordt niet aangestuurd door een `value`-prop plus een `onChange`-callback; het bindt direct aan een muteerbaar, proxy-gebaseerd model uit [`@hxbl/data`](/data/overview). Het model is de enige bron van waarheid, gedeeld door elke component die ernaar wijst.

Dit is het belangrijkste architectuurverschil tussen HX en de meeste React-componentbibliotheken, en het bepaalt hoe applicaties die HX gebruiken worden geschreven.

## De baseline met gecontroleerde componenten

Met een bibliotheek van gecontroleerde componenten bezit de applicatie de formulierstate in React-state. Elk veld heeft een waarde en een change-handler nodig, en gerelateerde velden hebben handlers nodig die elkaar lezen en bijwerken:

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

Dezelfde data moet vaak naar een parent worden getild, weer worden doorgegeven, naar een formulierbibliotheek worden gekopieerd en in sync gehouden met een servercache. Elke kopie is nog een plek waar de waarde kan afwijken.

## Het reactieve alternatief

Met HX bezit de applicatie een reactief object. Componenten lezen en schrijven het op pad:

```tsx
import {reactive} from '@hxbl/data';

const user = reactive({name: '', email: ''});

<HxInput $model={user} $field="name"/>
<HxInput $model={user} $field="email"/>
<HxLabel $model={user} $field="name"/>
```

Er is geen change-handler om te schrijven, geen object-spread bij elke toetsaanslag en geen tweede kopie van de veldwaarden. Typen in een van beide invoervelden werkt het model bij; al het andere dat aan hetzelfde pad is gebonden, ziet de nieuwe waarde. Bedrijfslogica kan `user.name` direct lezen, op elk moment, zonder React om de huidige state te vragen.

De afweging is opzettelijk: het model leeft buiten de rendercyclus van React. Het muteren rendert de boom niet vanzelf opnieuw — componenten abonneren zich op de paden die ze belangrijk vinden, zoals beschreven in [Modelbinding](/concepts/model-binding).
