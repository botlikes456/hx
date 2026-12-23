# Upload

## Utilizzo base

Caricamento di file con più varianti di visualizzazione, tracciamento dell'avanzamento e anteprima delle immagini.

In direzione RTL, l'anteprima a schermo intero della galleria si rispecchia: la transizione dallo sfondo alla miniatura e la centratura della barra di azioni inferiore seguono il bordo inline-start della miniatura trigger.

`HxWithCheckUpload` aggiunge la validazione (vedi [WithCheck](/components/with-check)).

## Contratto di upload

`upload` riceve gli oggetti `File` del browser e deve risolvere in un `HxUploadingFile` per file. Non carica nulla da solo; il componente chiama ogni callback `upload` restituita.

```tsx
// Button-style, single file
<HxUpload
  $model={form} $field="resume"
  maxFileCount={1}
  accept={['.pdf', '.docx']}
  maxFileSize={10 * 1024 * 1024}
  upload={async files => files.map(raw => ({
    details: {name: raw.name, size: raw.size},
    percentageSupport: true,
    upload: async onProgress => api.upload(raw, onProgress)
  }))}
  download={async (file) => downloadFile(file)}
/>

// Drag-and-drop zone
<HxUpload
  $model={form} $field="docs"
  variant="dnd"
  upload={uploadFn}
  download={downloadFn}
  dndUploadKey="Drop files here"
  dndDescKey="Max 10MB per file"
/>

// Image gallery with preview
<HxUpload
  $model={form} $field="photos"
  variant="gallery"
  accept="image/*"
  maxFileCount={5}
  upload={uploadFn}
  download={downloadFn}
  preview={async (file) => fetchFullImage(file)}
  thumbnail={async (file) => fetchThumbnail(file)}
/>

// Camera capture on mobile
<HxUpload
  $model={form} $field="idPhoto"
  maxFileCount={1}
  capture="environment"
  accept="image/*"
  upload={uploadFn}
  download={downloadFn}
/>
```

## Props

| Prop | Tipo | Predefinito | Descrizione |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modello reattivo |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Percorso del campo del modello |
| `color` | `HxColor` | `'primary'` | Colore del tema per bottoni ed evidenziazioni |
| `variant` | `HxButtonVariant \| 'dnd' \| 'gallery'` | `'solid'` | Variante di visualizzazione (`solid`, `outline`, `ghost`, `link`, `dnd`, `gallery`) |
| `maxFileCount` | `number` | `Infinity` | Numero massimo di file. `1` = modalità file singolo; `<= 0` diventa `Infinity` |
| `maxFileSize` | `number` | `Infinity` | Dimensione massima del file in byte, verificata per file; `<= 0` diventa `Infinity` |
| `accept` | `string \| string[]` | — | Tipi MIME (`'image/*'`) o estensioni (`['.pdf', '.docx']`) |
| `capture` | `boolean \| 'environment' \| 'user'` | — | Modalità di acquisizione da fotocamera su mobile |
| `read` | `($model, $field, value, context) => HxUploadFile[]` | — | Lettore personalizzato del modello |
| `write` | `($model, $field, data, context) => void` | — | Scrittore personalizzato del modello |
| `upload` | `(files: File[], $model, context) => Promise<HxUploadingFile[]>` | **obbligatorio** | Costruisce i gestori di upload per file. La promise restituita non deve rifiutare |
| `download` | `(file, $model, context) => Promise<void>` | **obbligatorio** | Esegue il download stesso |
| `preview` | `(file, $model, context) => Promise<Uint8Array \| undefined>` | — | Byte dell'immagine completa (modalità gallery) |
| `thumbnail` | `(file, $model, context) => Promise<Uint8Array \| undefined>` | — | Byte della miniatura (modalità gallery); ripiega su `preview` |
| `buttonUploadKey` | `ReactNode` | `'~HxCommon.ButtonUpload'` | Etichetta del trigger per le varianti bottone |
| `galleryUploadKey` | `ReactNode` | `'~HxCommon.GalleryUpload'` | Etichetta del trigger per la modalità gallery |
| `dndUploadKey` | `ReactNode` | `'~HxCommon.DndUpload'` | Etichetta del trigger per la modalità DnD |
| `dndDescKey` | `ReactNode` | — | Testo descrittivo per la modalità DnD |

