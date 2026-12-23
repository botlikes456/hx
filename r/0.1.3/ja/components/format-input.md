# FormatInput

## 基本的な使い方

数値、整数、日付、時刻、日時のための書式付き入力。`HxInputBox(HxFormatInputDispatcher)` 経由で作成されます。`prefix` / `suffix` 配列を含むすべての `HxInputBox` HOC props を継承します。

`HxWithCheckFormatInput` はバリデーションを追加します（[WithCheck](/components/with-check) を参照）。

```tsx
// Unsigned grouped integer, max 7 digits
<HxFormatInput $model={form} $field="amount" pattern="@nugd7" />

// Signed decimal, 5 integer + 2 fraction digits
<HxFormatInput $model={form} $field="price" pattern="@nd5f2" />

// Unsigned, grouped, padded to 2 fixed fraction digits
<HxFormatInput $model={form} $field="total" pattern="@nugd7f2x" />

// Date: year/month/day order
<HxFormatInput $model={form} $field="birthDate" pattern="@d/ymd" />

// Date: month/day/year with dash separator
<HxFormatInput $model={form} $field="eventDate" pattern="@d-mdy" />

// DateTime with seconds
<HxFormatInput $model={form} $field="createdAt" pattern="@d/ymd :hns" />

// Time only
<HxFormatInput $model={form} $field="startTime" pattern="@d:hns" />

// Integer bounded by min/max, zero-padded to 2 digits
<HxFormatInput $model={form} $field="hour" pattern="@iu23z" />

// Integer in an all-negative domain
<HxFormatInput $model={form} $field="temp" pattern="@il-100u-10" />

// Show character placeholders on empty (datetime option, not a prop)
<HxFormatInput $model={form} $field="date" pattern="@d/ymd"
                options={{charPlaceholderOnEmpty: true}} />
```

## Props

| Prop | 型 | デフォルト | 説明 |
|------|------|---------|-------------|
| `pattern` | `HxFormatInputNumberPattern \| HxFormatInputIntegerPattern \| HxFormatInputDateTimePattern \| ParsedPattern` | — | パターン文字列またはパース済みパターンオブジェクト |
| `options` | `HxFormatInputDateTimeOptions` | — | 日時のみ: `{valueFormat?, defaultValue?, charPlaceholderOnEmpty?}` |
| `selectAll` | `boolean` | `true` | フォーカス時にすべてのテキストを選択 |
| `emitChangeOnBlur` | `boolean` | `false` | モデルは各変更時にサイレントに書き込まれます; change イベントはフォーカスが外れたときまたは Enter で発火します |
| `emitChangeDelay` | `number` | `150` | `emitChangeOnBlur` が `false` のときに change イベントを発行するまでの遅延; `0` は同期的に発行します |
| `toModel` | `(display, context) => model` | キット提供 | 表示テキストをモデル値に変換します; 各キットが独自のコンバーターをインストールします |
| `fromModel` | `(model, context) => display` | キット提供 | モデル値を表示テキストに変換します; 各キットが独自のコンバーターをインストールします |

さらにすべての `HxInputBox` HOC props: `$model`、`$field`、`placeholder`、`prefix`、`suffix`、`$disabled`、`$readonly`、`$domInputBox`。ネイティブの `type` 属性は `"text"` に固定されます。

`forceUseEnFormat` と `datetimeCharPlaceholderOnEmpty` はコンポーネントの props ではなく**グローバル設定キー**です。パターンごとに EN を強制する同等の方法は `e` トークンで、インスタンスごとの日時プレースホルダーフラグは `options.charPlaceholderOnEmpty` にあります。

認識されないパターンは静かに素の `HxInput` に降格し、コンソールエラーをログに記録します。

## 数値パターン構文

固定順序: `@n[u][g][d{N}][f{N}[x]][e]`。素の `@n` も有効です。

