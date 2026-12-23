# Upload

## Basisgebruik

Bestandsupload met meerdere weergavevarianten, voortgangsregistratie en afbeeldingsvoorbeeld.

In RTL-richting spiegelt het volledige schermvoorbeeld van de galerij: de overgang van backdrop naar thumbnail en het centreren van de onderste actiebalk volgen de inline-start-rand van de triggertumbnail.

`HxWithCheckUpload` voegt validatie toe (zie [WithCheck](/components/with-check)).

## Uploadcontract

`upload` ontvangt de browser-`File`-objecten en moet oplossen naar één `HxUploadingFile` per bestand. Het uploadt zelf niets; de component roept elke teruggegeven `upload`-callback aan.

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

| Prop | Type | Standaard | Beschrijving |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Reactief model |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Pad naar een modelfeld |
| `color` | `HxColor` | `'primary'` | Themakleur voor knoppen en markeringen |
| `variant` | `HxButtonVariant \| 'dnd' \| 'gallery'` | `'solid'` | Weergavevariant (`solid`, `outline`, `ghost`, `link`, `dnd`, `gallery`) |
| `maxFileCount` | `number` | `Infinity` | Maximaal aantal bestanden. `1` = modus voor één bestand; `<= 0` wordt `Infinity` |
| `maxFileSize` | `number` | `Infinity` | Maximale bestandsgrootte in bytes, per bestand gecontroleerd; `<= 0` wordt `Infinity` |
| `accept` | `string \| string[]` | — | MIME-typen (`'image/*'`) of extensies (`['.pdf', '.docx']`) |
| `capture` | `boolean \| 'environment' \| 'user'` | — | Opnamemodus van de camera op mobiel |
| `read` | `($model, $field, value, context) => HxUploadFile[]` | — | Aangepaste lezer voor het model |
| `write` | `($model, $field, data, context) => void` | — | Aangepaste schrijver voor het model |
| `upload` | `(files: File[], $model, context) => Promise<HxUploadingFile[]>` | **Vereist** | Bouwt de uploadhandlers per bestand. De teruggegeven promise mag niet worden geweigerd |
| `download` | `(file, $model, context) => Promise<void>` | **Vereist** | Voert de download zelf uit |
| `preview` | `(file, $model, context) => Promise<Uint8Array \| undefined>` | — | Volledige afbeeldingsbytes (galerijmodus) |
| `thumbnail` | `(file, $model, context) => Promise<Uint8Array \| undefined>` | — | Thumbnailbytes (galerijmodus); valt terug op `preview` |
| `buttonUploadKey` | `ReactNode` | `'~HxCommon.ButtonUpload'` | Triggerlabel voor knopvarianten |
| `galleryUploadKey` | `ReactNode` | `'~HxCommon.GalleryUpload'` | Triggerlabel voor galerijmodus |
| `dndUploadKey` | `ReactNode` | `'~HxCommon.DndUpload'` | Triggerlabel voor DnD-modus |
| `dndDescKey` | `ReactNode` | — | Beschrijvingstekst voor DnD-modus |

`upload` en `download` zijn beide vereist.

## Bestandstypen

### HxUploadFile

```ts
interface HxUploadFile {
  name: string;
  size?: number;   // bytes, copy it from the browser File.size
  mimeType?: string;
}
```

`size` is wat de `maxFileSize`-controle leest. Als de `upload`-implementatie het weglaat, wordt dat bestand als niet-gemeten behandeld en wordt het toch geüpload, ongeacht `maxFileSize`.

### HxUploadingFile

```ts
interface HxUploadingFile {
  details: HxUploadFile & {bytes?: Uint8Array};  // required
  upload: (callback: (percentage: number) => void) => Promise<HxUploadFile | string>;
  percentageSupport?: boolean;
  abort?: AbortController;
}
```

