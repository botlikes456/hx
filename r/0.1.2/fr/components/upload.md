# Upload

## Utilisation de base

Téléversement de fichiers avec plusieurs variantes d’affichage, suivi de progression et aperçu d’images.

En direction RTL, l’aperçu plein écran de la galerie est inversé : la transition entre l’arrière-plan et la miniature, ainsi que le centrage de la barre d’actions inférieure, suivent le bord inline-start de la miniature du déclencheur.

`HxWithCheckUpload` ajoute la validation (voir [WithCheck](/components/with-check)).

## Contrat de téléversement

`upload` reçoit les objets `File` du navigateur et doit résoudre un `HxUploadingFile` par fichier. Elle n’effectue elle-même aucun téléversement ; le composant appelle chaque callback `upload` renvoyé.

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

| Prop | Type | Défaut | Description |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modèle réactif |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Chemin du champ de modèle |
| `color` | `HxColor` | `'primary'` | Couleur du thème pour les boutons et les mises en évidence |
| `variant` | `HxButtonVariant \| 'dnd' \| 'gallery'` | `'solid'` | Variante d’affichage (`solid`, `outline`, `ghost`, `link`, `dnd`, `gallery`) |
| `maxFileCount` | `number` | `Infinity` | Nombre maximal de fichiers. `1` = mode fichier unique ; `<= 0` devient `Infinity` |
| `maxFileSize` | `number` | `Infinity` | Taille maximale de fichier en octets, vérifiée par fichier ; `<= 0` devient `Infinity` |
| `accept` | `string \| string[]` | — | Types MIME (`'image/*'`) ou extensions (`['.pdf', '.docx']`) |
| `capture` | `boolean \| 'environment' \| 'user'` | — | Mode de capture par appareil photo sur mobile |
| `read` | `($model, $field, value, context) => HxUploadFile[]` | — | Lecteur de modèle personnalisé |
| `write` | `($model, $field, data, context) => void` | — | Écrivain de modèle personnalisé |
| `upload` | `(files: File[], $model, context) => Promise<HxUploadingFile[]>` | **obligatoire** | Construit les gestionnaires de téléversement par fichier. La promesse renvoyée ne doit pas être rejetée |
| `download` | `(file, $model, context) => Promise<void>` | **obligatoire** | Effectue elle-même le téléchargement |
| `preview` | `(file, $model, context) => Promise<Uint8Array \| undefined>` | — | Octets de l’image complète (mode galerie) |
| `thumbnail` | `(file, $model, context) => Promise<Uint8Array \| undefined>` | — | Octets de la miniature (mode galerie) ; se replie sur `preview` |
| `buttonUploadKey` | `ReactNode` | `'~HxCommon.ButtonUpload'` | Libellé du déclencheur pour les variantes bouton |
| `galleryUploadKey` | `ReactNode` | `'~HxCommon.GalleryUpload'` | Libellé du déclencheur pour le mode galerie |
| `dndUploadKey` | `ReactNode` | `'~HxCommon.DndUpload'` | Libellé du déclencheur pour le mode glisser-déposer |
| `dndDescKey` | `ReactNode` | — | Texte de description pour le mode glisser-déposer |

`upload` et `download` sont toutes deux obligatoires.

## Types de fichiers

### HxUploadFile

```ts
interface HxUploadFile {
  name: string;
  size?: number;   // bytes, copy it from the browser File.size
  mimeType?: string;
}
```

`size` est la valeur lue par le contrôle `maxFileSize`. Si l’implémentation de `upload` l’omet, ce fichier est considéré comme non mesuré et est téléversé indépendamment de `maxFileSize`.

### HxUploadingFile

```ts
interface HxUploadingFile {
  details: HxUploadFile & {bytes?: Uint8Array};  // required
  upload: (callback: (percentage: number) => void) => Promise<HxUploadFile | string>;
  percentageSupport?: boolean;
  abort?: AbortController;
}
```

