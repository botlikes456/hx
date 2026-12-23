# Upload

## Uso básico

Subida de archivos con múltiples variantes de visualización, seguimiento del progreso y vista previa de imágenes.

En dirección RTL, la vista previa a pantalla completa de la galería se refleja: la transición del fondo a la miniatura y el centrado de la barra de acciones inferior siguen el borde de inicio en línea de la miniatura activadora.

`HxWithCheckUpload` añade validación (consulta [WithCheck](/components/with-check)).

## Contrato de carga

`upload` recibe los objetos `File` del navegador y debe resolverse en un `HxUploadingFile` por archivo. No sube nada por sí mismo; el componente llama a cada devolución de llamada `upload` devuelta.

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

| Prop | Tipo | Valor predeterminado | Descripción |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modelo reactivo |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Ruta del campo del modelo |
| `color` | `HxColor` | `'primary'` | Color del tema para botones y resaltados |
| `variant` | `HxButtonVariant \| 'dnd' \| 'gallery'` | `'solid'` | Variante de visualización (`solid`, `outline`, `ghost`, `link`, `dnd`, `gallery`) |
| `maxFileCount` | `number` | `Infinity` | Máximo de archivos. `1` = modo de archivo único; `<= 0` se convierte en `Infinity` |
| `maxFileSize` | `number` | `Infinity` | Tamaño máximo de archivo en bytes, comprobado por archivo; `<= 0` se convierte en `Infinity` |
| `accept` | `string \| string[]` | — | Tipos MIME (`'image/*'`) o extensiones (`['.pdf', '.docx']`) |
| `capture` | `boolean \| 'environment' \| 'user'` | — | Modo de captura de cámara en móvil |
| `read` | `($model, $field, value, context) => HxUploadFile[]` | — | Lector de modelo personalizado |
| `write` | `($model, $field, data, context) => void` | — | Escritor de modelo personalizado |
| `upload` | `(files: File[], $model, context) => Promise<HxUploadingFile[]>` | **obligatorio** | Construye los manejadores de carga por archivo. La promesa devuelta no debe rechazarse |
| `download` | `(file, $model, context) => Promise<void>` | **obligatorio** | Realiza la descarga en sí |
| `preview` | `(file, $model, context) => Promise<Uint8Array \| undefined>` | — | Bytes de la imagen completa (modo galería) |
| `thumbnail` | `(file, $model, context) => Promise<Uint8Array \| undefined>` | — | Bytes de la miniatura (modo galería); recurre a `preview` |
| `buttonUploadKey` | `ReactNode` | `'~HxCommon.ButtonUpload'` | Etiqueta del activador para las variantes de botón |
| `galleryUploadKey` | `ReactNode` | `'~HxCommon.GalleryUpload'` | Etiqueta del activador para el modo galería |
| `dndUploadKey` | `ReactNode` | `'~HxCommon.DndUpload'` | Etiqueta del activador para el modo DnD |
| `dndDescKey` | `ReactNode` | — | Texto descriptivo para el modo DnD |

`upload` y `download` son ambos obligatorios.

## Tipos de archivo

### HxUploadFile

```ts
interface HxUploadFile {
  name: string;
  size?: number;   // bytes, copy it from the browser File.size
  mimeType?: string;
}
```

`size` es lo que lee la comprobación de `maxFileSize`. Si la implementación de `upload` lo omite, ese archivo se trata como no medido y se sube independientemente de `maxFileSize`.

### HxUploadingFile

```ts
interface HxUploadingFile {
  details: HxUploadFile & {bytes?: Uint8Array};  // required
  upload: (callback: (percentage: number) => void) => Promise<HxUploadFile | string>;
  percentageSupport?: boolean;
  abort?: AbortController;
}
```

- `upload` se resuelve con los detalles subidos, o con una cadena no vacía para mostrar un error personalizado por archivo. Las cadenas `'over-max-size'`, `'not-acceptable'` y `'error'` están reservadas: se asignan a los mensajes i18n integrados en lugar de mostrarse literalmente. Una promesa **rechazada** se captura y se muestra como el mensaje genérico `'error'`; no rechaces para informar de un error de dominio.
- `percentageSupport` debe ser `true` para que la devolución de llamada de progreso (y la barra de progreso) estén activas. De lo contrario, la devolución de llamada no hace nada y no se renderiza ninguna barra.
- `abort` se aborta cuando el usuario elimina un archivo en curso y cuando una carga de archivo único se reemplaza por una nueva selección.

### HxUploadedFile

```ts
interface HxUploadedFile {
  details: HxUploadFile;
}
```

#### Reemplazar los detalles del archivo después de la carga

La función `upload` por archivo posee el `HxUploadingFile` al que pertenece, por lo que puede reescribir `file.details` mientras se ejecuta la solicitud. Lo que `file.details` apunte en el momento en que la carga tiene éxito es lo que se escribe en el modelo:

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

Mutar el objeto `details` existente en su lugar también funciona; asignar un objeto nuevo mantiene intactos los detalles previos a la carga para el código que tiene una referencia a ellos.

## Validación del tamaño de archivo

`maxFileSize` se aplica por archivo, después de la selección:

- Cada archivo seleccionado entra en la lista, incluidos los que exceden el tamaño. Los archivos demasiado grandes no se filtran.
- Un archivo demasiado grande nunca empieza a subirse. Se renderiza con el mensaje `fileOverMaxSizeKey` en lugar de una barra de progreso, junto a los botones de reintentar y eliminar; el botón de reintentar vuelve a ejecutar la misma comprobación.
- La misma comprobación se ejecuta para la carga inicial y para un reintento.
- En modo de archivo único, el archivo anterior se borra en cuanto se selecciona uno nuevo (una carga en curso se aborta), por lo que seleccionar un reemplazo demasiado grande deja un modelo vacío con un elemento con error en la lista.
- Si la selección excede `maxFileCount`, **se rechaza toda la selección** (no se añade nada) con `filesOverMaxCountKey`; los archivos existentes se mantienen.
- Si la promesa de la prop `upload` se rechaza (un fallo de lectura), se borra toda la selección y se levanta el error global `fileReadErrorKey`.

## Variantes

| Variante | Activador |
|---------|---------|
| `solid` / `outline` / `ghost` / `link` | Botón — abre el selector de archivos nativo |
| `dnd` | Zona de arrastrar y soltar con respaldo de selector de archivos |
| `gallery` | Cuadrícula de miniaturas de imágenes con un portal de vista previa a pantalla completa (zoom, descargar, cerrar con fondo animado) |

El modo galería requiere un `accept` de imagen; sin él, `useAcceptCheck` registra una advertencia/tabla en consola. Los formatos de imagen admitidos se detectan a partir de los bytes mágicos: JPEG, PNG, GIF, WEBP, BMP, APNG, AVIF.

## Exportaciones

Además de `HxUpload` y `HxWithCheckUpload`, el barrel exporta `configHxUpload`, el tipo `HxUploadSettings` y los tipos de props/archivo. Los componentes internos de elemento/activador (`UploadButton`, `UploadDnd`, `UploadGallery`, `UploadItemGallery`, `UploadItemList`, `UploadItemGalleryPreview`, `UploadError`) no son públicos.

## Eventos DOM nativos

Los elementos de entrada de archivo, zona de soltar y galería reenvían eventos DOM estándar, pero la interacción principal es mediante las devoluciones de llamada: `upload`, `download`, `preview`, `thumbnail`. Los eventos DnD se manejan internamente.

## Configuración global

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


## Arrastrar y soltar

## Con validación

La validación se ejecuta al cambiar. Sube un archivo y luego elimínalo.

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