- `upload` lost op met de geüploade details, of met een niet-lege string om een aangepaste fout per bestand te tonen. De strings `'over-max-size'`, `'not-acceptable'` en `'error'` zijn gereserveerd: ze worden gekoppeld aan de ingebouwde i18n-berichten in plaats van letterlijk weergegeven. Een **geweigerde** promise wordt opgevangen en getoond als het algemene `'error'`-bericht; weiger niet om een domeinfout te melden.
- `percentageSupport` moet `true` zijn zodat de voortgangscallback (en de voortgangsbalk) actief is. Anders is de callback een no-op en wordt er geen balk gerenderd.
- `abort` wordt afgebroken wanneer de gebruiker een nog lopend bestand verwijdert, en wanneer een upload voor één bestand wordt vervangen door een nieuwe selectie.

### HxUploadedFile

```ts
interface HxUploadedFile {
  details: HxUploadFile;
}
```

#### Bestandsdetails vervangen na upload

De `upload`-functie per bestand bezit de `HxUploadingFile` waartoe deze behoort, dus mag `file.details` herschrijven terwijl het verzoek loopt. Wat `file.details` aanwijst wanneer de upload slaagt, wordt in het model geschreven:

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

Het bestaande `details`-object ter plaatse wijzigen werkt ook; door een nieuw object toe te wijzen blijven de details van vóór de upload intact voor code die een verwijzing ernaar heeft.

## Bestandsgroottevalidatie

`maxFileSize` wordt per bestand afgedwongen, na selectie:

- Elk geselecteerd bestand komt in de lijst, ook bestanden die te groot zijn. Te grote bestanden worden niet uitgefilterd.
- Een te groot bestand start nooit met uploaden. Het wordt gerenderd met het bericht `fileOverMaxSizeKey` in plaats van een voortgangsbalk, naast de knoppen voor opnieuw proberen en verwijderen; de knop voor opnieuw proberen voert dezelfde controle opnieuw uit.
- Dezelfde controle geldt voor de eerste upload en voor een nieuwe poging.
- In de modus voor één bestand wordt het vorige bestand gewist zodra een nieuw wordt geselecteerd (een lopende upload wordt afgebroken), dus een te grote vervanging selecteren laat een leeg model achter met één item met fout in de lijst.
- Als de selectie `maxFileCount` overschrijdt, wordt de **hele selectie afgewezen** (niets wordt toegevoegd) met `filesOverMaxCountKey`; bestaande bestanden blijven staan.
- Als de promise van de prop `upload` zelf wordt geweigerd (een leesfout), wordt de hele selectie gewist en wordt de algemene fout `fileReadErrorKey` gemeld.

## Varianten

| Variant | Trigger |
|---------|---------|
| `solid` / `outline` / `ghost` / `link` | Knop — opent de native bestandskiezer |
| `dnd` | Sleep-en-neerzet-zone met terugval naar de bestandskiezer |
| `gallery` | Raster met afbeeldingsthumbnails met een portaal voor volledig schermvoorbeeld (zoomen, downloaden, sluiten met geanimeerde backdrop) |

De galerijmodus vereist een `accept` voor afbeeldingen; zonder deze logt `useAcceptCheck` een consolewaarschuwing/-tabel. Ondersteunde afbeeldingsformaten worden gedetecteerd via magic bytes: JPEG, PNG, GIF, WEBP, BMP, APNG, AVIF.

## Exports

Naast `HxUpload` en `HxWithCheckUpload` exporteert de barrel `configHxUpload`, het type `HxUploadSettings` en de props-/bestandstypen. De interne item-/triggercomponenten (`UploadButton`, `UploadDnd`, `UploadGallery`, `UploadItemGallery`, `UploadItemList`, `UploadItemGalleryPreview`, `UploadError`) zijn niet openbaar.

## Native DOM-events

Bestandsinvoer, dropzone en galerijelementen geven standaard DOM-events door, maar de primaire interactie verloopt via de callbacks: `upload`, `download`, `preview`, `thumbnail`. DnD-events worden intern afgehandeld.

## Globale configuratie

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

## Slepen en neerzetten

## Met validatie

Validatie wordt uitgevoerd bij wijziging. Upload een bestand en verwijder het vervolgens.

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
