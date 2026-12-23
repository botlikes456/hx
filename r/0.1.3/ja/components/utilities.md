# ユーティリティ

`@hxbl/components` がエクスポートするユーティリティ関数とコンテキストプロバイダー。

---

## コンテンツの構築

アクション/グループ定義からアクションメニューの内容を構築します。

```ts
import { buildContent } from '@hxbl/components';

const menu = buildContent([
  { label: 'Edit', onClick: handleEdit },
  { type: 'separator' },
  { label: 'Delete', onClick: handleDelete, disabled: true },
]);
```

---

## データ / 属性ユーティリティ

| エクスポート | 目的 |
|--------|---------|
| `HxDataUtils.resolveChildModel($model, $field)` | 子の `$model` を解決し、スロットが `null` / `undefined` のとき静かに `{}` を実体化します（オブジェクトスロットのみ） |
| `HxDataPropToAttrValueComputer` | props を `data-hx-*` 属性にマッピングするコンポーネントごとのレジストリ |
| `HxCommonDataPropToAttrValueComputerKey` | 共有コンピューターのレジストリキー（`'HxCommon'`） |
| `HxDataAttributesUtils` | data 属性の計算/正規化用ヘルパー |
| `HxConsole` / `HxConsoleDelegate` | ライブラリが使用するコンソールラッパー; カスタムデリゲートをサポート |

## 入力ユーティリティ

入力イベントハンドラーのファクトリー関数。

```ts
import {
  createHxInputFocusHandler,
  createHxInputKeyDownHandler,
  createHxInputCompositionStartHandler,
  createHxInputCompositionEndHandler,
  createHxInputBlurHandler,
} from '@hxbl/components';
```

---

## 繰り返しイベントガード

`DOMUtils` は、以前のハンドラーがまだ実行中の間、設定されたタグ/イベントのペアで繰り返しイベントを破棄します。デフォルト設定は `button` の `click` をガードし、フォームの二重送信などのパターンをカバーします。

```ts
import { DOMUtils } from '@hxbl/components';

DOMUtils.getAvoidEventsMultipleTrigger(); // { button: ['click'] }
DOMUtils.setAvoidEventsMultipleTrigger({ button: ['click'], form: ['submit'] });
```

ガードされたイベントの処理方法:

- ハンドラーが実行される前に、一時的な `data-hx-aemt-<event>` 属性が要素に書き込まれます。その属性がすでに存在する場合、繰り返しイベントは無視され、ハンドラーは呼び出されません。
- 同期ハンドラーは戻るとすぐにガードを解放します; Promise を返すハンドラーは promise が解決するまでガードを保持します。追跡されるのはハンドラー自身の Promise のみです — 他の場所（例えばモデルリスナー内）で開始された非同期作業は対象外です。
- 10 秒経っても解決しない promise は `HxConsole` を通じてエラーをログに記録します。そのレポートをオプトアウトするには要素に `data-hx-aemt-suppress-error-report=""` を追加します; ガードは promise が解決するまで保持されます。
- 同期的な throw は通常のセマンティクスを保ち、設定されていないイベントは変更されずに渡されます。

`DOMUtils.testAvoidEventsMultipleTrigger(event, mark?)` はカスタムハンドラー用に同じチェックを公開します。リスナー内で同期的に呼び出し、ハンドラーが終了したら返されたガード属性を削除してください。

---

## ページネーションユーティリティ

モデル（`$field` が省略された場合は `$model` ルート）からページネーションデータを読み取り、正規化します。`writePaginationData` は `HxTable` が使用する書き戻しの対応物です。低レベルの `computePaginationData` はモジュールプライベートです。

```ts
import { readPaginationData } from '@hxbl/components';

const data = readPaginationData(
  {$model: form, $field: 'pagination', allowedPageSizes: [20]},
  context
);
// => { pageNumber: 1, pageSize: 20, totalPages: 1, totalItems }
```

`read` はオプションの prop レベルのマッパー `($model, value, context) => Partial<HxPaginationData>` です。すべての数値フィールドは `Number` で強制変換されます; `pageNumber` は `1`、`pageSize` は `allowedPageSizes[0]`、`totalPages` は `1` にデフォルト設定されます。

---

## アップロードユーティリティ

```ts
import {
  parseFileName,   // (file: HxUploadFile) => [baseName: string, extName: string | undefined]
  mapError,        // (hasUploadError: boolean, message?: string) => string | undefined
  isImage,         // (bytes?: Uint8Array | null) => 'JPEG' | 'PNG' | 'GIF' | 'WEBP' | 'BMP' | 'APNG' | 'AVIF' | false
  toImageSrc,      // (bytes: Uint8Array, type: Lowercase<HxUploadImageType>) => data URL
  releaseImage,    // (url: string) => void — releases the object/data URL
} from '@hxbl/components';
```

