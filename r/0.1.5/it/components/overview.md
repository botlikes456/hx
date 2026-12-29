# @hxbl/components

HX è una libreria di componenti React leggera e guidata da un design system per applicazioni aziendali, insieme al livello dati reattivo su cui è costruita. Questa area documenta `@hxbl/components`; il livello dati vive in [`@hxbl/data`](/data/overview).

## Pacchetti

| Pacchetto | Descrizione |
|---|---|
| [`@hxbl/data`](/data/overview) | Modello dati reattivo basato su proxy con eventi di cambiamento indirizzati per percorso e nessuna dipendenza a runtime |
| [`@hxbl/components`](/components/overview) | Libreria di componenti React: controlli di form, layout, overlay, tabelle, schede, upload e un selettore data-ora multi-calendario |
| [`@hxbl/page`](/page/overview) | DSL di pagina leggibile e ad albero per costruire pagine HX da dati semplici |

## Avvio rapido

```bash
pnpm add @hxbl/components
```

```tsx
// Import the stylesheet first, so application styles can override it.
import '@hxbl/components/hx-components.css';
import { HxButton, HxInput, HxFlex } from '@hxbl/components';
import { reactive } from '@hxbl/data';

const form = reactive({ username: '', password: '' });

<HxFlex direction="dir-y" gapY="md" paddingX="lg">
  <HxInput $model={form} $field="username" placeholder="Username" />
  <HxInput $model={form} $field="password" type="password" />
  <HxButton text="Login" onClick={() => login(form)} />
</HxFlex>
```

Le etichette integrate (bottoni dei dialoghi, messaggi di upload, segnaposto) sono chiavi i18n. La libreria non installa un pacchetto di lingua predefinito: installane uno prima del render, ad esempio `StdHxLanguages.install('en', HxI18NDefaults)`. Vedi [I18n](/components/i18n).

## Indice dei componenti

| Componente | Pagina | Descrizione |
|-----------|------|-------------|
| **Form** | | |
| Button | [→](/components/button) | Trigger di azione con sistema colori/varianti |
| Input | [→](/components/input) | Input di testo/password con prefisso/suffisso |
| FormatInput | [→](/components/format-input) | Input formattato di numeri/date/ore |
| Textarea | [→](/components/textarea) | Testo multilinea con espansione automatica |
| Checkbox | [→](/components/checkbox) | Checkbox singola con coppia di valori |
| Radio | [→](/components/radio) | Radio singolo con supporto alla deselezione |
| MCheckbox | [→](/components/mcheckbox) | Gruppo multiplo di checkbox |
| MRadio | [→](/components/mradio) | Gruppo di radio |
| Select | [→](/components/select) | Menu a discesa con filtro/ordinamento/cancellazione |
| MSelect | [→](/components/mselect) | Menu a discesa a selezione multipla con badge rimovibili |
| DateTimePicker | [→](/components/date-time-picker) | Selettore data/ora con popup calendario e supporto multi-calendario |
| Upload | [→](/components/upload) | Upload di file con tracciamento dell'avanzamento |
| Table | [→](/components/table) | Griglia dati con ordinamento, filtraggio, selezione |
| WithLabel | [→](/components/with-label) | HOC di riga etichetta per qualsiasi componente |
| **Layout** | | |
| Box | [→](/components/box) | Contenitore con bordo/padding |
| Flex | [→](/components/flex) | Flexbox con direzione/allineamento/spaziatura |
| Grid | [→](/components/grid) | CSS Grid con 12/15/16 colonne |
| Separator | [→](/components/separator) | Divisore orizzontale/verticale |
| PenetrableBasic | [→](/components/penetrable-basic) | Wrapper HTML semantici (HxDiv, HxH1, ...) |
| **Visualizzazione** | | |
| Badge | [→](/components/badge) | Pill/tag di stato |
| Label | [→](/components/label) | Testo stilizzato con stati hover/active |
| Options Label | [→](/components/options-label) | Risolve valori collegati in etichette di opzioni |
| Callout | [→](/components/callout) | Messaggio di avviso inline |
| Icons | [→](/components/icons) | 62 componenti icona SVG |
| **Overlay** | | |
| Overlay | [→](/components/overlay) | Sistema modale/drawer/toast basato su portale |
| Alert | [→](/components/alert) | Finestra di dialogo di avviso modale |
| Toast | [→](/components/toast) | Notifica non bloccante |
| Popup | [→](/components/popup) | Overlay popup ancorato |
| Actions | [→](/components/actions) | Menu di azioni a discesa |
| **Struttura** | | |
| Tabs | [→](/components/tabs) | Contenuto a schede con navigazione nell'intestazione |
| Panel | [→](/components/panel) | Pannello comprimibile con intestazione |
| Pagination | [→](/components/pagination) | Navigazione tra pagine con selettore di dimensione |
| ButtonBar | [→](/components/button-bar) | Raggruppamento orizzontale di bottoni |
| **Validazione** | | |
| WithCheck | [→](/components/with-check) | HOC di validazione + varianti predefinite |
| **Condivisi** | | |
| Common | [→](/components/common) | Configurazione globale, convenzioni di stile, inoltro eventi |
| Design | [→](/components/design) | Filosofia di progettazione del codice dei componenti e i suoi vantaggi |
| Styling | [→](/components/styling) | Token, slot e CSS guidato da attributi data |
| Theming | [→](/components/theming) | Cambio tema e palette personalizzate |
| I18n | [→](/components/i18n) | Sistema di internazionalizzazione e chiavi integrate |
| Data Attributes | [→](/components/data-attributes) | Tutti gli attributi `data-hx-*` per componente |
| Hooks | [→](/components/hooks) | useHxPopup, usePopupVisibleRef, hook interni condivisi |
| Utilities | [→](/components/utilities) | readPaginationData, parseFileName, localizzazione date, ... |
| Tooltip | [→](/components/tooltip) | La prop condivisa `tooltip` e il contesto del tooltip |

## Architettura

- **Binding reattivo** — pattern `$model` + `$field` tramite `ERO.getValue()`/`ERO.setValue()`. `$model` si auto-propaga ai figli.
- **Token di design** — Stile tramite attributi `data-*` (`data-hx-button`, `data-hx-color`). Niente CSS-in-JS.
- **Configurazione globale** — Ogni gruppo di componenti espone `configHx*()` per i valori predefiniti, letti al momento del render.
- **Basato su eventi** — Popup, overlay, schede e upload usano `EventEmitter` interno per la comunicazione tra componenti.

## Licenza

L'uso non commerciale è concesso secondo i termini MIT. L'uso commerciale richiede registrazione e certificazione gratuite. Ogni progetto commerciale deve essere registrato separatamente. Vedi [LICENSE](https://github.com/botlikes456/hx/blob/main/LICENSE).

Per registrarti:

- **WeChat (più veloce)**: cerca l'account `bradwoo8621` e metti "request for HXBL" nella richiesta di amicizia.
- **GitHub issue**: apri una issue su [https://github.com/botlikes456/hx/issues](https://github.com/botlikes456/hx/issues). Le issue vengono controllate di tanto in tanto, quindi la via WeChat è di solito più rapida.

Contatto per licenze commerciali: [bradwoo8621](https://github.com/bradwoo8621).
