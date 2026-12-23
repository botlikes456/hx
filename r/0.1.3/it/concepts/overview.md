# Perché dati reattivi

I componenti HX non seguono il pattern dei componenti controllati. Un controllo di form non è pilotato da una prop `value` più una callback `onChange`; si collega direttamente a un modello mutabile basato su proxy di [`@hxbl/data`](/data/overview). Il modello è l'unica fonte di verità, condivisa da ogni componente che vi punta.

Questa è la principale differenza architetturale tra HX e la maggior parte delle librerie di componenti React, e determina il modo in cui vengono scritte le applicazioni che usano HX.

## Il riferimento dei componenti controllati

Con una libreria di componenti controllati, l'applicazione gestisce lo stato del form nello stato di React. Ogni campo richiede un valore e un gestore di cambiamento, e i campi correlati richiedono gestori che leggono e aggiornano gli uni gli altri:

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

Gli stessi dati devono spesso essere sollevati in un componente padre, passati di nuovo verso il basso, copiati in una libreria di form e mantenuti sincronizzati con una cache del server. Ogni copia è un altro punto in cui il valore può divergere.

## L'alternativa reattiva

Con HX, l'applicazione possiede un oggetto reattivo. I componenti lo leggono e lo scrivono tramite percorso:

```tsx
import {reactive} from '@hxbl/data';

const user = reactive({name: '', email: ''});

<HxInput $model={user} $field="name"/>
<HxInput $model={user} $field="email"/>
<HxLabel $model={user} $field="name"/>
```

Non c'è nessun gestore di cambiamento da scrivere, nessuno spread dell'oggetto a ogni battuta di tasto e nessuna seconda copia dei valori dei campi. Digitare in uno dei due input aggiorna il modello; qualunque altro elemento collegato allo stesso percorso vede il nuovo valore. La logica di business può leggere `user.name` direttamente, in qualsiasi momento, senza chiedere a React lo stato corrente.

Il compromesso è intenzionale: il modello vive fuori dal ciclo di render di React. Modificarlo non ri-renderizza l'albero di per sé — i componenti si iscrivono ai percorsi che a loro interessano, come descritto in [Binding del modello](/concepts/model-binding).