| トークン | 説明 |
|-------|-------------|
| `u` | 符号なし — 先頭のマイナスなし |
| `g` | グループ化 — 千の区切り文字 |
| `d{N}` | 整数桁の最大値（`d0` は整数部分が `0` である必要があります） |
| `f{N}` | 小数桁の最大値 |
| `x` | 固定表示: **モデル表示**を少なくとも `N` 桁の小数にパディングします。モデルの余分な小数桁は保持されます; 入力は引き続き `N` で制限されます |
| `e` | 区切り文字/グループ化に `en` ロケールを強制 |

グループ化と小数点の区切り文字は現在の言語に従います（`333` 西洋式または `223` インド式）; `e` は `en` を強制します。数値の書式化は丸めではなく切り捨てを行います。`d` / `f` の制限は編集ガードです — 範囲外のモデル値は変更されずに表示されます。

例:
- `@nugd7` → 符号なしのグループ化整数、最大 7 桁
- `@nd5f2` → 符号付き小数、整数 5 桁 + 小数 2 桁
- `@nugd7f2x` → 符号なし、グループ化、表示を小数 2 桁にパディング

`toModel` は変換が可逆な場合は `number` を返し、そうでなければ正規の文字列を返します。無効なテキストはそのまま渡されます。

## 整数パターン構文

パターン: `@i[l{low}][u{upper}][z]`

素の整数用の軽量パターン — 符号規則、グループ化、小数はありません。少なくとも 1 つの境界（`l` / `u`）が必要です; 素の `@i` は降格します。

| トークン | 説明 |
|-------|-------------|
| `l{low}` | 許容される最小値。負数も可能。省略時は `0`、`u` が負のときは `-Infinity` |
| `u{upper}` | 許容される最大値。負数も可能; 省略時は無制限 |
| `z` | 表示を `upper` の桁幅までゼロパディング; `min < 0` または `max` が無制限の場合は無視 |

動作の注記:
- 負の入力はドメインによって有効になります: `min < 0`（例: `@il-5u59`）のとき、先頭のマイナスが入力可能になります。
- 負の `max` 単独（`@iu-10`）は下限が無制限を意味します: ドメインは `(-∞, -10]` です。
- 境界は文字列として比較されるため、任意の大きさの値が正確です; `Number.MAX_SAFE_INTEGER` を超える値はモデル内で文字列のままです。

例:
- `@iu23z` → 時入力 0-23、2 桁にパディング
- `@il-100u-10` → すべて負のドメイン
- `@iu-10` → -10 未満の任意の値

## 日時パターン構文

パターン: `@d[/-ymd ][:hns]`。`@d` の後の文字が表示順序と区切り文字を定義します。

- `y` 年、`m` 月、`d` 日
- `h` 時、`n` 分、`s` 秒
- `/`、`-`、`:` は区切り文字; 空白は日付と時刻を区切ります

有効な形式には `@d/ymd`、`@d-mdy`、`@d/ymd :hns`、`@d:hns`、および `@dymd`、`@dhns`、`@d:h`、`@d:hn`、`@d:ns` のようなコンパクト形式が含まれます。編集中は、`/`、`-`、`:` の代わりに `.` を受け付け、空白の代わりに `T` を受け付けます。

文法規則（違反するとエラーをログに記録して降格します）:

- 日付部分は連続している必要があります: `yd` は無効です。
- 時刻部分は連続し、`h < n < s` の順である必要があります; `s` には `n` が必要です。
- 区切り文字にはそのグループ内に少なくとも 2 つの部分が必要です。
- 日付部分と組み合わされる `h` には `d` が必要です。
- 時を伴わない分/秒は日付部分を完全に禁止します。
- 空白の区切り文字には日付グループと時刻グループの両方が必要です。

### 日時オプションとモデル値

```ts
interface HxFormatInputDateTimeOptions {
  valueFormat?: string;                 // dayjs-like, default 'y/m/dTh:n:s'
  defaultValue?: string | object;       // fills parts missing from the pattern
  charPlaceholderOnEmpty?: boolean;     // show '_' per character when empty
}
```

