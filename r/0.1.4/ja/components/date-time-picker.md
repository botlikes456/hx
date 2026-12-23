# DateTimePicker

## 基本的な使い方

カレンダーベースのポップアップを備えた日時ピッカー。複数のカレンダー体系（グレゴリオ暦、和暦、民国暦、仏暦など）、i18n、キーボード操作をサポートします。

`HxWithCheckDateTimePicker` はバリデーションを追加します（[WithCheck](/components/with-check) を参照）。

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

`calendarLocale` は対応するプロバイダーが有効な場合にのみ有効になります（`DateJapaneseUtils.enable()` は move プロバイダーも登録します）。プロバイダーがない場合、ピッカーは静かにグレゴリオ暦にフォールバックします。

## Props

| Prop | 型 | デフォルト | 説明 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | リアクティブモデル |
| `$field` | `ModelPath<T> \| HxDataPath` | — | モデルフィールドパス |
| `displayFormat` | `HxDateTimePickerDisplayFormat` | — | 表示書式の文字列、パターン、または関数（関数は `UTCDate` を受け取ります） |
| `availableParts` | `HxDateTimeRelatedFormat` | 自動検出 | 利用可能な日時部分（日付、時刻、または両方）。検出は書式文字列を読み取ります; 関数の `displayFormat` の場合はグローバルな `datetimeValueFormat` にフォールバックするため、高度な関数書式では `availableParts` を明示的に渡してください |
| `defaultValue` | `HxDateTimeDefaultValuesInStr \| HxDateTimeValue` | — | モデルが空のときのデフォルト値 |
| `valueFormat` | `HxDateTimeRelatedFormat` | `'y/m/dTh:n:s'` | モデルバインディング用の値書式（グローバルな `datetimeValueFormat` にフォールバック） |
| `firstDayOfWeek` | `'sun' \| 'mon' \| 'default'` | `'default'` | 週の最初の曜日 |
| `weekendDays` | `HxDateWeekendDays \| 'default'` | `'default'` | 週末の曜日の設定 |
| `calendarLocale` | `'gregory' \| HxLanguageCode` | — | 特定のロケールまたはグレゴリオ暦を強制 |
| `enterToOpenPopup` | `boolean` | `false` | Enter キーでポップアップを開く |
| `spaceToOpenPopup` | `boolean` | `true` | Space キーでポップアップを開く |
| `popupPosition` | `'top' \| 'bottom'` | — | 自動検出せずにポップアップをトリガーの下 / 上に強制 |
| `popupAlignTo` | `'left' \| 'right'` | — | トリガーとの水平方向の配置を強制; 論理方向のため RTL では反転 |
| `clearable` | `boolean` | `false` | クリアボタンを表示 |
| `placeholder` | `boolean` | `true` | 空のときにプレースホルダーを表示 |
| `placeholderKey` | `ReactNode` | `'~HxCommon.DtpPlaceholder'` | プレースホルダーテキスト |
| `calendarIcon` | `ReactNode` | — | カスタムカレンダーアイコン |
| `todayKey` | `ReactNode` | `'~HxCommon.DtpTodayButton'` | 「Today」フッターボタンのラベル; 当日の 0 時を選択します |
| `clearKey` | `ReactNode` | `'~HxCommon.ClearButton'` | 「Clear」ボタンのラベル |
| `confirmKey` | `ReactNode` | `'~HxCommon.OkButton'` | 「Confirm」ボタンのラベル（`valueSyncMode !== 'immediate'` のときに表示） |
| `startOfDayKey` | `ReactNode` | `'~HxCommon.DtpStartOfDayButton'` | 「Start」時刻ショートカットのラベル |
| `noonOfDayKey` | `ReactNode` | `'~HxCommon.DtpNoonOfDayButton'` | 「Noon」時刻ショートカットのラベル |
| `endOfDayKey` | `ReactNode` | `'~HxCommon.DtpEndOfDayButton'` | 「End」時刻ショートカットのラベル |
| `valueSyncMode` | `'default' \| 'immediate'` | `'default'` | `'default'` はポップアップの編集をドラフトとして保持し、日をクリックするか OK で確定します; `'immediate'` はすべての編集を即座にモデルへ同期します |
| `zIndex` | `number` | — | ポップアップの z-index |
| `gapToEdge` | `number` | — | ポップアップとビューポートの端との最小間隔 |