`upload` e `download` sono entrambi obbligatori.

## Tipi di file

### HxUploadFile

```ts
interface HxUploadFile {
  name: string;
  size?: number;   // bytes, copy it from the browser File.size
  mimeType?: string;
}
```

`size` è ciò che legge il controllo `maxFileSize`. Se l'implementazione di `upload` lo omette, quel file viene trattato come non misurato e viene caricato indipendentemente da `maxFileSize`.

### HxUploadingFile

```ts
interface HxUploadingFile {
  details: HxUploadFile & {bytes?: Uint8Array};  // required
  upload: (callback: (percentage: number) => void) => Promise<HxUploadFile | string>;
  percentageSupport?: boolean;
  abort?: AbortController;
}
```

- `upload` si risolve con i dettagli caricati, o con una stringa non vuota per mostrare un errore personalizzato per file. Le stringhe `'over-max-size'`, `'not-acceptable'` e `'error'` sono riservate: sono mappate sui messaggi i18n integrati invece di essere visualizzate letteralmente. Una promise **rifiutata** viene catturata e mostrata come messaggio generico `'error'`; non rifiutare per segnalare un errore di dominio.
- `percentageSupport` deve essere `true` perché la callback di avanzamento (e la barra di avanzamento) siano attive. Altrimenti la callback è un no-op e nessuna barra viene renderizzata.
- `abort` viene annullato quando l'utente elimina un file in corso e quando un upload di file singolo viene sostituito da una nuova selezione.

### HxUploadedFile

```ts
interface HxUploadedFile {
  details: HxUploadFile;
}
```

#### Sostituzione dei dettagli del file dopo l'upload

La funzione `upload` per file possiede l'`HxUploadingFile` a cui appartiene, quindi può riscrivere `file.details` mentre la richiesta è in corso. Qualsiasi cosa punti `file.details` quando l'upload riesce è ciò che viene scritto nel modello:

```tsx
upload={async files => files.map(raw => {
  const uploading: HxUploadingFile = {
    details: {name: raw.name, size: raw.size},
    upload: async () => {
      const saved = await api.save(raw);
      // replace the local details with what the server returned
      uploading.details = {name: saved.name, size: saved.size, mimeType: saved.mimeType};
      return saved;
    }
  };
  return uploading;
})}
```

Anche modificare sul posto l'oggetto `details` esistente funziona; assegnare un nuovo oggetto mantiene intatti i dettagli pre-upload per il codice che ne conserva un riferimento.

## Validazione della dimensione del file

`maxFileSize` viene applicato per file, dopo la selezione:

- Ogni file selezionato entra nell'elenco, inclusi quelli troppo grandi. I file troppo grandi non vengono filtrati.
- Un file troppo grande non inizia mai l'upload. Viene renderizzato con il messaggio `fileOverMaxSizeKey` invece di una barra di avanzamento, accanto ai bottoni retry ed elimina; il bottone retry riesegue lo stesso controllo.
- Lo stesso controllo viene eseguito per l'upload iniziale e per un retry.
- In modalità file singolo il file precedente viene rimosso appena se ne seleziona uno nuovo (un upload in corso viene annullato), quindi selezionare un sostituto troppo grande lascia un modello vuoto con un elemento in errore nell'elenco.
- Se la selezione supera `maxFileCount`, l'**intera selezione viene rifiutata** (non viene aggiunto nulla) con `filesOverMaxCountKey`; i file esistenti restano.
- Se la promise della prop `upload` stessa rifiuta (un errore di lettura), l'intera selezione viene rimossa e viene sollevato l'errore globale `fileReadErrorKey`.

## Varianti