`toModel` は常に完全な `valueFormat` 文字列を出力します; 入力パターンに存在しない部分は `options.defaultValue` から、なければ `0` から来ます。したがって `@d:hns` のような時刻のみのパターンは、`valueFormat` を設定しない限り（例えば `'h:n:s'`）`0000/00/00T14:30:00` を書き込みます。

**範囲検証はありません**: `2024/13/40` は受け付けられ、パディングされてそのまま渡されます。どのキットにも矢印キーによるステップ制御はありません。

## その他の動作

- コピーはまず保留中の表示値を確定し（`emitChangeOnBlur` がオンのとき）、次にクリップボードに**モデル**値（表示テキストではない）を書き込み、`preventDefault` を呼び出します。
- `onDrop` props を渡さない限りドロップはブロックされます。
- フォーカスが外れると、表示はモデルから再導出され、異なる場合は書き直されます。
- IME コンポジションがアクティブな間、テキストはキットの補正なしで渡されます; 補正された値はコンポジション終了時に確定されます。
- グループ化や日付の区切り文字を削除しても何も起こらず、キャレットがその先へ移動します; Backspace と Delete は区切り文字の異なる側に着地します。
- エクスポートされる定数: `HxFormatDefaultDatePattern`、`HxFormatDefaultTimePattern`、`HxFormatDefaultDateTimePattern`、および数値/整数/日時キットとパーサークラス。

## ネイティブ DOM イベント

[HxInput](/components/input) と同じ実用的な指針です: `onChange` / `onInput` は利用可能ですが通常は冗長です — 値の変更は `$model` / `$field` で処理されます。最もよく役立つのは `onFocus` / `onBlur` / `onKeyDown` です。

## 遅延発行の競合（既知の制限）

`emitChangeOnBlur: false` で正の `emitChangeDelay`（デフォルト 150 ms）の場合、モデルはキー入力ごとにサイレントに更新され、change イベントは遅延後に発行されます。そのウィンドウ内でモデル値が**外部から**変更されると、遅延イベントは古い `old` / `new` 値を持つ可能性があります。

- **表示**は影響を受けません: レンダリング時にモデル値から導出されます。
- 古くなる可能性があるのはイベントのペイロードのみです; 利用側はモデルを信頼できる情報源として扱うべきです。
- `emitChangeOnBlur: true` にはこのような競合はありません — イベントはフォーカスが外れたときに一度だけ発行されます。

## グローバル設定

```ts
import { configHxFormatInput } from '@hxbl/components';
configHxFormatInput({
  forceUseEnFormat: false,
  datetimeValueFormat: 'y/m/dTh:n:s',
  datetimeCharPlaceholderOnEmpty: false
});
```

`datetimeValueFormat` は無条件に再代入されるため、それを省略した設定呼び出しは渡された値にリセットします（完全なオブジェクトを使用してください）。

## パターンキット

組み込みキット: `HxFormatInputNumberPatternKit`、`HxFormatInputIntegerPatternKit`、`HxFormatInputDateTimePatternKit` は `HxFormatInputPatternKitsInner` に登録されています。抽象基底クラスはパッケージの barrel からエクスポートされていないため、現在それを継承してカスタムキットを作成することはできません; `HxFormatInputPatternKitsInner.register(builder)` は `[kit, remainingProps]` または `false` を返すビルダーを受け付けます。

## 固定小数

## バリデーション付き

バリデーションは変更時に実行されます。`0` を入力するか、フィールドをクリアしてみてください。

## 日付パターン

日付パターンは `@d` プレフィックスを使用し、フィールドの順序と区切り文字を制御します。編集中は、`/`、`-`、`:` の代わりに `.` を受け付け、空白の代わりに `T` が使えます。

モデル値は表示パターンとは無関係に `options.valueFormat`（デフォルト `y/m/dTh:n:s`）のままです — 上の `@d-mdy` フィールドはモデルから `2026/12/09` を読み取り、それを `12-09-2026` としてレンダリングします。