- `upload` se résout avec les détails téléversés, ou avec une chaîne non vide pour afficher une erreur personnalisée par fichier. Les chaînes `'over-max-size'`, `'not-acceptable'` et `'error'` sont réservées : elles correspondent aux messages i18n intégrés au lieu d’être affichées littéralement. Une promesse **rejetée** est interceptée et affichée sous forme de message générique `'error'` ; ne pas rejeter pour signaler une erreur métier.
- `percentageSupport` doit valoir `true` pour que le callback de progression (et la barre de progression) soit actif. Sinon, le callback ne fait rien et aucune barre n’est rendue.
- `abort` est annulé lorsque l’utilisateur supprime un fichier en cours de téléversement, et lorsqu’un téléversement de fichier unique est remplacé par une nouvelle sélection.

### HxUploadedFile

```ts
interface HxUploadedFile {
  details: HxUploadFile;
}
```

#### Remplacer les détails du fichier après le téléversement

La fonction `upload` par fichier possède le `HxUploadingFile` auquel elle appartient ; elle peut donc réécrire `file.details` pendant l’exécution de la requête. Ce vers quoi `file.details` pointe lorsque le téléversement réussit est ce qui est écrit dans le modèle :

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

Muter l’objet `details` existant sur place fonctionne également ; affecter un nouvel objet préserve les détails d’avant téléversement pour le code qui en détient une référence.

## Validation de la taille des fichiers

`maxFileSize` est appliqué par fichier, après la sélection :

- Chaque fichier sélectionné entre dans la liste, y compris ceux qui sont trop volumineux. Les fichiers trop volumineux ne sont pas filtrés.
- Un fichier trop volumineux ne commence jamais à se téléverser. Il est rendu avec le message `fileOverMaxSizeKey` au lieu d’une barre de progression, à côté des boutons de nouvelle tentative et de suppression ; le bouton de nouvelle tentative relance le même contrôle.
- Le même contrôle s’exécute pour le téléversement initial et pour une nouvelle tentative.
- En mode fichier unique, le fichier précédent est effacé dès qu’un nouveau est sélectionné (un téléversement en cours est annulé) ; sélectionner un remplacement trop volumineux laisse donc un modèle vide avec un élément en erreur dans la liste.
- Si la sélection dépasse `maxFileCount`, la **sélection entière est rejetée** (rien n’est ajouté) avec `filesOverMaxCountKey` ; les fichiers existants sont conservés.
- Si la promesse de la prop `upload` elle-même est rejetée (échec de lecture), la sélection entière est effacée et l’erreur globale `fileReadErrorKey` est levée.

## Variantes

| Variante | Déclencheur |
|---------|---------|
| `solid` / `outline` / `ghost` / `link` | Bouton — ouvre le sélecteur de fichiers natif |
| `dnd` | Zone de glisser-déposer avec repli sur le sélecteur de fichiers |
| `gallery` | Grille de miniatures d’images avec un portail d’aperçu plein écran (zoom, téléchargement, fermeture avec arrière-plan animé) |

Le mode galerie exige un `accept` d’image ; sans cela, `useAcceptCheck` journalise un avertissement et un tableau dans la console. Les formats d’image pris en charge sont détectés à partir des magic bytes : JPEG, PNG, GIF, WEBP, BMP, APNG, AVIF.

## Exports

Outre `HxUpload` et `HxWithCheckUpload`, le barrel exporte `configHxUpload`, le type `HxUploadSettings` et les types de props et de fichiers. Les composants internes d’élément et de déclencheur (`UploadButton`, `UploadDnd`, `UploadGallery`, `UploadItemGallery`, `UploadItemList`, `UploadItemGalleryPreview`, `UploadError`) ne sont pas publics.

## Événements DOM natifs

Le champ de fichier, la zone de dépôt et les éléments de la galerie transmettent les événements DOM standard, mais l’interaction principale passe par les callbacks : `upload`, `download`, `preview`, `thumbnail`. Les événements de glisser-déposer sont gérés en interne.

## Configuration globale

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

## Glisser-déposer

## Avec validation

La validation s’exécute au changement. Téléverser un fichier, puis le supprimer.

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
