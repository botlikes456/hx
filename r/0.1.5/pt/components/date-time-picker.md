# DateTimePicker

## Uso básico

Seletor de data e hora com popup baseado em calendário. Suporta vários sistemas de calendário (Gregoriano, Japonês, Minguo, Budista, etc.), i18n e navegação por teclado.

`HxWithCheckDateTimePicker` adiciona validação (veja [WithCheck](/components/with-check)).

```tsx
// Date-only picker
<HxDateTimePicker
  $model={form} $field="date"
  displayFormat="@d/ymd"
/>

// Date-time picker
<HxDateTimePicker
  $model={form} $field="datetime"
  displayFormat="@d/ymd :hns"
/>

// Japanese calendar with era display — the provider must be enabled first
DateJapaneseUtils.enable();

<HxDateTimePicker
  $model={form} $field="jpDate"
  calendarLocale="ja-JP"
  displayFormat={(date) => DateLocaleFormatUtils.formatYear(date, 'ja-JP', false) + '年'}
/>

// With validation
<HxWithCheckDateTimePicker
  $model={form} $field="requiredDate"
  displayFormat="@d/ymd"
  check
/>
```

`calendarLocale` só tem efeito quando o provedor correspondente está habilitado (`DateJapaneseUtils.enable()` também registra o provedor de deslocamento). Sem um provedor o seletor recorre silenciosamente ao Gregoriano.

## Props

| Prop | Tipo | Padrão | Descrição |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modelo reativo |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Caminho do campo do modelo |
| `displayFormat` | `HxDateTimePickerDisplayFormat` | — | String de formato de exibição, padrão ou função (a função recebe um `UTCDate`) |
| `availableParts` | `HxDateTimeRelatedFormat` | detectado automaticamente | Quais partes de datetime estão disponíveis (data, hora ou ambas). A detecção lê a string de formato; para uma função `displayFormat` ela recorre ao `datetimeValueFormat` global, então passe `availableParts` explicitamente para formatos avançados com função |
| `defaultValue` | `HxDateTimeDefaultValuesInStr \| HxDateTimeValue` | — | Valor padrão quando o modelo está vazio |
| `valueFormat` | `HxDateTimeRelatedFormat` | `'y/m/dTh:n:s'` | Formato de valor para a vinculação ao modelo (recorre ao `datetimeValueFormat` global) |
| `firstDayOfWeek` | `'sun' \| 'mon' \| 'default'` | `'default'` | Primeiro dia da semana |
| `weekendDays` | `HxDateWeekendDays \| 'default'` | `'default'` | Configuração de dias de fim de semana |
| `calendarLocale` | `'gregory' \| HxLanguageCode` | — | Força um locale específico ou o calendário Gregoriano |
| `enterToOpenPopup` | `boolean` | `false` | Abre o popup com a tecla Enter |
| `spaceToOpenPopup` | `boolean` | `true` | Abre o popup com a tecla Espaço |
| `popupPosition` | `'top' \| 'bottom'` | — | Força o popup abaixo / acima do gatilho em vez de detectar automaticamente |
| `popupAlignTo` | `'left' \| 'right'` | — | Força o alinhamento horizontal com o gatilho; lógico, portanto espelha em RTL |
| `clearable` | `boolean` | `false` | Exibe botão de limpar |
| `placeholder` | `boolean` | `true` | Exibe placeholder quando vazio |
| `placeholderKey` | `ReactNode` | `'~HxCommon.DtpPlaceholder'` | Texto de placeholder |
| `calendarIcon` | `ReactNode` | — | Ícone de calendário personalizado |
| `todayKey` | `ReactNode` | `'~HxCommon.DtpTodayButton'` | Rótulo do botão "Hoje" no rodapé; seleciona hoje no início do dia |
| `clearKey` | `ReactNode` | `'~HxCommon.ClearButton'` | Rótulo do botão "Limpar" |
| `confirmKey` | `ReactNode` | `'~HxCommon.OkButton'` | Rótulo do botão "Confirmar" (exibido quando `valueSyncMode !== 'immediate'`) |
| `startOfDayKey` | `ReactNode` | `'~HxCommon.DtpStartOfDayButton'` | Rótulo do atalho de hora "Início" |
| `noonOfDayKey` | `ReactNode` | `'~HxCommon.DtpNoonOfDayButton'` | Rótulo do atalho de hora "Meio-dia" |
| `endOfDayKey` | `ReactNode` | `'~HxCommon.DtpEndOfDayButton'` | Rótulo do atalho de hora "Fim" |
| `valueSyncMode` | `'default' \| 'immediate'` | `'default'` | `'default'` mantém as edições do popup como rascunho, confirmadas ao clicar em um dia ou OK; `'immediate'` sincroniza cada edição com o modelo imediatamente |
| `zIndex` | `number` | — | z-index do popup |
| `gapToEdge` | `number` | — | Distância mínima entre o popup e a borda da viewport |