## 整数キット

整数パターンは `@i` プレフィックスを使用し、意図的に数値キット（`@n`）より軽量です: グループ化なし、小数なし、符号トークンなし — オプションの下限/上限とゼロパディングのみです。少なくとも 1 つの境界（`l` または `u`）が必要です; 素の `@i` は降格します。境界は文字列として比較されるため、`Number.MAX_SAFE_INTEGER` を超える値も正確です。

| パターン | 意味 |
|---------|---------|
| `@iu23z` | 0–23、先頭ゼロ付きで表示（`09`） |
| `@il-100u-10` | すべて負のドメイン、符号が入力可能に |
| `@iu-10` | 下限なし、-10 まで |

下の数値キットと比較してください: `@nugd7` は桁をグループ化し符号なしです; `@nd5f2` は符号と 2 桁の小数を許可します。

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxFormatInput} from '@hxbl/components';

const model = ERO.reactive({total: 98.5, price: 123.456});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 10, width: 240}}>
		<HxFormatInput $model={model} $field="total" pattern="@nugd7f2x"/>
		<HxFormatInput $model={model} $field="price" pattern="@nd5f2"/>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxFormatInput} from '@hxbl/components';

const model = ERO.reactive({amount: 1234567, price: 123.45, total: 98.5});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 10, width: 260}}>
		<HxFormatInput $model={model} $field="amount" pattern="@nugd7"/>
		<HxFormatInput $model={model} $field="price" pattern="@nd5f2"/>
		<HxFormatInput $model={model} $field="total" pattern="@nugd7f2x"/>
	</div>
);
```


#### Demo: date-patterns

```tsx
import {ERO} from '@hxbl/data';
import {HxFormatInput, HxFlex, HxLabel} from '@hxbl/components';

const model = ERO.reactive({
	ymd: '2026/12/09',
	mdy: '2026/12/09',
	datetime: '2026/12/09T10:30:45'
});

export default () => (
	<HxFlex direction="dir-y" gapY="sm" alignItems="start" style={{width: 280}}>
		<HxLabel text="@d/ymd"/>
		<HxFormatInput $model={model} $field="ymd" pattern="@d/ymd"/>
		<HxLabel text="@d-mdy"/>
		<HxFormatInput $model={model} $field="mdy" pattern="@d-mdy"/>
		<HxLabel text="@d/ymd :hns"/>
		<HxFormatInput $model={model} $field="datetime" pattern="@d/ymd :hns"/>
	</HxFlex>
);
```


#### Demo: integer-kit

```tsx
import {ERO} from '@hxbl/data';
import {HxFlex, HxFormatInput, HxLabel} from '@hxbl/components';

const model = ERO.reactive({hour: 9, offset: -20, amount: 1234567, price: 123.45});

export default () => (
	<HxFlex direction="dir-y" gapY="sm" alignItems="start" style={{width: 300}}>
		<HxLabel text="@iu23z — integer, 0-23, zero padded"/>
		<HxFormatInput $model={model} $field="hour" pattern="@iu23z"/>
		<HxLabel text="@il-100u-10 — integer, negative domain"/>
		<HxFormatInput $model={model} $field="offset" pattern="@il-100u-10"/>
		<HxLabel text="@nugd7 — number, grouped digits"/>
		<HxFormatInput $model={model} $field="amount" pattern="@nugd7"/>
		<HxLabel text="@nd5f2 — number, sign + decimals"/>
		<HxFormatInput $model={model} $field="price" pattern="@nd5f2"/>
	</HxFlex>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckFormatInput} from '@hxbl/components';

const model = ERO.reactive({amount: 10});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckFormatInput
			$model={model}
			$field="amount"
			pattern="@nugd7"
			$check={{handle: (_event, m) => ((m as {amount?: number}).amount ?? 0) > 0 ? void 0 : 'Amount must be greater than zero'}}
		/>
	</div>
);
```
