# @hxbl/components

O HX é uma biblioteca de componentes React leve, orientada por sistema de design, para aplicações corporativas, junto com a camada de dados reativos sobre a qual é construída. Esta área documenta o `@hxbl/components`; a camada de dados fica em [`@hxbl/data`](/data/overview).

## Pacotes

| Pacote | Descrição |
|---|---|
| [`@hxbl/data`](/data/overview) | Modelo de dados reativo baseado em Proxy com eventos de alteração endereçados por caminho e sem dependências de runtime |
| [`@hxbl/components`](/components/overview) | Biblioteca de componentes React: controles de formulário, layout, overlays, tabela, abas, upload e um seletor de data e hora multicadeário |
| [`@hxbl/page`](/page/overview) | DSL de páginas legível e em formato de árvore para construir páginas HX a partir de dados simples |

## Início rápido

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

Rótulos integrados (botões de diálogo, mensagens de upload, placeholders) são chaves de i18n. A biblioteca não instala um pacote de idioma padrão: instale um antes de renderizar, por exemplo `StdHxLanguages.install('en', HxI18NDefaults)`. Veja [I18n](/components/i18n).

## Índice de componentes

| Componente | Página | Descrição |
|-----------|------|-------------|
| **Formulário** | | |
| Button | [→](/components/button) | Gatilho de ação com sistema de cor/variante |
| Input | [→](/components/input) | Entrada de texto/senha com prefixo/sufixo |
| FormatInput | [→](/components/format-input) | Entrada formatada de número/data/hora |
| Textarea | [→](/components/textarea) | Texto multilinha com crescimento automático |
| Checkbox | [→](/components/checkbox) | Checkbox único com par de valores |
| Radio | [→](/components/radio) | Radio único com suporte a desmarcar |
| MCheckbox | [→](/components/mcheckbox) | Grupo de checkboxes múltiplos |
| MRadio | [→](/components/mradio) | Grupo de radio buttons |
| Select | [→](/components/select) | Dropdown com filtro/ordenação/limpeza |
| MSelect | [→](/components/mselect) | Dropdown multisseleção com badges removíveis |
| DateTimePicker | [→](/components/date-time-picker) | Seletor de data/hora com popup de calendário e suporte a vários calendários |
| Upload | [→](/components/upload) | Upload de arquivos com acompanhamento de progresso |
| Table | [→](/components/table) | Grade de dados com ordenação, filtragem, seleção |
| WithLabel | [→](/components/with-label) | HOC de linha de rótulo para qualquer componente |
| **Layout** | | |
| Box | [→](/components/box) | Contêiner com borda/padding |
| Flex | [→](/components/flex) | Flexbox com direção/alinhamento/espaçamento |
| Grid | [→](/components/grid) | CSS Grid com 12/15/16 colunas |
| Separator | [→](/components/separator) | Divisor horizontal/vertical |
| PenetrableBasic | [→](/components/penetrable-basic) | Invólucros HTML semânticos (HxDiv, HxH1, ...) |
| **Exibição** | | |
| Badge | [→](/components/badge) | Pílula/tag de status |
| Label | [→](/components/label) | Texto estilizado com estados de hover/ativo |
| Options Label | [→](/components/options-label) | Resolve valores vinculados em rótulos de opção |
| Callout | [→](/components/callout) | Mensagem de alerta em linha |
| Icons | [→](/components/icons) | 62 componentes de ícones SVG |
| **Overlay** | | |
| Overlay | [→](/components/overlay) | Sistema de modal/drawer/toast baseado em portal |
| Alert | [→](/components/alert) | Diálogo modal de alerta |
| Toast | [→](/components/toast) | Notificação não bloqueante |
| Popup | [→](/components/popup) | Overlay de popup ancorado |
| Actions | [→](/components/actions) | Menu suspenso de ações |
| **Estrutura** | | |
| Tabs | [→](/components/tabs) | Conteúdo em abas com navegação no cabeçalho |
| Panel | [→](/components/panel) | Painel recolhível com cabeçalho |
| Pagination | [→](/components/pagination) | Navegação de páginas com seletor de tamanho |
| ButtonBar | [→](/components/button-bar) | Agrupamento horizontal de botões |
| **Validação** | | |
| WithCheck | [→](/components/with-check) | HOC de validação + variantes predefinidas |
| **Compartilhado** | | |
| Common | [→](/components/common) | Configuração global, convenção de estilização, encaminhamento de eventos |
| Design | [→](/components/design) | Filosofia de design de código de componentes e suas vantagens |
| Styling | [→](/components/styling) | Tokens, slots e CSS orientado por atributos de dados |
| Theming | [→](/components/theming) | Troca de tema e paletas personalizadas |
| I18n | [→](/components/i18n) | Sistema de internacionalização e chaves integradas |
| Data Attributes | [→](/components/data-attributes) | Todos os atributos `data-hx-*` por componente |
| Hooks | [→](/components/hooks) | useHxPopup, usePopupVisibleRef, hooks internos compartilhados |
| Utilities | [→](/components/utilities) | readPaginationData, parseFileName, localização de datas, ... |
| Tooltip | [→](/components/tooltip) | A prop compartilhada `tooltip` e o contexto de tooltip |

## Arquitetura

- **Vinculação reativa** — padrão `$model` + `$field` via `ERO.getValue()`/`ERO.setValue()`. `$model` propaga automaticamente aos filhos.
- **Tokens de design** — Estilização via atributos `data-*` (`data-hx-button`, `data-hx-color`). Sem CSS-in-JS.
- **Configuração global** — Cada grupo de componentes expõe `configHx*()` para padrões, lidos no momento da renderização.
- **Baseado em eventos** — Popups, overlays, abas e uploads usam `EventEmitter` interno para comunicação entre componentes.

## Licença

O uso não comercial é licenciado sob os termos da MIT. O uso comercial requer registro e certificação gratuitos. Cada projeto comercial deve ser registrado separadamente. Veja [LICENSE](https://github.com/botlikes456/hx/blob/main/LICENSE).

Para se registrar, escolha uma das opções:

- **WeChat (mais rápido)**: pesquise a conta `bradwoo8621` e coloque "request for HXBL" na solicitação de amizade.
- **GitHub issue**: abra uma issue em [https://github.com/botlikes456/hx/issues](https://github.com/botlikes456/hx/issues). As issues são verificadas de tempos em tempos, então a via do WeChat costuma ser mais rápida.

Contato para licenciamento comercial: [bradwoo8621](https://github.com/bradwoo8621).