O valor do modelo também pode ser uma instância de `Date`; ele é lido por seus getters de hora local. Um valor que não pode ser analisado segundo `valueFormat` renderiza o placeholder, não a string bruta.

## Intervalo de datas suportado

O seletor de datetime opera dentro de um intervalo fixo de datas Gregorianas de **0001/01/01** até **9999/12/31**. Esse limite se aplica em todos os sistemas de calendário.

### Limites globais

| Limite | Data Gregoriana | Comportamento |
|----------|---------------|----------|
| Limite inferior | 0001/01/01 | A era AD. O ano 1 não tem ano anterior. Janeiro do ano 1 não tem mês anterior. Não existe ano 0 (1 AC → 1 AD). |
| Limite superior | 9999/12/31 | A data máxima representável. O ano 9999 não tem próximo ano. Dezembro do ano 9999 não tem próximo mês. |

Quando qualquer limite é atingido, os **botões correspondentes de navegação de ano anterior/próximo e mês anterior/próximo ficam desabilitados** no cabeçalho do popup.

### Calendários não gregorianos

Calendários não gregorianos mapeiam seus limites de navegação para a mesma época Gregoriana (0001/01/01) e limite superior (9999/12/31), expressos em seus próprios termos de calendário. Cada calendário implementa limites precisos em nível de dia, considerando janelas de meses parciais nas bordas:

| Calendário | Limite inferior (data do calendário) | Limite superior (data do calendário) |
|----------|---------------------------|---------------------------|
| Gregoriano | 0001/01/01 | 9999/12/31 |
| Japonês | 1/01/03 | 9999/12/31 |
| Minguo | −1911/01/03 | 8088/12/31 |
| Budista | 544/01/03 | 10542/12/31 |
| Hebraico | 3761/04/18 | 13760/02/28 |
| Islâmico (tabular) | −640/05/20 | 9666/03/30 |
| Islâmico (civil) | −640/05/18 | 9666/04/02 |
| Islâmico (Umalqura) | −640/05/18 | 9666/04/02 |
| Persa | −621/10/11 | 9378/10/10 |
| Copta | −284/05/08 | 9716/02/21 |
| Etíope | 5493/05/08 | 9992/02/21 |
| Indiano (Saka) | −78/10/11 | 9921/10/10 |

> **Por que estes três começam em 01/03:** os calendários Japonês, Minguo e Budista usavam o calendário Juliano antes da reforma Gregoriana em 1582. Os anos bissextos extras do calendário Juliano acumularam um desvio de +12 dias, e a reforma de 1582 removeu 10 dias, deixando um deslocamento líquido de +2 dias na época. Assim, os dias 01/01–02 do calendário mapeiam para 30–31/12 AC Gregoriano (limitados à época AD), e **01/03** é o primeiro dia que mapeia para 0001/01/01 Gregoriano.

> **Nota:** as variantes do calendário islâmico (tabular, civil, Umalqura) implementam **operações de deslocamento** de ano/mês (`moveYear`/`moveMonth`) por meio da superclasse compartilhada `DateMoveAnyMonthsProvider` (o mesmo mecanismo de 12 meses usado por indiano e persa), e ambos os painéis de meses e anos por meio do esqueleto de painel compartilhado.

### Comportamento de análise e entrada formatada

Os componentes de análise de data e entrada formatada tratam os limites de intervalo de forma diferente do seletor:

| Camada | Validação de intervalo |
|-------|-----------------|
| `DateParseUtils.parseValue` | Sem validação semântica. Aceita quaisquer valores de dígitos (por exemplo, mês `"61"` é aceito). Só valida a estrutura da string (correspondência de separadores, caracteres finais). |
| `DateParseUtils.fromParsed` / `toParsed` | Limita o ano a `[0, 9999]`, as outras partes a `[0, 99]`. Não valida mês ≤ 12 nem dia ≤ 31. |
| `HxFormatInput` (datetime) | Apenas validação estrutural: contagem de dígitos por campo (ano=4, outros=2) e posições de separadores. **Não há validação de intervalo** — `2024/13/40` é aceito e escrito diretamente. |
| Números negativos | Não suportados. `-` é tratado como separador de data, nunca como sinal. |

### Fallback para FormatInput

Quando o formato de exibição não inclui uma data completa (`y`/`m`/`d` todos presentes —
por exemplo, um formato apenas de hora ou de ano-mês), nenhum popup de calendário pode ser exibido. Em vez
de lançar exceção, o seletor degrada para um `HxFormatInput` simples. É um indicador
suave de configuração incorreta, não um modo funcional apenas de hora.

O padrão de fallback depende da forma de `displayFormat`:

- Uma string que começa com `@d` é usada como o padrão de entrada como está.
- Uma string dayjs ou uma função é reconstruída a partir de suas partes detectadas, restrita a `availableParts` quando fornecido; caso contrário, o padrão comum (`y/m/dTh:n:s`) é usado.

