# @hxbl/data

Gestione reattiva dei dati basata su proxy per TypeScript. Zero dipendenze, tree-shakeable, piena sicurezza dei tipi.

## Caratteristiche principali

- **Reattività annidata** — oggetti e array vengono automaticamente avvolti in proxy
- **Tracciamento delle modifiche per percorso** — iscriviti ai cambiamenti a qualsiasi profondità con percorsi a notazione puntata
- **Ascolto con jolly** — intercetta tutti i cambiamenti (`*`), un sottoalbero (`user.*`) o qualsiasi singolo segmento (`items.*.name`)
- **Navigazione gerarchica** — risali e scendi nell'albero reattivo: genitore, radice, risoluzione del percorso
- **Revoca** — estrae gli oggetti reattivi riportandoli a JavaScript semplice
- **Utilità di percorso tipizzate** — `get`/`set` profondi e sicuri con inferenza completa dei tipi

## Installazione

```bash
pnpm add @hxbl/data
```

## Esempio rapido

```ts
import { reactive, ERO } from '@hxbl/data';

// Create a reactive root
const state = reactive({
  user: {
    name: 'John',
    address: { city: 'New York' }
  },
  count: 0
});

// Watch changes
ERO.on(state, 'user.name', (event) => {
  console.log(`Name: ${event.oldValue} → ${event.newValue}`);
});

ERO.on(state, '*', (event) => {
  console.log(`[${event.pathToRoot}] changed`);
});

// Modifications trigger listeners automatically
state.user.name = 'Jane';
state.count = 1;
state.user.address.city = 'Boston';
```

## Mappa dell'API

| Categoria | API | Descrizione |
|----------|-----|-------------|
| Creazione | `reactive()` | Crea un oggetto radice reattivo (gli array devono essere annidati, non radici) |
| Ascolto | `ERO.on()` | Iscriviti ai cambiamenti |
| | `ERO.off()` | Annulla l'iscrizione |
| | `ERO.emit()` | Emette manualmente un evento di cambiamento |
| | `ERO.changeEventOf()` | Costruisce un evento di cambiamento senza emetterlo |
| Ispezione | `ERO.isReactiveRoot()` | Verifica se un oggetto è una radice reattiva |
| | `ERO.isReactiveObject()` | Verifica se un oggetto è reattivo |
| Navigazione | `ERO.rootOf()` | Ottiene la radice da qualsiasi oggetto annidato |
| | `ERO.parentOf()` | Ottiene il genitore |
| | `ERO.pathOf()` | Risolve un percorso da/verso qualsiasi nodo |
| | `ERO.pathToRoot()` | Ottiene il percorso assoluto dalla radice |
| | `ERO.pathToParent()` | Ottiene il segmento di percorso dal genitore |
| | `ERO.loosePathOf()` | Come `pathOf`, ma restituisce `undefined` per input null |
| Accesso ai valori | `ERO.getValue()` | Legge il valore a un percorso (semplice o reattivo) |
| | `ERO.setValue()` | Imposta il valore a un percorso (genera eventi) |
| | `ERO.setValueSilent()` | Imposta il valore senza eventi |
| Revoca | `ERO.revoke()` | Estrae reattivo → oggetto semplice |
| Utilità | `ERO.fake()` | Crea un oggetto reattivo fittizio |
| | `get()` / `set()` | Attraversamento dei percorsi di basso livello |
| | `parsePath()` | Analizza `"a.b.[0].c"` in segmenti |
| | `EventEmitter` | Pub/sub autonomo |
