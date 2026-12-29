# Upload

## Grundlegende Verwendung

Datei-Upload mit mehreren Anzeigevarianten, Fortschrittsverfolgung und Bildvorschau.

In RTL-Richtung wird die Vollbildvorschau der Galerie gespiegelt: Der Übergang vom Backdrop zum Vorschaubild und die Zentrierung der unteren Aktionsleiste folgen dem Inline-Start-Rand des Trigger-Vorschaubilds.

`HxWithCheckUpload` ergänzt die Validierung (siehe [WithCheck](/components/with-check)).

## Upload-Vertrag

`upload` erhält die `File`-Objekte des Browsers und muss pro Datei zu einem `HxUploadingFile` auflösen. Es lädt selbst nichts hoch; die Komponente ruft jeden zurückgegebenen `upload`-Callback auf.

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

| Prop | Typ | Standard | Beschreibung |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Reaktives Modell |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Pfad des Modellfelds |
| `color` | `HxColor` | `'primary'` | Theme-Farbe für Schaltflächen und Hervorhebungen |
| `variant` | `HxButtonVariant \| 'dnd' \| 'gallery'` | `'solid'` | Anzeigevariante (`solid`, `outline`, `ghost`, `link`, `dnd`, `gallery`) |
| `maxFileCount` | `number` | `Infinity` | Maximale Dateianzahl. `1` = Einzeldateimodus; `<= 0` wird zu `Infinity` |
| `maxFileSize` | `number` | `Infinity` | Maximale Dateigröße in Bytes, pro Datei geprüft; `<= 0` wird zu `Infinity` |
| `accept` | `string \| string[]` | — | MIME-Typen (`'image/*'`) oder Erweiterungen (`['.pdf', '.docx']`) |
| `capture` | `boolean \| 'environment' \| 'user'` | — | Kameraufnahmemodus auf Mobilgeräten |
| `read` | `($model, $field, value, context) => HxUploadFile[]` | — | Benutzerdefinierter Modellleser |
| `write` | `($model, $field, data, context) => void` | — | Benutzerdefinierter Modellschreiber |
| `upload` | `(files: File[], $model, context) => Promise<HxUploadingFile[]>` | **erforderlich** | Erstellt die Upload-Handler pro Datei. Das zurückgegebene Promise darf nicht rejecten |
| `download` | `(file, $model, context) => Promise<void>` | **erforderlich** | Führt den Download selbst aus |
| `preview` | `(file, $model, context) => Promise<Uint8Array \| undefined>` | — | Bytes des Vollbilds (Galeriemodus) |
| `thumbnail` | `(file, $model, context) => Promise<Uint8Array \| undefined>` | — | Bytes des Vorschaubilds (Galeriemodus); fällt auf `preview` zurück |
| `buttonUploadKey` | `ReactNode` | `'~HxCommon.ButtonUpload'` | Trigger-Beschriftung für Button-Varianten |
| `galleryUploadKey` | `ReactNode` | `'~HxCommon.GalleryUpload'` | Trigger-Beschriftung für den Galeriemodus |
| `dndUploadKey` | `ReactNode` | `'~HxCommon.DndUpload'` | Trigger-Beschriftung für den DnD-Modus |
| `dndDescKey` | `ReactNode` | — | Beschreibungstext für den DnD-Modus |

`upload` und `download` sind beide erforderlich.

## Dateitypen

### HxUploadFile

```ts
interface HxUploadFile {
  name: string;
  size?: number;   // bytes, copy it from the browser File.size
  mimeType?: string;
}
```

`size` ist der Wert, den die Prüfung von `maxFileSize` liest. Wenn die `upload`-Implementierung ihn weglässt, wird die Datei als ungemessen behandelt und unabhängig von `maxFileSize` hochgeladen.

### HxUploadingFile

```ts
interface HxUploadingFile {
  details: HxUploadFile & {bytes?: Uint8Array};  // required
  upload: (callback: (percentage: number) => void) => Promise<HxUploadFile | string>;
  percentageSupport?: boolean;
  abort?: AbortController;
}
```