O fallback também é acionado para partes de hora inconsistentes (`hasSecond && !hasMinute && !hasHour`, ou `hasMinute && !hasHour`). Use um formato de exibição de data completa (ou defina `availableParts` explicitamente para as formas dayjs/função) para obter o popup de calendário.

## Sistemas de calendário

O seletor de datetime suporta vários sistemas de calendário por meio da prop `calendarLocale`. Habilite o provedor antes (`Date*Utils.enable()`); desabilitá-lo remove o mapeamento.

- **Gregoriano** (padrão) — `calendarLocale="gregory"` ou omitido
- **Japonês Imperial** — `calendarLocale="ja-JP"` (baseado em eras: Reiwa, Heisei, Showa, etc.). A caixa de entrada exibe o `y/m/d` Gregoriano numérico para um padrão `@d`; o texto de era aparece no cabeçalho do popup e na saída de `formatted()`. Use uma função de formato de exibição se a entrada precisar mostrar a era.
- **Minguo (ROC)** — `calendarLocale="zh-TW"` (Taiwan)
- **Budista (B.E.)** — `calendarLocale="th"` (Tailândia)
- **Chinês** — `calendarLocale="zh-CN"` / `zh` / `zh-Hans` (não `zh-TW`)
- **Coreano** — `calendarLocale="ko-KR"` / `ko` (o provedor aceita o locale mas usa o calendário Gregoriano)
- **Copta** — `calendarLocale="ar-EG"` (Egito, Anno Martyrum)
- **Etíope** — `calendarLocale="am-ET"` ou `"ti-ET"` (Etiópia/Eritreia, Era da Encarnação)
- **Hebraico** — `calendarLocale="he-IL"` (Israel)
- **Islâmico (tabular)** — `calendarLocale="ar-DZ"` / `ar-MA` / `ar-TN`
- **Islâmico (civil)** — `calendarLocale="ar-AE"` / `ar-BH` / `ar-IQ` / `ar-KW` / `ar-LB` / `ar-QA` / `ar-SY`
- **Islâmico (Umalqura)** — `calendarLocale="ar-OM"` / `ar-SA` / `ar-SD` / `ar-YE`
- **Persa** — `calendarLocale="fa-IR"` (Irã; painéis de meses e anos mostram meses persas com marcadores de limite BC/10k)
- **Indiano (Saka)** — `calendarLocale="hi-IN"` (Índia; painéis de meses e anos mostram meses Saka com marcadores de limite BC/10k)