`isImage` はマジックバイトから形式を検出します。ギャラリーアップロードは JPEG、PNG、GIF、WEBP、BMP、APNG、AVIF を受け付けます。

---

## Accept チェック

accept 文字列または配列を、カンマ区切りの `accept` 属性値に正規化します。空の結果には `undefined` を返します — 検証関数ではありません。

```ts
import { computeAccept } from '@hxbl/components';

computeAccept(['.pdf', 'image/*']); // '.pdf,image/*'
computeAccept('  ');                // undefined
```

ファイルタイプの検証自体は、アップロードコンポーネントがブラウザの `accept` 値とマジックバイトに対して行います; `useAcceptCheck` はギャラリーモードの設定ミスについて警告するだけです。

---

## SVG アイコンのデフォルト

```ts
import { computeSvgIconDefaults } from '@hxbl/components';
// Fixed defaults — not settings-driven:
// width/height 15, viewBox "0 0 15 15", fill "none"
// maps marginT/R/B/L to data-hx-margin-t/r/b/l
```

---

## 文字列 / 数値 / ファイル / 書式 / 環境

| エクスポート | 目的 |
|--------|---------|
| `StringUtils` | 文字列ヘルパー（大文字小文字、トリミング、空チェック、…） |
| `StringChange` | 書式入力編集で使用される文字差分ヘルパーセット |
| `NumberUtils` | ロケール対応の数値書式化/パースヘルパー |
| `FileUtils.sizeToStr(size)` | バイト数から `[value, unit]` |
| `HxFmt` / `HxFormatSettings` | ラベルと日付/値の表示で使用される共有フォーマッター |
| `AnyUtils` | 小さな汎用ヘルパー |
| `DeviceCheck` | ブラウザ/デバイス機能チェック |
| `BodyScrollLock` | `body-scroll-lock` ベース; オーバーレイが使用 |

## コンテキストプロバイダー

コンポーネント間通信に `EventEmitter` を使用する内部プロバイダー:

| プロバイダー | コンテキスト API |
|----------|-------------|
| `HxPanelProvider` | `checkCollapsed`, `collapse`, `expand` + `on…` / `off…` リスナー |
| `HxTabHeaderProvider` | リスナー登録: `checkActive`, `active` + `on…` / `off…` リスナー |
| `HxTabBodyProvider` | `checkActive`, `checkActiveable`, `active({markOrIndex, activeCheck?, activeableCheck?})` |
| `HxTabsProvider` | `getActiveMarkAndIndex`, `checkActive`, `checkActiveable`, `active`, `doActive`, `activeChanged` + `on…` / `off…` リスナー |
| `HxUploadProvider` | `fileUploaded`, `fileDeleted`, `clearError`, `raiseError` + `on…` / `off…` リスナー |
| `HxSelectOptionsProvider` | `askOptions`, `optionsLoad`, `optionsChange`, `valueChange` + `on…` / `off…` リスナー |
| `HxOverlayInternalContextProvider` | `hide`, `hideComplete` + `onHide` / `offHide` |

これらのプロバイダーはイベント駆動であり、状態コンテナではありません。`select-options`、`tabs`、`panel`、`overlay` のプロバイダーモジュールはパッケージの barrel から再エクスポートされます; アップロードとオーバーレイ内部のプロバイダーは内部のままです。`HxOverlayInternalProvider` は存在しません; 実際のコンポーネントは `HxOverlayInternalContextProvider` です。

---

## パターンキット（FormatInput）

`HxFormatInput` が使用する組み込みパターンキット実装とレジストリ:

```ts
import {
  HxFormatInputNumberPatternKit,
  HxFormatInputIntegerPatternKit,
  HxFormatInputDateTimePatternKit,
  HxFormatInputPatternKitsInner,  // registry: @n → number, @i → integer, @d → datetime
} from '@hxbl/components';
```

抽象基底クラス（`AbstractHxFormatInputPatternKit`）はパッケージの barrel から**エクスポートされていません**。そのため外部キットは現在それを継承して作成できません。`HxFormatInputPatternKitsInner.register(builder)` で登録してください; 認識されないパターンは静かに素の `HxInput` に降格し、コンソールエラーをログに記録します。

---

## 日付ローカライゼーション

`DateLocaleFormatUtils` は `Intl.DateTimeFormat.formatToParts()` を使用して、個々の日付/時刻部分のロケール対応書式化を提供します。すべての書式化は **UTC ベース**です — 日付は `UTCDate`（JS の `Date` のタイムゾーンなしラッパー）として渡されるため、ホストのタイムゾーンが出力に影響することはありません。

