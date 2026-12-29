# Tooltip

## 基本的な使い方

アクセサリーであり、単独のコンポーネントではありません — 共通 props を受け付ける任意のコンポーネントが共有の `tooltip` prop を介して付与できます。12 の配置位置、ビューポートを考慮したフリップ、RTL ミラーリングをサポートします。`HxTooltipProvider` によってポータルにレンダリングされ、`HxRoot` がすでにそれを含んでいます。

## 使い方

共通 props を受け付ける任意のコンポーネントが `tooltip` prop を付与できます; `usePropsToDomExpose` が `onMouseEnter` / `onMouseLeave` を自動的に配線します。フォーカスベースのツールチップ配線はありません。

```tsx
// Plain string content, default position 'top'
<HxButton text="Hover" tooltip="A short hint" />

// Any ReactNode as the content
<HxButton text="Hover" tooltip={<em>A short hint</em>} />

// Explicit options as an object
<HxButton text="Hover" tooltip={{ content: 'Below the button', position: 'bottom' }} />
```

`tooltip` は文字列、任意の `ReactNode`、またはオプションオブジェクトを受け付けます。オブジェクトのフィールド: `content`（必須）、`position`、`zIndex`、`showDelay`、`hideDelay`。遅延はインスタンスごとの上書きです; `showDelay` は少なくとも 100 ms にクランプされます。表示されたツールチップは `hideDelay`（デフォルト 5 秒）後、および祖先のスクロールまたはリサイズ時に自動的に隠れます。

## 位置

`HxTooltipPosition` — 12 の配置:

| ファミリー | 位置 |
|--------|-----------|
| 上 | `top` `top-left` `top-right` |
| 下 | `bottom` `bottom-left` `bottom-right` |
| 左 | `left` `left-top` `left-bottom` |
| 右 | `right` `right-top` `right-bottom` |

要求された位置に余地がない場合、ツールチップは一度だけ反対側（`top`↔`bottom`、`left`↔`right`）にフリップします; どちらも収まらない場合は要求された位置に留まります。上/下バリアントは垂直方向の余地のみ、左/右バリアントは水平方向の余地のみをチェックします。

## コンテキスト API

完全な制御が必要なコンポーネントは、ツールチップコンテキスト（`HxTooltipProvider` によって提供されるか、`HxRoot` 内にネストされています）を使用できます。

```tsx
const TooltipDemo = () => {
	const tooltip = useHxTooltip();
	const handleRef = useRef<HxTooltipInstanceHandle | undefined>(void 0);

	const show = (ev: MouseEvent<HTMLElement>) => {
		tooltip.show(
			{targetEl: ev.currentTarget, props: {content: 'Hello', position: 'top'}},
			handle => { handleRef.current = handle; }
		);
	};
	const hide = () => {
		if (handleRef.current != null) {
			tooltip.hide(handleRef.current);
			handleRef.current = (void 0);
		}
	};

	return <div onMouseEnter={show} onMouseLeave={hide}>Hover me</div>;
};
```

コンテキストはさらに汎用の `emit(type, ...args)` / `on(type, listener)` / `off(type, listener)`、およびツールチップのライフサイクルを観察する `onShow` / `offShow` と `onHide` / `offHide` を公開します。

## 設定

`configHxTooltip` はグローバルデフォルトを調整します:

| 設定 | デフォルト | 備考 |
|---------|---------|-------|
| `zIndex` | `1500` | 最小 15 |
| `showDelay` | `300` | ms、最小 100 |
| `hideDelay` | `5000` | ms、最小 1000 |
| `paddingX` / `paddingY` | `'sm'` / `'xs'` | デザインシステムの padding トークン |
| `arrowSize` | `8` | px、最小 0 |
| `minTriggerSize` | `40` | px、最小 0; ショルダー整列の矢印を導きます |
| `animationGapSize` | `16` | px、最小 0; ready/located モーションの間隔 |
| `gapToEdge` | `0` | px、最小 0; ビューポートの端との最小距離 |

## 配置

#### Demo: advanced

```tsx
import {HxButton, HxFlex} from '@hxbl/components';

export default () => (
	<HxFlex direction="dir-x" gapX="sm">
		<HxButton text="Top" tooltip={{content: 'Top side', position: 'top'}}/>
		<HxButton text="Right" tooltip={{content: 'Right side', position: 'right'}}/>
		<HxButton text="Bottom" tooltip={{content: 'Bottom side', position: 'bottom'}}/>
		<HxButton text="Left" tooltip={{content: 'Left side', position: 'left'}}/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxButton, HxFlex} from '@hxbl/components';

export default () => (
	<HxFlex direction="dir-x" gapX="sm">
		<HxButton text="Top" tooltip="A short hint"/>
		<HxButton text="Bottom" tooltip={{content: 'Below the button', position: 'bottom'}}/>
	</HxFlex>
);
```