Veja [Utilitários de localização de datas](/components/utilities#date-localization) para o mapeamento completo de calendários.

### Hábitos de locale Gregoriano

Locales que resolvem para o calendário Gregoriano ainda seguem seus próprios hábitos de idioma para o cabeçalho de semana do popup, nomes de dias úteis e ordenação de datas. O início da semana segue os dados de semana do ICU (`Intl.Locale.getWeekInfo`):

| Locale | Escrita | Início da semana | Notas |
|--------|--------|-----------|-------|
| `vi-VN` (Vietnamita) | Latina | Segunda-feira (Thứ 2) | Cabeçalhos de dias úteis usam rótulos estreitos |
| `ms-MY` (Malaio) | Latina | Segunda-feira (Isnin) | |
| `id-ID` (Indonésio) | Latina | Domingo (Minggu) | |
| `lo-LA` (Lao) | Lao | Domingo | Laos usa oficialmente o calendário Budista (ພ.ສ.), mas o provedor Budista cobre apenas `th-*`, então `lo-LA` resolve para Gregoriano |
| `my-MM` (Birmanês) | Myanmar | Domingo (တနင်္ဂနွေ) | Mianmar usa oficialmente o calendário Birmanês, mas nenhum provedor o cobre, então `my-MM` resolve para Gregoriano |
| `mn-MN` (Mongol) | Cirílica | Segunda-feira (Даваа) | |
| `de-DE` (Alemão) | Latina | Segunda-feira (Montag) | Dias ordinais com ponto (10. Juni) |
| `nl-NL` (Holandês) | Latina | Segunda-feira (maandag) | Nomes de meses em minúsculas |
| `fr-FR` (Francês) | Latina | Segunda-feira (lundi) | Rótulos estreitos de dias úteis (L, M, M, J, V, S, D) |
| `ru-RU` (Russo) | Cirílica | Segunda-feira (понедельник) | Meses genitivos; ano marcado com "г." |
| `es-ES` (Espanhol) | Latina | Segunda-feira (lunes) | Conectivo "de" (10 de junio de 2025) |
| `pt-BR` (Português do Brasil) | Latina | Domingo (domingo) | Nomes de meses em minúsculas |
| `it-IT` (Italiano) | Latina | Segunda-feira (lunedì) | Nomes de meses em minúsculas |
| `tr-TR` (Turco) | Latina | Segunda-feira (Pazartesi) | Ordem data primeiro com dia da semana no final (10 Haziran 2025 Salı) |
| `pl-PL` (Polonês) | Latina | Segunda-feira (poniedziałek) | Meses genitivos; rótulos estreitos de dias úteis (p, w, ś, c, p, s, n) |
| `uk-UA` (Ucraniano) | Cirílica | Segunda-feira (понеділок) | Meses genitivos; ano marcado com "р." |
| `en-US` (Inglês, EUA) | Latina | Domingo | Ordem mês primeiro (June 10, 2025) |
| `en-GB` (Inglês, GB) | Latina | Segunda-feira | Ordem dia primeiro (10 June 2025) |

### Painéis de calendário

Os painéis de meses e anos do popup são construídos sobre um
esqueleto compartilhado de caminhada e reancoragem (`DateLocaleNotGregorianHelper`); calendários gregorianos e julianos
(Japonês, Minguo, Budista) adicionam o tratamento de mês curto de 1582/10 via
`DateLocaleGregorianAndJulianHelper`.

- **Japonês** — painéis completos de anos e meses; os meses são baseados em eras, então um
  mês mostra a era de seu primeiro dia quando difere da do mês anterior
  (janeiro sempre mostra a era do ano) mais os nomes adicionais de era
  que aparecem dentro do mês — por exemplo 1989/01 (Shōwa→Heisei no
  dia 7) e 1926/12 (Taishō→Shōwa no dia 25). O painel de anos trabalha no
  ano sequencial (= ano Gregoriano, com correções de limite pré-reforma)
  e propaga a era para frente pelos anos; os únicos
  anos com três eras são 1387 (元中/至徳/嘉慶) e 749
  (天平/天平感宝/天平勝宝), ambos de sobreposição de eras Nanboku-chō, tratados
  explicitamente. O único mês com três eras é 1387/8; o mês curto de 1582/10
  (21 dias, dias 5-14 pulados) é tratado pelo auxiliar compartilhado
  Gregoriano-e-Juliano.
- **Minguo / Budista** — painéis completos de anos e meses, incluindo o limite de era
  (Minguo −1 ↔ 1), a travessia da reforma de 1582 e os limites do calendário.
- **Indiano (Saka)** — painéis completos de anos e meses; os limites Saka
  [−78, 9921] deixam anos parciais em ambas as pontas, então os meses 1-9 de −78 são marcados
  como `bc` e os meses 11-12 de 9921 são marcados como `y10k`.
- **Persa** — painéis completos de anos e meses; os limites persas [−621, 9378]
  deixam anos parciais em ambas as pontas, então os meses 1-9 de −621 são marcados como `bc` e
  os meses 11-12 de 9378 são marcados como `y10k`.
- **Islâmico (tabular / civil / Umalqura)** — painéis completos de anos e meses;
  os limites islâmicos [−640, 9666] deixam anos parciais em ambas as pontas, então os meses
  1-4 de −640 são marcados como `bc` e os meses 5-12 de 9666 são marcados como `y10k`. O
  painel de anos caminha 353 dias por ano de calendário (anos islâmicos têm 354/355
  dias) e recua para Muharram 1 pelo mês de pouso; no limite inferior
  sua primeira célula ancora em −640/1/1 (Gregoriano 1 AC 8/17), antes
  dos primeiros dias representáveis do calendário — esperado, como a âncora persa −621/1/1.
- **Copta / Etíope** — painéis completos de anos e meses; o painel de meses mostra
  **13 células de mês** (12 meses de 30 dias mais o mês intercalar de 5/6 dias).
  Os limites coptas [−284, 9716] deixam anos parciais em ambas as pontas, então os meses
  1-4 de −284 são marcados como `bc` e os meses 3-13 de 9716 são marcados como `y10k`; os
  limites etíopes (B.I. 5493–5500, A.I. 1–9992) similarmente marcam os meses 1-4 de
  5493 como `bc` e os meses 3-13 de 9992 como `y10k`.

- **Hebraico** — painéis completos de anos e meses; os limites hebraicos [3761, 13760]
  deixam anos parciais em ambas as pontas, então os meses 1-3 de 3761 são marcados como `bc`
  e os meses 3-12 de 13760 são marcados como `y10k`. Os meses são numerados na
  sequência civil começando em Tishrei; em um ano bissexto Adar é dividido em
  Adar I / Adar II e a grade acrescenta um 13º mês (Elul). O painel de anos
  caminha 353 dias por ano de calendário e corrige o ano iterativamente
  (anos hebraicos têm 353/354/355 dias, anos bissextos 383/384/385), avançando
  355 dias por ano com um salto de mês bissexto.

Cada célula do painel de anos contém o **primeiro dia de seu ano de calendário** na semântica do ICU;
nas bordas do calendário a data da célula pode cair fora do intervalo Gregoriano
[0001, 9999] (por exemplo Minguo −1911/1/1 e Saka −78/1/1 ancoram em 1 AC) —
isso é esperado. Clicar em uma célula aplica o deslocamento de ano da célula à data de
estado e nunca usa a data da célula diretamente.

### Exibição de era e detecção de mês com várias eras

Ao usar o **calendário Japonês** (`ja-JP`), um único mês de calendário pode abranger duas eras. Isso ocorre quando uma transição de era japonesa cai dentro de um mês Gregoriano, por exemplo 1912/07 (Meiji→Taishō no dia 30), 1989/01 (Shōwa→Heisei no dia 8), 2019/05 (Heisei→Reiwa no dia 1) ou a transição `至徳`/`嘉慶` em agosto de 1387.

Os métodos `yearHeaderLabel`, `monthHeaderLabel` e `eraOfDays` em `HxDateTimePickerStateRef` delegam a `DateLocaleUtils`, que encaminha chamadas não gregorianas ao plugin `DateLocaleNotGregorianProvider` correspondente (por exemplo, `DateJapaneseUtils` para japonês). A implementação de `eraOfDays` do plugin:

1. Verifica se o primeiro e o último dia do mês exibido pertencem a eras diferentes usando `DateLocaleFormatUtils.formatDateInNumeric()`.
2. Se diferirem, realiza uma **busca binária** sobre os dias do mês para encontrar o dia exato da fronteira em que a era muda.
3. A busca binária funciona verificando repetidamente a era do dia do meio:
   - Se o dia do meio ainda estiver na primeira era, busca a metade direita.
   - Se o dia do meio estiver na nova era, registra-o como fronteira candidata e busca a metade esquerda.
4. Uma vez encontrado, o dia da fronteira é marcado com o novo rótulo de era em um `Map<Date, string>`.

Existe um caso especial fixo no código para a transição `至徳`/`嘉慶` em agosto de 1387, onde a detecção de era da API Intl produz resultados ambíguos.

## Limites e exportações

- Não há props `min` / `max` de data nem props `step` de hora. Os únicos limites são o intervalo Gregoriano fixo 0001–9999; campos de hora aceitam qualquer inteiro permitido por `@iu23z` / `@iu59z` / `@iu59z`.
- O painel de anos mostra 25 anos por página.
- A largura do popup **não** é forçada a igualar o gatilho (`sameWidthAtMinimum: false`).
- Auxiliares exportados: `redressFirstDayOfWeek`, `redressWeekendDays`, `HxDateTimeUtils` e os tipos de props do popup. (Os tipos de estado do popup são internos e não são reexportados pelo barrel do pacote.)

## Ref de estado interno

`useHxDateTimePickerPopupStateRef` é o hook central de gerenciamento de estado do popup do seletor de datetime. Ele expõe o seguinte:

| Método | Descrição |
|--------|-------------|
| `modelValue()` | Obtém o valor do modelo (ou `null`/`undefined` quando vazio) |
| `stateValue()` | Obtém o valor do estado interno (preenchido; pode diferir do modelo após navegação) |
| `formatted()` | Obtém rótulos formatados (era, ano, mês, dia, dias úteis) |
| `yearHeaderLabel(era, year)` | Obtém o rótulo de ano para o cabeçalho |
| `monthHeaderLabel(era, year, month)` | Obtém o rótulo de mês para o cabeçalho |
| `eraOfDays(days)` | Obtém rótulos de era por dia (para exibição de mês com várias eras) |
| `isPreviousYearAllowed(firstDayOfCurrentMonthOfGregory)` / `isNextYearAllowed(…)` / `isPreviousMonthAllowed(…)` / `isNextMonthAllowed(…)` | Verifica os limites de navegação do calendário contra o mês exibido |
| `currentDatePanel()` | Obtém o painel atual (`'days'` / `'months'` / `'years'`) |
| `switchDatePanel(panel, notifyEvent)` | Troca o painel de data |
| `gregorian()` | Verifica se o modo Gregoriano está ativo |
| `language()` | Obtém o código do idioma atual |
| `weekdays()` | Calcula rótulos de dias úteis para a grade |
| `days(weekdays)` | Calcula células de dia para a grade de calendário |
| `months()` | Calcula células de mês para o painel de meses |
| `years()` | Calcula células de ano para o painel de anos |
| `changeYear(yearOffset, applyToModel)` | Navega por deslocamento de ano |
| `changeMonth(monthOffset, applyToModel)` | Navega por deslocamento de mês |
| `changeDayTo(year, month, day, applyToModel, force)` | Seleciona um dia específico; `force` confirma mesmo no modo de sincronização `'default'` |
| `changeTimeTo(hour, minute, second, applyToModel)` | Define os campos de hora |
| `syncValueImmediate()` | Se `valueSyncMode` é `'immediate'` |
| `syncToModel()` | Confirma o estado atual no modelo |
| `clearModelValue()` | Limpa o valor do modelo |
| `clearState()` | Limpa todo o estado em cache; o próximo acesso relê do modelo |

## Sistema interno de eventos

O seletor usa `EventEmitter` para a comunicação entre gatilho e popup:

| Evento | Descrição |
|-------|-------------|
| `EvtHxDateTimePicker_ValueChange` | Valor selecionado no painel |
| `EvtHxDateTimePicker_ValueClear` | Valor limpo |
| `EvtHxDateTimePicker_ClosePopup` | Fechamento do popup solicitado |
| `EvtHxDateTimePicker_GetPicker` | Obter o nó DOM do seletor |
| `EvtHxDateTimePicker_SwitchDatePanel` | Alternar entre os painéis de dias / meses / anos |
| `EvtHxDateTimePicker_DaySelected` | Uma célula de dia foi selecionada |
| `EvtHxDateTimePicker_MonthSelected` | Uma célula de mês foi selecionada |
| `EvtHxDateTimePicker_MonthMoved` | Navegação de mês solicitada |
| `EvtHxDateTimePicker_YearSelected` | Uma célula de ano foi selecionada |
| `EvtHxDateTimePicker_YearMoved` | Navegação de ano solicitada |
| `EvtHxDateTimePicker_ArrowKey` | Tecla de seta pressionada |
| `EvtHxDateTimePicker_SelectHovered` | Selecionar a célula atualmente em hover |
| `EvtHxDateTimePicker_HoverChange` | Destaque de hover movido |

## Linha de entrada de hora

Quando o padrão tem uma parte de hora, o popup exibe uma linha de entrada de hora entre o painel de dias e o rodapé: entradas inteiras para os campos de hora incluídos no formato de exibição (`h` hora, `n` minuto, `s` segundo — por exemplo `:h`, `:hn` ou `:hns`; hora/minuto/segundo usam `@iu23z` / `@iu59z` / `@iu59z`), unidas por dois-pontos estáticos e estilizadas como um único controle, além de três atalhos de hora: **Início** (`00:00:00`), **Meio-dia** (`12:00:00`) e **Fim** (`23:59:59`).

- Digitar o segundo dígito de um campo avança automaticamente o foco para o próximo campo
- Dígitos fora do intervalo (por exemplo `66` para minuto) são rejeitados pelo kit de inteiros e nunca avançam
- Um campo esvaziado mostra `00` ao perder o foco
- Os botões de atalho preenchem apenas os campos presentes no formato de exibição; campos ausentes mantêm seu valor do modelo

## Sincronização de valor

Por padrão (`valueSyncMode: 'default'`), as edições do popup são um **rascunho**: escolher um dia, navegar por anos/meses, o botão de hoje e edições de hora apenas atualizam o estado do painel.

- Com uma parte de hora, apenas o botão **OK** confirma o valor inteiro do painel e fecha o popup; clicar em um dia atualiza o rascunho.
- Sem uma parte de hora, clicar em um dia confirma imediatamente e fecha o popup.
- Com `valueSyncMode: 'immediate'`, cada edição sincroniza com o modelo imediatamente, e o botão OK não é exibido.

O botão **Limpar** esvazia o modelo e fecha o popup — limpar é uma ação terminal, então o rascunho não pode ser confirmado depois.

## Navegação por teclado

O popup é totalmente operável por teclado. Enquanto está aberto, o foco real se move para o contêiner do popup e a célula atual da grade é um destaque visual (mesmo padrão das opções de select); as setas movem o destaque, e Enter/Espaço selecionam a célula destacada. O hover do mouse conduz o mesmo destaque, então o elemento sob o mouse e o alvo do teclado sempre permanecem sincronizados.

- **Enter** — Abre o popup (quando `enterToOpenPopup` está definido); enquanto aberto, seleciona a célula destacada da grade
- **Space** — Abre o popup (quando `spaceToOpenPopup` está definido, padrão); enquanto aberto, seleciona a célula destacada da grade
- **Arrow Up / Down** no gatilho — Abre o popup diretamente
- **Delete / Backspace (Mac)** no gatilho — Limpa o valor quando `clearable`
- **Troca de painel** — Os rótulos de cabeçalho de mês/ano trocam o painel da grade; selecionar um mês (Enter/Espaço/clique) volta ao painel de dias, selecionar um ano vai ao painel de meses, com o destaque reposicionado para a célula de estado do novo painel
- **Escape** — Fecha o popup, o foco retorna à entrada
- **Teclas de seta** — Movem o destaque na grade de dias/meses/anos (esquerda/direita ±1 célula, cima/baixo ±1 linha; a primeira coluna à esquerda dá a volta para a linha anterior, a última coluna à direita para a linha seguinte; células BC/y10k são puladas; o 12º mês para baixo vai ao 13º mês)
- **Primeira linha para cima** — Sai da grade para o rótulo de mês/ano do cabeçalho; **última linha para baixo** — vai para a primeira entrada de hora (quando existe uma parte de hora) ou o botão Hoje
- **Tab / Shift+Tab** — Movem pelos blocos do painel (cabeçalho → grade → linha de hora → rodapé) e dentro deles; o Tab no final do rodapé flui naturalmente para fora do popup (o mesmo que o filtro do select), o Shift+Tab no início do cabeçalho retorna à entrada
- **Entradas de hora** — Digite dígitos (avança automaticamente pelos campos de minuto/segundo quando o formato os inclui, caso contrário para o botão rápido de início do dia); no cursor 0, esquerda move para o campo anterior, no fim, direita move para o próximo campo ou botão rápido

## Configuração global

```ts
import { configHxDateTimePicker } from '@hxbl/components';
configHxDateTimePicker({
  clearable: true,
  firstDayOfWeek: 'mon',
  todayKey: '~MyApp.Now',
});
```

Opções de configuração disponíveis:

| Opção | Tipo | Padrão | Descrição |
|--------|------|---------|-------------|
| `valueFormat` | `HxDateTimeRelatedFormat` | `'y/m/dTh:n:s'` | Formato de valor padrão |
| `clearable` | `boolean` | `false` | Exibe botão de limpar |
| `firstDayOfWeek` | `'sun' \| 'mon' \| 'default'` | `'default'` | Primeiro dia da semana |
| `weekendDays` | `HxDateWeekendDays` | `'default'` | Dias de fim de semana |
| `forceGregorian` | `boolean` | `true` | Quando `true`, omitir `calendarLocale` força o Gregoriano e ignora o idioma do app. Defina como `false` para seguir o calendário do idioma do contexto |
| `enterToOpenPopup` | `boolean` | `false` | Abre o popup com Enter |
| `spaceToOpenPopup` | `boolean` | `true` | Abre o popup com Espaço |
| `zIndex` | `number` | — | Base do z-index do popup |
| `gapToEdge` | `number` | — | Distância do popup até a borda da viewport |
| `placeholderKey` | `string` | `'~HxCommon.DtpPlaceholder'` | Chave de i18n do placeholder |
| `placeholder` | `boolean` | `true` | Exibe placeholder |
| `todayKey` | `string` | `'~HxCommon.DtpTodayButton'` | Chave de i18n do botão "Hoje" |
| `clearKey` | `string` | `'~HxCommon.ClearButton'` | Chave de i18n do botão "Limpar" |
| `confirmKey` | `string` | `'~HxCommon.OkButton'` | Chave de i18n do botão "Confirmar" |
| `valueSyncMode` | `'default' \| 'immediate'` | `'default'` | Se as edições sincronizam com o modelo imediatamente |
| `startOfDayKey` / `noonOfDayKey` / `endOfDayKey` | `string` | `'~HxCommon.DtpStartOfDayButton'` / `'~HxCommon.DtpNoonOfDayButton'` / `'~HxCommon.DtpEndOfDayButton'` | Rótulos de atalho de hora |

## Calendário Japonês com várias eras: detalhe da busca binária

O calendário Japonês pode ter transições de era no meio do mês. Ao exibir uma visão mensal no popup de calendário com `calendarLocale="ja-JP"`, o método `eraOfDays` da ref de estado delega para `DateLocaleUtils.eraOfDays()`, que encaminha para `DateJapaneseUtils.eraOfDays()` — a implementação do plugin `DateLocaleNotGregorianProvider` japonês — para detectar meses com várias eras e identificar o dia da transição.

O algoritmo funciona da seguinte forma:

```
Input:  daysOfThisMonth — all days belonging to the current month
Output: Map<Date, string> — day → era label (empty map for single-era months)

1.  Take the first day and last day of the month.
2.  Format both in numeric form to get their era names:
      eraOfFirstDay, eraOfLastDay
3.  If eraOfFirstDay === eraOfLastDay → return empty map (single era).
4.  Otherwise, perform binary search over [0, daysOfThisMonth.length - 1]:
      a. Compute midpoint index.
      b. Format the midpoint day in numeric form to get its era.
      c. If midpoint era === eraOfFirstDay → search right half.
      d. If midpoint era !== eraOfFirstDay → record it as foundDay
         and search left half.
5.  Bind foundDay → eraOfLastDay in the result map.
6.  Return the map with era labels for days in the new era.
```

Uma substituição fixa no código trata a transição `至徳`/`嘉慶` em agosto de 1387 (calendário Juliano), onde `Intl.DateTimeFormat` pode produzir rótulos de era inconsistentes.

## Eventos DOM nativos

A entrada do gatilho e o popup encaminham a maioria dos eventos DOM padrão. Comumente usados: `onFocus`, `onBlur`. Alterações de valor são tratadas automaticamente pela vinculação `$model`/`$field`.

## Estado desabilitado

## Com validação

A validação é executada na alteração. Escolha uma data e depois limpe-a com o botão ×.

## Vários sistemas de calendário

O popup segue `calendarLocale`; o provedor de cada calendário não gregoriano precisa ser habilitado antes (`Date*Utils.enable()`). Abra qualquer seletor para ver o cabeçalho específico do calendário, os nomes dos meses e o tratamento de eras. A entrada numérica mantém o formato gregoriano `y/m/d`, a menos que `displayFormat` seja uma função.

## Data e hora

As partes de hora são detectadas a partir de `displayFormat`. Os popups abaixo adicionam colunas de hora / minuto / segundo e os atalhos Início / Meio-dia / Fim; o segundo seletor para nos minutos.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxDateTimePicker} from '@hxbl/components';