```ts
import { DateLocaleFormatUtils, UTCDate } from '@hxbl/components';

const date = UTCDate.of(2025, 6, 6); // 2025-07-06

// Locale-aware part formatting
DateLocaleFormatUtils.formatYear(date, 'ja-JP', false);  // "7年" (era is a separate part)
DateLocaleFormatUtils.formatYear(date, 'ja-JP', true);   // "2025" (forced Gregorian, digits only)
DateLocaleFormatUtils.formatMonth(date, 'zh-CN', false); // "7月"
DateLocaleFormatUtils.formatDay(date, 'en-US', true);    // "6"
DateLocaleFormatUtils.formatWeekday(date, 'zh-CN', true); // "日" (weekday prefix omitted)
DateLocaleFormatUtils.formatEra(date, 'ja-JP', false);   // "令和"
```

### プラグインアーキテクチャ

非グレゴリオ暦カレンダー（和暦、民国暦、仏暦、韓国暦、コプト暦、エチオピア暦、ヘブライ暦、イスラム暦 ×3、ペルシャ暦、インド暦、中国暦）は、`DateLocaleNotGregorianProvider` インターフェースを実装するプラグインシステムで管理されます。各プラグインは独自の `accept()`、`calendar()`、`supportedLanguages()`、およびオプションの `eraAs()` / `yearAs()` / `yearHeaderLabel()` / `monthHeaderLabel()` / `eraOfDays()` / `monthsOfYear()` / `yearsAround()` メソッドを宣言します。カレンダーのナビゲーションにはさらに、`DateMoveNotGregorianProvider`（`moveYear` / `moveMonth` / 境界フック）を実装する move プロバイダーが必要で、`DateMoveUtils.enableNotGregorianMoveProvider()` で登録します。

ロケール固有のカレンダーサポートを有効にします:

```ts
import {
  DateBuddhistUtils, DateChineseUtils, DateCopticUtils, DateEthiopicUtils,
  DateHebrewUtils, DateIndianUtils, DateIslamicUtils, DateIslamicCivilUtils,
  DateIslamicUmalquraUtils, DateJapaneseUtils, DateKoreanUtils, DateMinguoUtils,
  DatePersianUtils
} from '@hxbl/components';

DateCopticUtils.enable();           // ar-EG → coptic (Anno Martyrum)
DateEthiopicUtils.enable();         // am-ET / ti-ET → ethiopic (Incarnation Era)
DateJapaneseUtils.enable();         // ja / ja-JP → japanese
DateMinguoUtils.enable();           // zh-TW / zh-Hant-TW → roc (Minguo)
DateKoreanUtils.enable();           // ko / ko-KR / ko-KP → Gregorian (no special calendar)
DateBuddhistUtils.enable();         // th / th-TH → buddhist
DateHebrewUtils.enable();           // he / he-IL → hebrew
DateIslamicUtils.enable();          // ar-DZ / ar-MA / ar-TN → islamic
DateIslamicCivilUtils.enable();     // ar-AE / ar-IQ / ar-SY / ... → islamic-civil
DateIslamicUmalquraUtils.enable();  // ar-SA / ar-OM / ar-YE / ... → islamic-umalqura
DateIndianUtils.enable();           // hi / hi-IN / en-IN → indian
DatePersianUtils.enable();          // fa / fa-IR / ckb-IR / ... → persian
DateChineseUtils.enable();          // zh-CN → chinese

DateCopticUtils.disable();          // Remove the Coptic plugin (each plugin also exposes disable())
```

コプト暦は 2 つの紀元にまたがります: **Anno Martyrum**（AM、グレゴリオ暦 284+）と **ディオクレティアヌス以前**。ディオクレティアヌス以前の日付は `eraAs()` から元号ラベル `"ق.د"` を返します; 年自体は追加のプレフィックスなしで書式化されます。

エチオピア暦は 2 つの紀元にまたがります: **Anno Incarnationis**（A.I.、グレゴリオ暦 8+）と **受肉以前**。`eraAs()` は受肉以前の日付にアムハラ語で `"ዓ.ዓ."`、ティグリニャ語で `"A.A."` を返します（それ以外は `''`）。B.I. 紀元は年番号 5493–5500（西暦 1–8 年）を使用します。

ペルシャ暦の閏年ルールは ICU（persncal.cpp）に従います: 8 つの閏年（剰余が `{1, 5, 9, 13, 17, 22, 26, 30}` にある年）からなる基本 33 年周期を、ペルシャ暦の年 1502–2987 については閏日シフトテーブルで上書きします — 各エントリ X は年 X を平年、年 X+1 を閏年にし、閏日を 1 年先へ移動します。2988 年以降は単純な mod-33 ルールに戻ります。move プロバイダーも同じルールを実装しているため、ナビゲーションと書式化は常にランタイム Intl と一致します。