| Variante | Trigger |
|---------|---------|
| `solid` / `outline` / `ghost` / `link` | Bottone — apre il selettore nativo di file |
| `dnd` | Zona drag-and-drop con fallback al selettore di file |
| `gallery` | Griglia di miniature con portale di anteprima a schermo intero (zoom, download, chiusura con sfondo animato) |

La modalità gallery richiede un `accept` di immagini; senza di esso `useAcceptCheck` registra un avviso/tabella in console. I formati immagine supportati vengono rilevati dai magic bytes: JPEG, PNG, GIF, WEBP, BMP, APNG, AVIF.

## Export

Oltre a `HxUpload` e `HxWithCheckUpload`, il barrel esporta `configHxUpload`, il tipo `HxUploadSettings` e i tipi di prop/file. I componenti interni di elemento/trigger (`UploadButton`, `UploadDnd`, `UploadGallery`, `UploadItemGallery`, `UploadItemList`, `UploadItemGalleryPreview`, `UploadError`) non sono pubblici.

## Eventi DOM nativi

File input, drop zone e elementi gallery inoltrano gli eventi DOM standard, ma l'interazione principale avviene tramite le callback: `upload`, `download`, `preview`, `thumbnail`. Gli eventi DnD sono gestiti internamente.

## Configurazione globale

```ts
import { configHxUpload } from '@hxbl/components';
configHxUpload({
  color: 'primary',
  variant: 'solid',
  previewZIndex: 1000,  // min 10
  // i18n message keys used by the built-in checks and errors
  filesOverMaxCountKey: '~HxCommon.UploadOverMaxCount',
  fileOverMaxSizeKey: '~HxCommon.UploadOverMaxSize',
  fileNotAcceptableKey: '~HxCommon.UploadNotAcceptable',
  fileReadErrorKey: '~HxCommon.UploadReadFileError',
  fileUploadErrorKey: '~HxCommon.UploadError'
});
```

## Drag and drop

## Con validazione

La validazione viene eseguita al cambiamento. Carica un file, poi rimuovilo.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxUpload} from '@hxbl/components';

const upload = async (files: Array<File>) => files.map(file => ({
	details: {name: file.name, size: file.size},
	percentageSupport: true,
	upload: async (onProgress: (percent: number) => void) => {
		for (let percent = 0; percent <= 100; percent += 20) {
			await new Promise(resolve => setTimeout(resolve, 80));
			onProgress(percent);
		}
		return {name: file.name, size: file.size};
	}
}));
const download = async () => void 0;
const model = ERO.reactive({files: []});

export default () => (
	<HxUpload $model={model} $field="files" variant="dnd" upload={upload} download={download}/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxUpload} from '@hxbl/components';

const upload = async (files: Array<File>) => files.map(file => ({
	details: {name: file.name, size: file.size},
	percentageSupport: true,
	upload: async (onProgress: (percent: number) => void) => {
		for (let percent = 0; percent <= 100; percent += 20) {
			await new Promise(resolve => setTimeout(resolve, 80));
			onProgress(percent);
		}
		return {name: file.name, size: file.size};
	}
}));

const download = async () => void 0;
const model = ERO.reactive({files: []});

export default () => (
	<HxUpload $model={model} $field="files" upload={upload} download={download}/>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckUpload} from '@hxbl/components';

const upload = async (files: Array<File>) => files.map(file => ({
	details: {name: file.name, size: file.size},
	percentageSupport: true,
	upload: async (onProgress: (percent: number) => void) => {
		for (let percent = 0; percent <= 100; percent += 20) {
			await new Promise(resolve => setTimeout(resolve, 80));
			onProgress(percent);
		}
		return {name: file.name, size: file.size};
	}
}));
const download = async () => void 0;
const model = ERO.reactive({files: []});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckUpload
			$model={model}
			$field="files"
			upload={upload}
			download={download}
			$check={{handle: (_event, m) => ((m as {files?: unknown[]}).files?.length ?? 0) > 0 ? void 0 : 'Upload at least one file'}}
		/>
	</div>
);
```