モデル値は `Date` インスタンスでもかまいません; ローカル時刻の getter を通じて読み取られます。`valueFormat` でパースできない値は、生の文字列ではなくプレースホルダーをレンダリングします。

## サポートされる日付範囲

日時ピッカーは **0001/01/01** から **9999/12/31** までの固定のグレゴリオ暦範囲で動作します。この境界はすべてのカレンダー体系に適用されます。

### グローバル境界

| 境界 | グレゴリオ暦の日付 | 動作 |
|----------|---------------|----------|
| 下限 | 0001/01/01 | 西暦紀元。年 1 には前年がありません。年 1 の 1 月には前月がありません。年 0 は存在しません（紀元前 1 年 → 紀元 1 年）。 |
| 上限 | 9999/12/31 | 表現可能な最大の日付。年 9999 には翌年がありません。年 9999 の 12 月には翌月がありません。 |

いずれかの境界に達すると、ポップアップヘッダーの対応する**前年/翌年および前月/翌月のナビゲーションボタンが無効**になります。

### 非グレゴリオ暦カレンダー

非グレゴリオ暦カレンダーは、ナビゲーションの境界を同じグレゴリオ暦の紀元（0001/01/01）と上限（9999/12/31）に、自身のカレンダー表現でマッピングします。各カレンダーは境界の部分月ウィンドウを考慮した正確な日レベルのしきい値を実装しています:

| カレンダー | 下限（カレンダー日付） | 上限（カレンダー日付） |
|----------|---------------------------|---------------------------|
| グレゴリオ暦 | 0001/01/01 | 9999/12/31 |
| 和暦 | 1/01/03 | 9999/12/31 |
| 民国暦 | −1911/01/03 | 8088/12/31 |
| 仏暦 | 544/01/03 | 10542/12/31 |
| ヘブライ暦 | 3761/04/18 | 13760/02/28 |
| イスラム暦（表形式） | −640/05/20 | 9666/03/30 |
| イスラム暦（市民） | −640/05/18 | 9666/04/02 |
| イスラム暦（Umalqura） | −640/05/18 | 9666/04/02 |
| ペルシャ暦 | −621/10/11 | 9378/10/10 |
| コプト暦 | −284/05/08 | 9716/02/21 |
| エチオピア暦 | 5493/05/08 | 9992/02/21 |
| インド暦（サカ） | −78/10/11 | 9921/10/10 |

> **これら 3 つが 01/03 から始まる理由:** 和暦、民国暦、仏暦のカレンダーは 1582 年のグレゴリオ暦改暦以前にユリウス暦を使用していました。ユリウス暦の余分な閏年により +12 日のずれが蓄積し、1582 年の改暦で 10 日が取り除かれた結果、紀元時点で正味 +2 日のオフセットが残りました。そのためカレンダーの 01/01–02 はグレゴリオ暦の紀元前 12/30–31 にマップされ（西暦紀元にクランプ）、**01/03** がグレゴリオ暦 0001/01/01 にマップされる最初の日です。

> **注:** イスラム暦の変種（表形式、市民、Umalqura）は、共有の `DateMoveAnyMonthsProvider` スーパークラス（インド暦とペルシャ暦が使うのと同じ 12 か月メカニズム）を通じて年/月の**移動操作**（`moveYear`/`moveMonth`）を実装し、月パネルと年パネルの両方を共有パネルスケルトンで構築します。

### パースと書式入力の動作

日付のパースと書式入力コンポーネントは、ピッカーとは範囲境界の扱いが異なります:

| レイヤー | 範囲バリデーション |
|-------|-----------------|
| `DateParseUtils.parseValue` | 意味論的な検証なし。任意の数字値を受け付けます（例: 月 `"61"` も受け付けます）。文字列構造（区切り文字の一致、末尾の文字）のみを検証します。 |
| `DateParseUtils.fromParsed` / `toParsed` | 年は `[0, 9999]`、その他の部分は `[0, 99]` にクランプします。月 ≤ 12 や日 ≤ 31 は検証しません。 |
| `HxFormatInput`（日時） | 構造検証のみ: フィールドごとの桁数（年=4、その他=2）と区切り文字の位置。**範囲検証はありません** — `2024/13/40` は受け付けられ、そのまま書き込まれます。 |
| 負の数 | サポートされません。`-` は符号ではなく日付の区切り文字として扱われます。 |

