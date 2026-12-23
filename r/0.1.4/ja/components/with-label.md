# WithLabel

## 基本的な使い方

任意のリアクティブコンポーネントの上にラベル行を配置するラベル用の HOC です。ラベルは `HxLabel` を通じてレンダリングされるため、`~` で始まる文字列は i18n キーとして翻訳されます。任意のツールチップをラベルの横のアイコンに添付できます。

---

## HxWithLabel (HOC)

任意のリアクティブコンポーネントをラベル行付きでラップします。1 行目に `$label` とツールチップのアイコン、2 行目にラップされたコンポーネントが配置されます。ラッパーは縦方向の flex コンテナーで、ラップされたコンポーネントは幅いっぱいを占めます。HOC は `$visible`、`$disabled`、`$readonly` を解決してその真偽値をラップされたコンポーネントに渡し、レイアウト props（`fGrow`、`fAlignSelf`、`gRow`、`gRows`、`gCol`、`gCols`、`gJustifySelf`、`gAlignSelf`）を自身で消費してラッパー `<div data-hx-with-label-box="">` に書き込みます。

```tsx
import { HxWithLabel, HxInput } from '@hxbl/components';

const LabeledInput = HxWithLabel(HxInput);

<LabeledInput
  $model={form}
  $field="email"
  $label="Email"
  $labelTooltip={{ content: 'This field is required' }}
  placeholder="you@example.com"
/>
```

### Props

| Prop | 型 | デフォルト | 説明 |
|------|------|---------|-------------|
| `$label` | `ReactNode` | — | `HxLabel` を通じてレンダリングされるラベルの内容。i18n キーには `~` をプレフィックスとして付けてください |
| `$labelTooltip` | `HxWithLabelTooltipProps` | — | ラベルのアイコンに表示されるツールチップ。省略するとアイコンが非表示になります |
| `$domLabelBox` | HTML attributes | — | ラッパー `<div>` への追加属性 |

### `$labelTooltip`

共有のツールチップオプション（`content`、`position`、`zIndex`、`showDelay`、`hideDelay`）を `icon` フィールドで拡張します。ツールチップはアイコンのみに添付されます。

| `icon` | レンダリングされるアイコン | 色 |
|--------|---------------|-------|
| `'required'`（デフォルト） | `Asterisk` | `danger` |
| `'info'` | `Info` | `info` |
| `'question'` | `Question` | `primary` |
| 任意の `ReactNode` | そのままレンダリング | — |

`info` と `question` には、円形のシルエットがラベルのテキストに近づきすぎないよう、インライン開始方向の追加マージンが付きます。

### data 属性

| 属性 | 用途 |
|-----------|-------|
| `data-hx-with-label-box` | ラッパー `<div>`。レイアウト props とラッパーの HTML props を受け取ります |
| `data-hx-with-label-row` | ラベルとアイコンを保持する 1 行目の `<div>` |
| `data-hx-with-label-text` | ラベルの `HxLabel` span |
| `data-hx-with-label-icon` | アイコンの `HxLabel` span |
| `data-hx-with-label-icon-kind` | プリセットアイコンの種類: `required` / `info` / `question`。カスタムアイコンの場合は存在しません |

---

## ラベル付きコンポーネントを作成する

```tsx
import { HxWithLabel } from '@hxbl/components';

const LabeledSelect = HxWithLabel(HxSelect);
const LabeledTextarea = HxWithLabel(HxTextarea);
```

React がコンポーネントの同一性を安定して保てるよう、レンダリング関数内で `HxWithLabel` を呼び出すのではなく、モジュールごと（または `const` ごと）に 1 つのラップ済みコンポーネントを保持してください。


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxInput, HxWithLabel} from '@hxbl/components';

const LabeledInput = HxWithLabel(HxInput);
const model = ERO.reactive({email: '', nickname: ''});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 16, width: 280}}>
		<LabeledInput
			$model={model}
			$field="email"
			$label="Email"
			$labelTooltip={{content: 'This field is required'}}
			placeholder="you@example.com"
		/>
		<LabeledInput
			$model={model}
			$field="nickname"
			$label="Nickname"
			$labelTooltip={{content: 'Shown to other users', icon: 'info'}}
			placeholder="Your nickname"
		/>
	</div>
);
```