const model = ERO.reactive({date: '2026-12-09'});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 10, width: 240}}>
		<HxDateTimePicker $model={model} $field="date" displayFormat="@d/ymd" valueFormat="y/m/d" $disabled/>
		<HxDateTimePicker $model={model} $field="date" displayFormat="@d/ymd" valueFormat="y/m/d"/>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxDateTimePicker} from '@hxbl/components';

const model = ERO.reactive({date: '2026-12-09', datetime: '2026-12-09 10:30:00'});

export default () => (
	<div style={{display: 'flex', flexWrap: 'wrap', gap: 12}}>
		<HxDateTimePicker $model={model} $field="date" displayFormat="@d/ymd" valueFormat="y/m/d"/>
		<HxDateTimePicker $model={model} $field="datetime" displayFormat="@d/ymd :hns" valueFormat="y/m/dTh:n:s"/>
	</div>
);
```


#### Demo: calendars

```tsx
import {ERO} from '@hxbl/data';
import {Fragment} from 'react';
import {
	DateBuddhistUtils,
	DateChineseUtils,
	DateHebrewUtils,
	DateIslamicUmalquraUtils,
	DateJapaneseUtils,
	DateMinguoUtils,
	DatePersianUtils,
	HxDateTimePicker,
	HxLabel
} from '@hxbl/components';

