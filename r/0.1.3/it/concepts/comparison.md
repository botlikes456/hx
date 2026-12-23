# Confronto

HX non è un sostituto diretto di una libreria di componenti controllati. La differenza si vede più facilmente su tre livelli: rispetto alle librerie di componenti in generale, rispetto alle librerie React nello specifico e rispetto alle librerie Vue/Angular i cui framework includono già la reattività.

## Differenze rispetto alle librerie di componenti generiche

La maggior parte delle librerie di componenti è un insieme di widget: ogni componente riceve prop e emette eventi, e l'applicazione decide dove vive lo stato e come si muove tra i componenti. HX prende posizione su questo punto — fornisce un livello dati insieme ai componenti e rende il binding parte dell'API del componente.

| Aspetto | Librerie di componenti in generale | HX |
|---------|-------------------------------|----|
| Proprietà dello stato | Responsabilità dell'applicazione; i componenti sono per lo più senza stato | `@hxbl/data` fa parte della stessa famiglia di pacchetti dei componenti |
| Binding dei dati | Prop ed eventi; il two-way binding resta all'app o a una libreria di form | `$model` + `$field` direttamente sul componente |
| Sincronizzazione tra componenti | L'app passa i dati verso il basso o introduce uno store condiviso | Il modello emette eventi di cambiamento a livello di percorso; ogni componente iscritto a quel percorso si aggiorna |
| Stile | Variabile: CSS/SCSS, nomi di classe, CSS-in-JS | Attributi `data-hx-*` e proprietà personalizzate CSS in un cascade layer |
| Runtime aggiuntivo | Spesso un runtime di stile e/o una libreria di form | Nessun runtime CSS-in-JS, nessuna libreria di form |
| Grado di opinione | Di solito lascia scegliere la gestione dello stato | Prescrive il modello e lo stile del binding |

La sincronizzazione tra componenti non è una funzionalità separata sovrapposta al binding; scaturisce dal sistema di eventi del modello. Una scrittura attraverso il proxy emette un evento di cambiamento con il percorso, il vecchio valore e il nuovo valore. Ogni componente iscritto a quel percorso — o a un percorso con jolly corrispondente — riceve l'evento e si aggiorna, ovunque si trovi nell'albero React:

```tsx
const model = reactive({user: {name: 'Ada'}});

<HxInput $model={model} $field="user.name"/>   // writes through the proxy
<HxLabel $model={model} $field="user.name"/>   // subscribed with ERO.on
<HxButton
    $model={model}
    text="Save"
    $disabled={{on: 'user.name', handle: (_event, m) => m.user.name === '', default: m => m.user.name === ''}}
/>
```

Non sono coinvolti context condivisi, event bus o ri-render del padre. È proprio il pezzo che una libreria di componenti generica lascia all'applicazione: definisce dove viene memorizzato un valore, ma non come il resto della UI viene a conoscenza del cambiamento.

La conseguenza è una libreria più ristretta e più prescrittiva. Controlli, etichette, tabelle e selettori restano coerenti gratis, ma l'applicazione adotta il sistema di modelli invece di inserire HX in un contenitore di stato arbitrario.

## Differenze rispetto alle librerie di componenti React

Le librerie di componenti React di solito seguono la convenzione dei componenti controllati: un componente riceve `value` e chiama `onChange`, e l'applicazione memorizza il valore nello stato di React o in uno store. HX sostituisce quel contratto con un modello proxy mutabile.

| Aspetto | Tipiche librerie di componenti React | HX |
|---------|-----------------------------------|----|
| Valore del campo | `value` + `onChange` per campo | `$model` + `$field`; il componente legge e scrive il modello |
| Proprietà dello stato | Sollevata nello stato di React, spesso duplicata in una libreria di form e in una cache del server | Un oggetto reattivo; ogni componente collegato lo condivide |
| Aggiornamenti | Una scrittura di stato ri-renderizza il sottoalbero del componente proprietario | Sottoscrizioni a livello di percorso; si aggiornano solo i componenti collegati al percorso modificato |
| Campi correlati | I gestori leggono e aggiornano altre porzioni di stato | Qualunque componente può leggere qualunque percorso in qualsiasi momento |
| Form | Si aggiungono comunemente Formik, React Hook Form o gestori scritti a mano | `HxWithCheck` e le API del form-context sono integrate |
| Stile | Sono comuni CSS-in-JS o nomi di classe generati | Attributi `data-hx-*` e proprietà personalizzate CSS |
| Accoppiamento | Il pacchetto UI è indipendente da qualsiasi libreria di stato | I componenti sono progettati attorno a `@hxbl/data` |

Il modello di render di React non cambia: il modello non è stato di React e React non lo traccia automaticamente. I componenti si iscrivono ai percorsi che usano con `ERO.on` e si aggiornano quando quei percorsi cambiano. Il modello mentale React più vicino è lo store mutabile di una libreria di form — ma lo stesso modello alimenta anche tabelle, selettori, pannelli ed etichette semplici, non solo l'invio del form.

## Differenze rispetto alle librerie Vue e Angular

Vue e Angular forniscono già la reattività a livello di framework, e le loro librerie di componenti vi si basano. HX porta un'idea comparabile in React, ma come modello esplicito e indirizzato per percorso, anziché come parte implicita del sistema di render.

| Aspetto | Librerie di componenti Vue / Angular | HX |
|---------|-----------------------------------|----|
| Fonte della reattività | Vue: `reactive()` / `ref()`; Angular: observable RxJS, form control e signal | Un modello proxy da `@hxbl/data` con eventi di cambiamento basati sul percorso |
| Sintassi di binding | Vue: `v-model`; Angular: `[(ngModel)]` o `formControlName` | `$model` + `$field` con un percorso come stringa |
| Tracciamento degli aggiornamenti | Vue traccia le dipendenze durante il render; Angular usa change detection, observable o signal | I componenti si iscrivono esplicitamente ai percorsi con `ERO.on`; lo stato di React non è coinvolto |
| Validazione | Moduli form del framework o validatori di terze parti | `HxWithCheck` e le API del form-context, separati dal modello |
| Accoppiamento al framework | Legato al runtime del framework (compilatore di template, DI, change detection) | Il livello dati è indipendente dal framework; i componenti sono solo React |

Uno sviluppatore Vue riconoscerà il modello basato su proxy, ma HX non traccia automaticamente le dipendenze durante il render: un componente deve iscriversi ai percorsi che visualizza. Uno sviluppatore Angular proveniente da Reactive Forms riconoscerà i percorsi espliciti e la separazione tra modello e validazione, ma non c'è nessun oggetto `FormGroup`, pipeline di observable o dependency injection da imparare.

Il filo conduttore: Vue e Angular rendono la reattività una primitiva del framework; HX la impacchetta come livello dati esplicito a cui i componenti React aderiscono, un percorso alla volta.