### FormatInput へのフォールバック

表示書式に完全な日付が含まれていない場合（`y`/`m`/`d` がすべて存在ない — 例: 時刻のみや年月の書式）、カレンダーポップアップは表示できません。ピッカーは例外をスローする代わりに、素の `HxFormatInput` に降格します。これは機能的に時刻のみのモードというよりも、ソフトな設定ミスの指標です。

フォールバックのパターンは `displayFormat` の形式によって異なります:

- `@d` で始まる文字列は、そのまま入力パターンとして使用されます。
- dayjs 文字列または関数は、検出された部分から再構築され、`availableParts` が提供されている場合はそれに制限されます; それ以外の場合は共通デフォルト（`y/m/dTh:n:s`）が使用されます。

フォールバックは矛盾した時刻部分（`hasSecond && !hasMinute && !hasHour`、または `hasMinute && !hasHour`）でも発生します。カレンダーポップアップを得るには、完全な日付の表示書式を使用するか（dayjs/関数形式では `availableParts` を明示的に設定して）ください。

## カレンダー体系

日時ピッカーは `calendarLocale` props を通じて複数のカレンダー体系をサポートします。先に対応するプロバイダーを有効にしてください（`Date*Utils.enable()`）; 無効にするとマッピングが削除されます。

- **グレゴリオ暦**（デフォルト）— `calendarLocale="gregory"` または省略
- **和暦** — `calendarLocale="ja-JP"`（元号ベース: 令和、平成、昭和など）。`@d` パターンの場合、入力ボックスは数値のグレゴリオ暦 `y/m/d` を表示します; 元号テキストはポップアップヘッダーと `formatted()` の出力に現れます。入力に元号を表示する必要がある場合は、表示書式関数を使用してください。
- **民国暦** — `calendarLocale="zh-TW"`（台湾）
- **仏暦** — `calendarLocale="th"`（タイ）
- **中国暦** — `calendarLocale="zh-CN"` / `zh` / `zh-Hans`（`zh-TW` を除く）
- **韓国暦** — `calendarLocale="ko-KR"` / `ko`（プロバイダーはロケールを受け付けますがグレゴリオ暦を使用します）
- **コプト暦** — `calendarLocale="ar-EG"`（エジプト、殉教者紀元）
- **エチオピア暦** — `calendarLocale="am-ET"` または `"ti-ET"`（エチオピア/エリトリア、受肉紀元）
- **ヘブライ暦** — `calendarLocale="he-IL"`（イスラエル）
- **イスラム暦（表形式）** — `calendarLocale="ar-DZ"` / `ar-MA` / `ar-TN`
- **イスラム暦（市民）** — `calendarLocale="ar-AE"` / `ar-BH` / `ar-IQ` / `ar-KW` / `ar-LB` / `ar-QA` / `ar-SY`
- **イスラム暦（Umalqura）** — `calendarLocale="ar-OM"` / `ar-SA` / `ar-SD` / `ar-YE`
- **ペルシャ暦** — `calendarLocale="fa-IR"`（イラン; 月と年のパネルは紀元前/10k の境界マーカー付きでペルシャ語の月を表示します）
- **インド暦（サカ）** — `calendarLocale="hi-IN"`（インド; 月と年のパネルは紀元前/10k の境界マーカー付きでサカ暦の月を表示します）

