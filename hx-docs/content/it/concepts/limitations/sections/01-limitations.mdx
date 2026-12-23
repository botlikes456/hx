# Limitazioni

Il binding reattivo è volutamente piccolo: sposta valori, non sostituisce lo stato di React né un sistema di validazione. Questi sono i vincoli attorno a cui progettare.

## Vincoli del modello

- **La radice deve essere un oggetto.** `reactive([])` genera un errore; avvolgi gli array in un oggetto (`reactive({items: []})`).
- **`.` e `*` sono caratteri riservati nei percorsi.** Una proprietà il cui nome contiene `.` viene divisa in segmenti, e una proprietà chiamata `*` viene trattata come jolly, quindi nessuna delle due può essere indirizzata letteralmente.
- **Modifica attraverso il proxy.** `ERO.revoke()` restituisce l'oggetto semplice sottostante; le modifiche a quell'oggetto non emettono eventi. Lo stesso vale per qualsiasi copia scollegata.
- **I percorsi lunghi sono stringhe.** I percorsi non vengono verificati in base al tipo del modello a runtime. Leggere un percorso con un refuso restituisce `undefined`; scriverlo materializza il percorso fornito, quindi un refuso può creare una struttura indesiderata invece di fallire.

## Scritture silenziose

`ERO.setValueSilent()` usa `mute-all` per impostazione predefinita: la scrittura viene applicata ma non viene emesso alcun evento di cambiamento. Passa `'loud'` o `'mute-leaf'` quando alcuni listener devono comunque essere eseguiti. I componenti di input usano la forma silenziosa per la digitazione con debounce, quindi la logica di binding non deve presupporre che ogni battuta di tasto produca un evento.

## Integrazione con React

- **Non rispecchiare il modello nello stato di React.** Mantenere una copia `useState` degli stessi dati ricrea il problema di sincronizzazione che il modello esiste per evitare. Usa lo stato di React per questioni solo di UI (`open`, `hovered`, bozze locali) e il modello reattivo per i dati di business.
- **Il modello non è un motore di validazione.** Il binding fornisce propagazione dei valori, non regole. Usa [`HxWithCheck`](/components/with-check) e le API del form-context per la validazione.
- **Le mutazioni non sono richieste di render.** Un componente viene ri-renderizzato quando cambia un percorso a cui è iscritto. Scrivere su un percorso che nessuno visualizza è corretto ed economico, ma non aggiornerà componenti React arbitrari che leggono il modello durante il render.
