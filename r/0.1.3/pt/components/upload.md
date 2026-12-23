# Upload

## Uso básico

Upload de arquivos com várias variantes de exibição, acompanhamento de progresso e pré-visualização de imagens.

Em direção RTL, a pré-visualização em tela cheia da galeria é espelhada: a transição do backdrop para a miniatura e a centralização da barra de ações inferior seguem a borda inicial em linha da miniatura do gatilho.

`HxWithCheckUpload` adiciona validação (veja [WithCheck](/components/with-check)).

## Contrato de upload

`upload` recebe os objetos `File` do navegador e deve resolver em um `HxUploadingFile` por arquivo. Ele não envia nada por conta própria; o componente chama cada callback `upload` retornado.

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

| Prop | Tipo | Padrão | Descrição |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modelo reativo |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Caminho do campo do modelo |
| `color` | `HxColor` | `'primary'` | Cor do tema para botões e destaques |
| `variant` | `HxButtonVariant \| 'dnd' \| 'gallery'` | `'solid'` | Variante de exibição (`solid`, `outline`, `ghost`, `link`, `dnd`, `gallery`) |
| `maxFileCount` | `number` | `Infinity` | Máximo de arquivos. `1` = modo arquivo único; `<= 0` vira `Infinity` |
| `maxFileSize` | `number` | `Infinity` | Tamanho máximo do arquivo em bytes, verificado por arquivo; `<= 0` vira `Infinity` |
| `accept` | `string \| string[]` | — | Tipos MIME (`'image/*'`) ou extensões (`['.pdf', '.docx']`) |
| `capture` | `boolean \| 'environment' \| 'user'` | — | Modo de captura de câmera em celular |
| `read` | `($model, $field, value, context) => HxUploadFile[]` | — | Leitor de modelo personalizado |
| `write` | `($model, $field, data, context) => void` | — | Escritor de modelo personalizado |
| `upload` | `(files: File[], $model, context) => Promise<HxUploadingFile[]>` | **obrigatório** | Constrói os handlers de upload por arquivo. A promise retornada não deve rejeitar |
| `download` | `(file, $model, context) => Promise<void>` | **obrigatório** | Realiza o download em si |
| `preview` | `(file, $model, context) => Promise<Uint8Array \| undefined>` | — | Bytes da imagem completa (modo galeria) |
| `thumbnail` | `(file, $model, context) => Promise<Uint8Array \| undefined>` | — | Bytes da miniatura (modo galeria); recorre a `preview` |
| `buttonUploadKey` | `ReactNode` | `'~HxCommon.ButtonUpload'` | Rótulo do gatilho para variantes de botão |
| `galleryUploadKey` | `ReactNode` | `'~HxCommon.GalleryUpload'` | Rótulo do gatilho para o modo galeria |
| `dndUploadKey` | `ReactNode` | `'~HxCommon.DndUpload'` | Rótulo do gatilho para o modo DnD |
| `dndDescKey` | `ReactNode` | — | Texto de descrição para o modo DnD |

`upload` e `download` são ambos obrigatórios.

## Tipos de arquivo

### HxUploadFile

```ts
interface HxUploadFile {
  name: string;
  size?: number;   // bytes, copy it from the browser File.size
  mimeType?: string;
}
```

`size` é o que a verificação de `maxFileSize` lê. Se a implementação de `upload` o omitir, esse arquivo é tratado como não medido e é enviado independentemente de `maxFileSize`.

### HxUploadingFile

```ts
interface HxUploadingFile {
  details: HxUploadFile & {bytes?: Uint8Array};  // required
  upload: (callback: (percentage: number) => void) => Promise<HxUploadFile | string>;
  percentageSupport?: boolean;
  abort?: AbortController;
}
```

- `upload` resolve com os detalhes do arquivo enviado, ou com uma string não vazia para exibir um erro personalizado por arquivo. As strings `'over-max-size'`, `'not-acceptable'` e `'error'` são reservadas: elas mapeiam para as mensagens de i18n integradas em vez de serem exibidas literalmente. Uma promise **rejeitada** é capturada e exibida como a mensagem genérica `'error'`; não rejeite para relatar um erro de domínio.
- `percentageSupport` deve ser `true` para que o callback de progresso (e a barra de progresso) fique ativo. Caso contrário, o callback é um no-op e nenhuma barra é renderizada.
- `abort` é abortado quando o usuário exclui um arquivo em andamento e quando um upload de arquivo único é substituído por uma nova seleção.

### HxUploadedFile

```ts
interface HxUploadedFile {
  details: HxUploadFile;
}
```

#### Substituindo os detalhes do arquivo após o upload

A função `upload` por arquivo é dona do `HxUploadingFile` a que pertence, então ela pode reescrever `file.details` enquanto a requisição está em execução. Aquilo para o que `file.details` aponta quando o upload é bem-sucedido é o que é gravado no modelo:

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

Mutar o objeto `details` existente no local também funciona; atribuir um novo objeto mantém os detalhes anteriores ao upload intactos para código que tenha uma referência a eles.

## Validação de tamanho de arquivo

`maxFileSize` é aplicado por arquivo, após a seleção:

- Todo arquivo selecionado entra na lista, inclusive os muito grandes. Arquivos muito grandes não são filtrados.
- Um arquivo muito grande nunca inicia o upload. Ele é renderizado com a mensagem `fileOverMaxSizeKey` em vez de uma barra de progresso, ao lado dos botões de repetir e excluir; o botão de repetir executa a mesma verificação.
- A mesma verificação executa no upload inicial e em uma repetição.
- No modo arquivo único, o arquivo anterior é limpo assim que um novo é selecionado (um upload em andamento é abortado), então selecionar uma substituição muito grande deixa um modelo vazio com um item com erro na lista.
- Se a seleção exceder `maxFileCount`, a **seleção inteira é rejeitada** (nada é adicionado) com `filesOverMaxCountKey`; os arquivos existentes permanecem.
- Se a própria promise da prop `upload` rejeitar (uma falha de leitura), toda a seleção é limpa e o erro global `fileReadErrorKey` é levantado.

## Variantes

| Variante | Gatilho |
|---------|---------|
| `solid` / `outline` / `ghost` / `link` | Botão — abre o seletor de arquivos nativo |
| `dnd` | Zona de arrastar e soltar com alternativa de seletor de arquivos |
| `gallery` | Grade de miniaturas de imagens com portal de pré-visualização em tela cheia (zoom, download, fechar com backdrop animado) |

O modo galeria requer um `accept` de imagem; sem ele, `useAcceptCheck` registra um aviso/tabela no console. Os formatos de imagem suportados são detectados pelos magic bytes: JPEG, PNG, GIF, WEBP, BMP, APNG, AVIF.

## Exportações

Além de `HxUpload` e `HxWithCheckUpload`, o barrel exporta `configHxUpload`, o tipo `HxUploadSettings` e os tipos de props/arquivo. Os componentes internos de item/gatilho (`UploadButton`, `UploadDnd`, `UploadGallery`, `UploadItemGallery`, `UploadItemList`, `UploadItemGalleryPreview`, `UploadError`) não são públicos.

## Eventos DOM nativos

A entrada de arquivos, a zona de soltar e os elementos da galeria encaminham eventos DOM padrão, mas a interação principal é pelos callbacks: `upload`, `download`, `preview`, `thumbnail`. Os eventos DnD são tratados internamente.

## Configuração global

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

## Arrastar e soltar

## Com validação

A validação é executada na alteração. Envie um arquivo e depois remova-o.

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