完全なカレンダーマッピングについては [日付ローカライゼーションのユーティリティ](/components/utilities#date-localization) を参照してください。

### グレゴリオ暦ロケールの慣習

グレゴリオ暦に解決されるロケールでも、ポップアップの週ヘッダー、曜日名、日付順序には独自の言語慣習が適用されます。週の開始は ICU の週データ（`Intl.Locale.getWeekInfo`）に従います:

| ロケール | 文字体系 | 週の開始 | 備考 |
|--------|--------|-----------|-------|
| `vi-VN`（ベトナム語） | ラテン文字 | 月曜（Thứ 2） | 曜日ヘッダーは短縮ラベルを使用 |
| `ms-MY`（マレー語） | ラテン文字 | 月曜（Isnin） | |
| `id-ID`（インドネシア語） | ラテン文字 | 日曜（Minggu） | |
| `lo-LA`（ラオ語） | ラオ文字 | 日曜 | ラオスは公式には仏暦（ພ.ສ.）を使用していますが、仏暦プロバイダーは `th-*` のみをカバーするため、`lo-LA` はグレゴリオ暦に解決されます |
| `my-MM`（ビルマ語） | ミャンマー文字 | 日曜（တနင်္ဂနွေ） | ミャンマーは公式にはビルマ暦を使用していますが、それをカバーするプロバイダーがないため、`my-MM` はグレゴリオ暦に解決されます |
| `mn-MN`（モンゴル語） | キリル文字 | 月曜（Даваа） | |
| `de-DE`（ドイツ語） | ラテン文字 | 月曜（Montag） | 点付き序数日（10. Juni） |
| `nl-NL`（オランダ語） | ラテン文字 | 月曜（maandag） | 小文字の月名 |
| `fr-FR`（フランス語） | ラテン文字 | 月曜（lundi） | 短縮曜日ラベル（L, M, M, J, V, S, D） |
| `ru-RU`（ロシア語） | キリル文字 | 月曜（понедельник） | 生格の月名; 年は "г." で示されます |
| `es-ES`（スペイン語） | ラテン文字 | 月曜（lunes） | "de" の接続語（10 de junio de 2025） |
| `pt-BR`（ブラジルポルトガル語） | ラテン文字 | 日曜（domingo） | 小文字の月名 |
| `it-IT`（イタリア語） | ラテン文字 | 月曜（lunedì） | 小文字の月名 |
| `tr-TR`（トルコ語） | ラテン文字 | 月曜（Pazartesi） | 日付優先の順序で末尾に曜日（10 Haziran 2025 Salı） |
| `pl-PL`（ポーランド語） | ラテン文字 | 月曜（poniedziałek） | 生格の月名; 短縮曜日ラベル（p, w, ś, c, p, s, n） |
| `uk-UA`（ウクライナ語） | キリル文字 | 月曜（понеділок） | 生格の月名; 年は "р." で示されます |
| `en-US`（英語、US） | ラテン文字 | 日曜 | 月優先の日付順序（June 10, 2025） |
| `en-GB`（英語、GB） | ラテン文字 | 月曜 | 日優先の日付順序（10 June 2025） |

### カレンダーパネル

ポップアップの月と年のパネルは、共有の walk-and-re-anchor スケルトン（`DateLocaleNotGregorianHelper`）で構築されています; グレゴリオ暦およびユリウス暦のカレンダー（和暦、民国暦、仏暦）は `DateLocaleGregorianAndJulianHelper` を介して 1582/10 の短い月の処理を追加します。

- **和暦** — 年と月のパネルを完全に備えます; 月は元号ベースなので、月は前月の元号と異なる場合は初日の元号（1 月は常にその年の元号）を表示し、さらに月内に現れる追加の元号名も表示します — 例: 1989/01（7 日に昭和→平成）や 1926/12（25 日に大正→昭和）。年パネルは連続する年（= グレゴリオ暦の年、改暦前の境界補正付き）で動作し、元号を年をまたいで前方に伝播します; 3 つの元号を持つ年は 1387（元中/至徳/嘉慶）と 749（天平/天平感宝/天平勝宝）のみで、どちらも南北朝の元号重複であり、明示的に処理されています。3 つの元号を持つ月は 1387/8 のみです; 1582/10 の短い月（21 日、5–14 日がスキップ）は共有のグレゴリオ・ユリウスヘルパーで処理されます。
- **民国暦 / 仏暦** — 年と月のパネルを完全に備え、元号の境界（民国 −1 ↔ 1）、1582 年の改暦の跨ぎ、カレンダーのクランプを含みます。
- **インド暦（サカ）** — 年と月のパネルを完全に備えます; サカ暦の境界 [−78, 9921] は両端に部分年を残すため、−78 の月 1–9 は `bc`、9921 の月 11–12 は `y10k` とマークされます。
- **ペルシャ暦** — 年と月のパネルを完全に備えます; ペルシャ暦の境界 [−621, 9378] は両端に部分年を残すため、−621 の月 1–9 は `bc`、9378 の月 11–12 は `y10k` とマークされます。
- **イスラム暦（表形式 / 市民 / Umalqura）** — 年と月のパネルを完全に備えます; イスラム暦の境界 [−640, 9666] は両端に部分年を残すため、−640 の月 1–4 は `bc`、9666 の月 5–12 は `y10k` とマークされます。年パネルはカレンダー年ごとに 353 日を歩み（イスラム暦の年は 354/355 日）、着地月を介してムハッラム 1 日に戻ります; 下端のクランプでは最初のセルが −640/1/1（グレゴリオ暦 紀元前 1 年 8/17）にアンカーされ、カレンダーの最初の表現可能な日より前になります — ペルシャ暦の −621/1/1 アンカーと同様に想定内です。
- **コプト暦 / エチオピア暦** — 年と月のパネルを完全に備えます; 月パネルは **13 か月セル**（12 か月 × 30 日 + 5/6 日の閏月）を表示します。コプト暦の境界 [−284, 9716] は両端に部分年を残すため、−284 の月 1–4 は `bc`、9716 の月 3–13 は `y10k` とマークされます; エチオピア暦の境界（B.I. 5493–5500、A.I. 1–9992）も同様に 5493 の月 1–4 を `bc`、9992 の月 3–13 を `y10k` とマークします。

- **ヘブライ暦** — 年と月のパネルを完全に備えます; ヘブライ暦の境界 [3761, 13760] は両端に部分年を残すため、3761 の月 1–3 は `bc`、13760 の月 3–12 は `y10k` とマークされます。月はティシュレーから始まる市民順で番号付けされます; 閏年ではアダールがアダール I / アダール II に分割され、グリッドは 13 番目の月（エルール）を追加します。年パネルはカレンダー年ごとに 353 日を歩み、年を反復的に補正します（ヘブライ暦の年は 353/354/355 日、閏年は 383/384/385 日）。年ごとに 355 日進み、閏月をスキップします。

各年パネルのセルは ICU の意味で**そのカレンダー年の初日**を保持します; カレンダーの端では、セルの日付がグレゴリオ暦の [0001, 9999] の範囲外になることがあります（例: 民国 −1911/1/1 とサカ −78/1/1 は紀元前 1 年にアンカーされます）— これは想定内です。セルをクリックすると状態の日付にセルの年オフセットが適用され、セルの日付を直接使用することはありません。

### 元号表示と複数元号月の検出

和暦（`ja-JP`）を使用する場合、1 つの暦月が 2 つの元号にまたがることがあります。これは日元号の変遷がグレゴリオ暦の月内に落ちる場合に発生します（例: 1912/07（30 日に明治→大正）、1989/01（8 日に昭和→平成）、2019/05（1 日に平成→令和）、または 1387 年 8 月の `至徳`/`嘉慶` の変遷）。

`HxDateTimePickerStateRef` の `yearHeaderLabel`、`monthHeaderLabel`、`eraOfDays` メソッドは `DateLocaleUtils` に委譲され、非グレゴリオ暦の呼び出しを対応する `DateLocaleNotGregorianProvider` プラグイン（例: 和暦なら `DateJapaneseUtils`）にルーティングします。プラグインの `eraOfDays` 実装:

1. `DateLocaleFormatUtils.formatDateInNumeric()` を使用して、表示中の月の初日と末日が異なる元号に属するかを確認します。
2. 異なる場合、月の日付に対して**二分探索**を実行し、元号が変わる正確な境界日を見つけます。
3. 二分探索は中点の日の元号を繰り返し確認することで機能します:
   - 中点がまだ最初の元号にある場合、右半分を探索します。
   - 中点が新しい元号にある場合、それを候補の境界として記録し、左半分を探索します。
4. 見つかると、境界日は新しい元号ラベルとともに `Map<Date, string>` でマークされます。

1387 年 8 月の `至徳`/`嘉慶` の変遷には特別なハードコードされたケースがあります。Intl API の元号検出が曖昧な結果を生むためです。

## 制限とエクスポート

- `min` / `max` の日付 props や時刻の `step` props はありません。境界は固定の 0001–9999 グレゴリオ暦範囲のみです; 時刻フィールドは `@iu23z` / `@iu59z` / `@iu59z` が許可する任意の整数を受け付けます。
- 年パネルは 1 ページあたり 25 年を表示します。
- ポップアップの幅はトリガーと等しく**強制されません**（`sameWidthAtMinimum: false`）。
- エクスポートされるヘルパー: `redressFirstDayOfWeek`、`redressWeekendDays`、`HxDateTimeUtils`、およびポップアップの prop 型。（ポップアップの状態型は内部用で、パッケージの barrel から再エクスポートされません。）

## 内部状態 Ref

`useHxDateTimePickerPopupStateRef` は日時ピッカーポップアップの中核となる状態管理フックです。次を公開します:

| メソッド | 説明 |
|--------|-------------|
| `modelValue()` | モデルから値を取得（空の場合は `null`/`undefined`） |
| `stateValue()` | 内部状態の値を取得（充足済み; ナビゲーション後はモデルと異なる場合があります） |
| `formatted()` | 書式化されたラベル（元号、年、月、日、曜日）を取得 |
| `yearHeaderLabel(era, year)` | ヘッダー用の年ラベルを取得 |
| `monthHeaderLabel(era, year, month)` | ヘッダー用の月ラベルを取得 |
| `eraOfDays(days)` | 日ごとの元号ラベルを取得（複数元号月の表示用） |
| `isPreviousYearAllowed(firstDayOfCurrentMonthOfGregory)` / `isNextYearAllowed(…)` / `isPreviousMonthAllowed(…)` / `isNextMonthAllowed(…)` | 表示中の月に対してカレンダーのナビゲーション境界を確認 |
| `currentDatePanel()` | 現在のパネルを取得（`'days'` / `'months'` / `'years'`） |
| `switchDatePanel(panel, notifyEvent)` | 日付パネルを切り替え |
| `gregorian()` | グレゴリオモードがアクティブか確認 |
| `language()` | 現在の言語コードを取得 |
| `weekdays()` | グリッド用の曜日ラベルを計算 |
| `days(weekdays)` | カレンダーグリッド用の日セルを計算 |
| `months()` | 月パネル用の月セルを計算 |
| `years()` | 年パネル用の年セルを計算 |
| `changeYear(yearOffset, applyToModel)` | 年オフセットで移動 |
| `changeMonth(monthOffset, applyToModel)` | 月オフセットで移動 |
| `changeDayTo(year, month, day, applyToModel, force)` | 特定の日を選択; `force` は `'default'` 同期モードでも確定します |
| `changeTimeTo(hour, minute, second, applyToModel)` | 時刻フィールドを設定 |
| `syncValueImmediate()` | `valueSyncMode` が `'immediate'` かどうか |
| `syncToModel()` | 現在の状態をモデルに確定 |
| `clearModelValue()` | モデル値をクリア |
| `clearState()` | すべてのキャッシュ状態をクリア; 次回アクセス時にモデルから再読み取り |

## 内部イベントシステム

ピッカーはトリガーとポップアップの通信に `EventEmitter` を使用します:

| イベント | 説明 |
|-------|-------------|
| `EvtHxDateTimePicker_ValueChange` | パネルで値が選択された |
| `EvtHxDateTimePicker_ValueClear` | 値がクリアされた |
| `EvtHxDateTimePicker_ClosePopup` | ポップアップの閉鎖が要求された |
| `EvtHxDateTimePicker_GetPicker` | ピッカーの DOM ノードを取得 |
| `EvtHxDateTimePicker_SwitchDatePanel` | 日 / 月 / 年のパネルを切り替え |
| `EvtHxDateTimePicker_DaySelected` | 日セルが選択された |
| `EvtHxDateTimePicker_MonthSelected` | 月セルが選択された |
| `EvtHxDateTimePicker_MonthMoved` | 月の移動が要求された |
| `EvtHxDateTimePicker_YearSelected` | 年セルが選択された |
| `EvtHxDateTimePicker_YearMoved` | 年の移動が要求された |
| `EvtHxDateTimePicker_ArrowKey` | 矢印キーが押された |
| `EvtHxDateTimePicker_SelectHovered` | 現在ホバーしているセルを選択 |
| `EvtHxDateTimePicker_HoverChange` | ホバーのハイライトが移動した |

## 時刻入力行

パターンに時刻部分がある場合、ポップアップは日パネルとフッターの間に時刻入力行を表示します: 表示書式に含まれる時刻フィールドの整数入力（`h` 時、`n` 分、`s` 秒 — 例: `:h`、`:hn`、`:hns`; 時/分/秒は `@iu23z` / `@iu59z` / `@iu59z` を使用）を静的なコロンでつなぎ、1 つのコントロールとしてスタイル設定し、さらに 3 つの時刻ショートカット: **Start**（`00:00:00`）、**Noon**（`12:00:00`）、**End**（`23:59:59`）を備えます。

- フィールドの 2 桁目を入力すると、フォーカスが次のフィールドへ自動的に進みます
- 範囲外の桁（例: 分に `66`）は整数キットによって拒否され、進みません
- 空にしたフィールドはフォーカスが外れると `00` を表示します
- ショートカットボタンは表示書式に存在するフィールドのみを埋めます; 存在しないフィールドはモデル値を維持します

## 値の同期

デフォルト（`valueSyncMode: 'default'`）では、ポップアップの編集は**ドラフト**です: 日の選択、年/月の移動、今日ボタン、時刻の編集はパネルの状態のみを更新します。

- 時刻部分がある場合、**OK** ボタンのみがパネル全体の値を確定してポップアップを閉じます; 日をクリックするとドラフトが更新されます。
- 時刻部分がない場合、日をクリックすると即座に確定してポップアップを閉じます。
- `valueSyncMode: 'immediate'` では、すべての編集が即座にモデルへ同期され、OK ボタンは表示されません。

**Clear** ボタンはモデルを空にしてポップアップを閉じます — クリアは終端操作であり、その後にドラフトを確定することはできません。

## キーボード操作

ポップアップは完全にキーボードで操作できます。開いている間、実際のフォーカスはポップアップコンテナに移動し、グリッドの現在のセルは視覚的なハイライトです（セレクトのオプションと同じパターン）。矢印はハイライトを移動し、Enter/Space はハイライトされたセルを選択します。マウスホバーも同じハイライトを駆動するため、マウス下の要素とキーボードのターゲットは常に同期します。

- **Enter** — ポップアップを開く（`enterToOpenPopup` が設定されているとき）; 開いている間はハイライトされたグリッドセルを選択
- **Space** — ポップアップを開く（`spaceToOpenPopup` が設定されているとき、デフォルト）; 開いている間はハイライトされたグリッドセルを選択
- トリガー上の **Arrow Up / Down** — ポップアップを直接開く
- トリガー上の **Delete / Backspace（Mac）** — `clearable` のとき値をクリア
- **パネル切り替え** — 月/年のヘッダーラベルでグリッドパネルを切り替えます; 月を選択（Enter/Space/クリック）すると日パネルに戻り、年を選択すると月パネルに戻り、ハイライトは新しいパネルの状態セルに再ポイントされます
- **Escape** — ポップアップを閉じ、フォーカスは入力に戻る
- **Arrow keys** — 日/月/年のグリッドでハイライトを移動（左右 ±1 セル、上下 ±1 行; 最初の列の左は前の行に折り返し、最後の列の右は次の行に折り返し; BC/y10k セルはスキップ; 12 番目の月の下は 13 番目の月へ）
- **最初の行の上** — グリッドを出てヘッダーの月/年ラベルへ; **最後の行の下** — 時刻の最初の入力（時刻部分がある場合）または Today ボタンへ
- **Tab / Shift+Tab** — パネルのブロック（ヘッダー → グリッド → 時刻行 → フッター）とその内部を移動; フッター末尾の Tab は自然にポップアップの外へ流れ（セレクトのフィルターと同じ）、ヘッダー先頭の Shift+Tab は入力に戻ります
- **時刻入力** — 桁を入力（書式に分/秒のフィールドが含まれる場合はそれらへ自動移動、そうでなければ開始時刻のクイックボタンへ）; カーソル 0 では左が前のフィールドへ、末尾では右が次のフィールドまたはクイックボタンへ移動

## グローバル設定

```ts
import { configHxDateTimePicker } from '@hxbl/components';
configHxDateTimePicker({
  clearable: true,
  firstDayOfWeek: 'mon',
  todayKey: '~MyApp.Now',
});
```

利用可能な設定オプション:

| オプション | 型 | デフォルト | 説明 |
|--------|------|---------|-------------|
| `valueFormat` | `HxDateTimeRelatedFormat` | `'y/m/dTh:n:s'` | デフォルトの値書式 |
| `clearable` | `boolean` | `false` | クリアボタンを表示 |
| `firstDayOfWeek` | `'sun' \| 'mon' \| 'default'` | `'default'` | 週の最初の曜日 |
| `weekendDays` | `HxDateWeekendDays` | `'default'` | 週末の曜日 |
| `forceGregorian` | `boolean` | `true` | `true` のとき、`calendarLocale` を省略するとグレゴリオ暦を強制し、アプリの言語を無視します。`false` にするとコンテキスト言語のカレンダーに従います |
| `enterToOpenPopup` | `boolean` | `false` | Enter でポップアップを開く |
| `spaceToOpenPopup` | `boolean` | `true` | Space でポップアップを開く |
| `zIndex` | `number` | — | ポップアップの z-index のベース |
| `gapToEdge` | `number` | — | ポップアップとビューポートの端との間隔 |
| `placeholderKey` | `string` | `'~HxCommon.DtpPlaceholder'` | プレースホルダーの i18n キー |
| `placeholder` | `boolean` | `true` | プレースホルダーを表示 |
| `todayKey` | `string` | `'~HxCommon.DtpTodayButton'` | 「Today」ボタンの i18n キー |
| `clearKey` | `string` | `'~HxCommon.ClearButton'` | 「Clear」ボタンの i18n キー |
| `confirmKey` | `string` | `'~HxCommon.OkButton'` | 「Confirm」ボタンの i18n キー |
| `valueSyncMode` | `'default' \| 'immediate'` | `'default'` | 編集を即座にモデルへ同期するかどうか |
| `startOfDayKey` / `noonOfDayKey` / `endOfDayKey` | `string` | `'~HxCommon.DtpStartOfDayButton'` / `'~HxCommon.DtpNoonOfDayButton'` / `'~HxCommon.DtpEndOfDayButton'` | 時刻ショートカットのラベル |

## 複数元号の和暦: 二分探索の詳細

和暦では月の途中に元号の変遷が起こることがあります。`calendarLocale="ja-JP"` でカレンダーポップアップの月表示を表示するとき、状態 ref の `eraOfDays` メソッドは `DateLocaleUtils.eraOfDays()` に委譲され、それが `DateJapaneseUtils.eraOfDays()` — 和暦の `DateLocaleNotGregorianProvider` プラグイン実装 — にルーティングして、複数元号月を検出し変遷日を特定します。

アルゴリズムは次のように動作します:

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

ハードコードされたオーバーライドが、Intl.DateTimeFormat が不整合な元号ラベルを生成することがある 1387 年 8 月（ユリウス暦）の `至徳`/`嘉慶` の変遷を処理します。

## ネイティブ DOM イベント

トリガー入力とポップアップはほとんどの標準 DOM イベントを転送します。よく使用されるもの: `onFocus`、`onBlur`。値の変更は `$model`/`$field` バインディングを通じて自動的に処理されます。

## 無効状態

## バリデーション付き

バリデーションは変更時に実行されます。日付を選択してから、× ボタンでクリアしてみてください。

## 複数のカレンダー体系

ポップアップは `calendarLocale` に従います; 各非グレゴリオ暦カレンダーのプロバイダーを先に有効にする必要があります（`Date*Utils.enable()`）。任意のピッカーを開いて、カレンダー固有のヘッダー、月名、元号処理を確認してください。数値入力は、`displayFormat` が関数でない限り、グレゴリオ暦の `y/m/d` を維持します。

## 日付と時刻

時刻部分は `displayFormat` から検出されます。下のポップアップは時 / 分 / 秒の列と Start / Noon / End のショートカットを追加します; 2 番目のピッカーは分で停止します。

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