DateJapaneseUtils.enable();
DateMinguoUtils.enable();
DateBuddhistUtils.enable();
DateChineseUtils.enable();
DateHebrewUtils.enable();
DateIslamicUmalquraUtils.enable();
DatePersianUtils.enable();

const model = ERO.reactive({
	ja: '2026-12-09',
	tw: '2026-12-09',
	th: '2026-12-09',
	zh: '2026-12-09',
	he: '2026-12-09',
	sa: '2026-12-09',
	fa: '2026-12-09'
});

const rows = [
	{label: 'Japanese', locale: 'ja-JP', field: 'ja'},
	{label: 'Minguo', locale: 'zh-TW', field: 'tw'},
	{label: 'Buddhist', locale: 'th', field: 'th'},
	{label: 'Chinese', locale: 'zh-CN', field: 'zh'},
	{label: 'Hebrew', locale: 'he-IL', field: 'he'},
	{label: 'Islamic (Umalqura)', locale: 'ar-SA', field: 'sa'},
	{label: 'Persian', locale: 'fa-IR', field: 'fa'}
];

export default () => (
	<div style={{display: 'grid', gridTemplateColumns: '130px 220px', rowGap: 10, alignItems: 'center'}}>
		{rows.map(row => { return <Fragment key={row.field}>
			<HxLabel text={row.label}/>
			<HxDateTimePicker
				$model={model}
				$field={row.field}
				calendarLocale={row.locale}
				displayFormat="@d/ymd"
				valueFormat="y/m/d"
			/>
		</Fragment>; })}
	</div>
);
```


#### Demo: time

```tsx
import {ERO} from '@hxbl/data';
import {HxDateTimePicker, HxFlex, HxLabel} from '@hxbl/components';

const model = ERO.reactive({
	withSeconds: '2026-12-09 10:30:45',
	minutesOnly: '2026-12-09 10:30'
});

export default () => (
	<HxFlex direction="dir-y" gapY="sm" alignItems="start" style={{width: 280}}>
		<HxLabel text="Hour / minute / second"/>
		<HxDateTimePicker $model={model} $field="withSeconds" displayFormat="@d/ymd :hns" valueFormat="y/m/dTh:n:s"/>
		<HxLabel text="Hour / minute"/>
		<HxDateTimePicker $model={model} $field="minutesOnly" displayFormat="@d/ymd :hn" valueFormat="y/m/dTh:n"/>
	</HxFlex>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckDateTimePicker} from '@hxbl/components';

const model = ERO.reactive({date: '2026-12-09'});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckDateTimePicker
			$model={model}
			$field="date"
			displayFormat="@d/ymd" valueFormat="y/m/d" clearable
			$check={{handle: (_event, m) => (m as {date?: string}).date ? void 0 : 'Date is required'}}
		/>
	</div>
);
```