- `upload` löst mit den hochgeladenen Details auf oder mit einer nicht-leeren Zeichenfolge, um einen benutzerdefinierten Fehler pro Datei anzuzeigen. Die Zeichenfolgen `'over-max-size'`, `'not-acceptable'` und `'error'` sind reserviert: Sie werden auf die eingebauten i18n-Nachrichten abgebildet, statt wörtlich angezeigt zu werden. Ein **abgelehntes** Promise wird abgefangen und als generische `'error'`-Meldung angezeigt; lehne nicht ab, um einen Domänenfehler zu melden.
- `percentageSupport` muss `true` sein, damit der Fortschritts-Callback (und der Fortschrittsbalken) aktiv ist. Andernfalls ist der Callback wirkungslos und es wird kein Balken gerendert.
- `abort` wird abgebrochen, wenn der Benutzer eine laufende Datei löscht und wenn ein Einzeldatei-Upload durch eine neue Auswahl ersetzt wird.

### HxUploadedFile

```ts
interface HxUploadedFile {
  details: HxUploadFile;
}
```

#### Dateidetails nach dem Upload ersetzen

Die `upload`-Funktion pro Datei besitzt das zugehörige `HxUploadingFile`, daher darf sie `file.details` während der laufenden Anfrage überschreiben. Worauf `file.details` beim Erfolg des Uploads zeigt, wird ins Modell geschrieben:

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

Das direkte Mutieren des vorhandenen `details`-Objekts funktioniert ebenfalls; das Zuweisen eines neuen Objekts erhält die Details vor dem Upload für Code, der noch eine Referenz darauf hält.

## Validierung der Dateigröße

`maxFileSize` wird pro Datei durchgesetzt, nach der Auswahl:

- Jede ausgewählte Datei gelangt in die Liste, auch zu große. Zu große Dateien werden nicht herausgefiltert.
- Eine zu große Datei startet nie den Upload. Sie wird mit der Meldung `fileOverMaxSizeKey` statt mit einem Fortschrittsbalken gerendert, neben den Schaltflächen für „Erneut versuchen“ und „Löschen“; die Schaltfläche „Erneut versuchen“ führt dieselbe Prüfung erneut aus.
- Dieselbe Prüfung läuft für den initialen Upload und für einen erneuten Versuch.
- Im Einzeldateimodus wird die vorherige Datei gelöscht, sobald eine neue ausgewählt wird (ein laufender Upload wird abgebrochen), sodass die Auswahl eines zu großen Ersatzes ein leeres Modell mit einem fehlerhaften Eintrag in der Liste hinterlässt.
- Überschreitet die Auswahl `maxFileCount`, wird die **gesamte Auswahl abgelehnt** (nichts wird hinzugefügt) mit `filesOverMaxCountKey`; bestehende Dateien bleiben.
- Wenn das Promise der `upload`-Prop selbst rejectet (Lesefehler), wird die gesamte Auswahl geleert und der globale Fehler `fileReadErrorKey` ausgelöst.

## Varianten

| Variante | Auslöser |
|---------|---------|
| `solid` / `outline` / `ghost` / `link` | Schaltfläche — öffnet die native Dateiauswahl |
| `dnd` | Drag-and-Drop-Zone mit Dateiauswahl-Fallback |
| `gallery` | Raster aus Bildvorschaubildern mit Vollbild-Vorschauportal (Zoomen, Herunterladen, Schließen mit animiertem Backdrop) |

Der Galeriemodus erfordert ein Bild-`accept`; ohne eines protokolliert `useAcceptCheck` eine Konsolenwarnung/-tabelle. Unterstützte Bildformate werden anhand von Magic Bytes erkannt: JPEG, PNG, GIF, WEBP, BMP, APNG, AVIF.

## Exporte

Neben `HxUpload` und `HxWithCheckUpload` exportiert das Barrel `configHxUpload`, den Typ `HxUploadSettings` sowie die Props-/Dateitypen. Die internen Element-/Trigger-Komponenten (`UploadButton`, `UploadDnd`, `UploadGallery`, `UploadItemGallery`, `UploadItemList`, `UploadItemGalleryPreview`, `UploadError`) sind nicht öffentlich.

## Native DOM-Events

Dateieingabe, Drop-Zone und Galerie-Elemente leiten Standard-DOM-Events weiter, aber die primäre Interaktion läuft über die Callbacks: `upload`, `download`, `preview`, `thumbnail`. DnD-Events werden intern behandelt.

## Globale Konfiguration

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

## Drag and Drop

## Mit Validierung

Die Validierung läuft bei Änderungen. Lade eine Datei hoch und entferne sie dann.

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