**カレンダーの解決** — ロケールカレンダーが利用可能になる前にプラグインを `enable()` する必要があります; 登録されていないロケールは静かにグレゴリオ暦にフォールバックします。`gregorian` が `false` のとき、`DateLocaleFormatUtils` は `CALENDAR_MAP` を介してロケールからカレンダーを解決します。このマップは有効なすべてのプラグインの `supportedLanguages()` から構築されます:

- `ar-AE` / `ar-BH` / `ar-IQ` / `ar-KW` / `ar-LB` / `ar-QA` / `ar-SY` → `islamic-civil`
- `ar-DZ` / `ar-MA` / `ar-TN` → `islamic`
- `ar-OM` / `ar-SA` / `ar-SD` / `ar-YE` → `islamic-umalqura`
- `fa-AF` / `fa-IR` / `ckb-IR` / `lrc` / `lrc-IR` / `mzn` / `mzn-IR` / `ps-AF` → `persian`
- `uz-Arab` / `uz-Arab-AF` → `persian`

素の `fa` と素の `ps` はペルシャプラグインに受け付けられません。
- `hi-IN` / `en-IN` / `hi` → `indian`
- `he-IL` / `he` → `hebrew`
- プラグイン管理: `am-ET` / `ti-ET` → `ethiopic`、`ar-EG` → `coptic`、`ja` / `ja-JP` → `japanese`、`zh-TW` / `zh-Hant-TW` → `roc`、`th` / `th-TH` → `buddhist`、`zh` / `zh-Hans`（`zh-TW` を除く）→ `chinese`、`ko` / `ko-KR` → Gregorian（韓国プラグインはロケールを受け付けますがグレゴリオ暦を使用します）

`HxDateTimeFormatCalendar` は 18 個すべての ECMA-402 カレンダー値に対応します:

```ts
type HxDateTimeFormatCalendar =
  | 'gregory' | 'buddhist' | 'chinese' | 'coptic' | 'dangi'
  | 'ethioaa' | 'ethiopic' | 'hebrew' | 'indian'
  | 'islamic' | 'islamic-civil' | 'islamic-umalqura'
  | 'islamic-tbla' | 'islamic-rgsa'
  | 'iso8601' | 'japanese' | 'persian' | 'roc'
  | string; // extensible for plugin-defined calendars
```

### カスタムカレンダープラグイン

カスタムカレンダーサポートを追加するには `DateLocaleNotGregorianProvider` インターフェースを実装します:

```ts
import type { DateLocaleNotGregorianProvider } from '@hxbl/components';
import { DateLocaleFormatUtils } from '@hxbl/components';

const myPlugin: DateLocaleNotGregorianProvider = {
  accept(lang) { return lang === 'my-LOCALE'; },
  calendar() { return 'dangi'; },
  supportedLanguages() { return ['my-LOCALE']; },
  eraAs(date, partsOf, lang) { /* custom era formatting */ },
  yearAs(date, partsOf, lang) { /* custom year formatting */ },
  yearHeaderLabel(value, era, year, lang) { /* custom year label */ },
  monthHeaderLabel(value, era, year, month, lang) { /* custom month label */ },
  eraOfDays(days, lang) { /* era markers per day */ },
};

DateLocaleFormatUtils.enableNotGregorianLocaleProvider(myPlugin);
DateLocaleFormatUtils.disableNotGregorianLocaleProvider(myPlugin);
```

カレンダーのナビゲーションには、追加で `DateMoveNotGregorianProvider` を実装する move プロバイダーを登録します:

```ts
import { DateMoveUtils, type DateMoveNotGregorianProvider } from '@hxbl/components';

const myMovePlugin: DateMoveNotGregorianProvider = {
  accept(lang) { return lang === 'my-LOCALE'; },
  moveYear(date, yearOffset, lang) { /* ... */ },
  moveMonth(date, monthOffset, lang) { /* ... */ },
  isPreviousYearAllowed(lang, firstDayOfCurrentMonthOfGregory) { /* ... */ },
  // isNextYearAllowed / isPreviousMonthAllowed / isNextMonthAllowed ...
};

DateMoveUtils.enableNotGregorianMoveProvider(myMovePlugin);
```

`DateLocaleFormatUtils.getWeekInfo()` は CLDR データからロケール対応の週末と週の始まりを読み取ります:

```ts
const { weekends, firstDayOfWeek } = DateLocaleFormatUtils.getWeekInfo('ar-SA');
// weekends: ['fri', 'sat'], firstDayOfWeek: 'sat'
const { weekends, firstDayOfWeek } = DateLocaleFormatUtils.getWeekInfo('en-US');
// weekends: ['sat', 'sun'], firstDayOfWeek: 'sun'
```

`gregorian` が `true` のとき、すべての書式化はグレゴリオ暦を使用します。`gregorian` が `false` のとき、`CALENDAR_MAP` からのロケール固有カレンダーが使用され、マッピングがない場合はグレゴリオ暦にフォールバックします。
