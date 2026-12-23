# Alert

## 基本的な使い方

種類別のアイコン、メッセージ、フッターを備えたモーダルアラートダイアログ。`HxOverlay` をベースにしています。

アラートは**テンプレート**です。`id` を指定して一度レンダリングし、`useHxOverlay().show(id, $model)` で開きます。`show` を呼び出すまで何もレンダリングされません。

```tsx
const overlay = useHxOverlay();

// Template (render anywhere once)
<HxAlert
  id="save-alert"
  kind="info"
  message="Record saved successfully."
  tailingFooter={<HxButton text="OK" onClick={close} />}
/>

// Open it
overlay.show('save-alert', form);
```

`kind` はアイコンと色を選択します。`leadingFooter` / `tailingFooter` を渡さない限り、素の `HxAlert` は**ボタンをレンダリングしません**。

## 質問アラート

```tsx
<HxAlert
  id="delete-alert"
  kind="question"
  message="Delete this item?"
  leadingFooter={<HxButton text="No" variant="outline" onClick={close} />}
  tailingFooter={<HxButton text="Yes" color="danger" onClick={handleDelete} />}
/>
```

## 組み込みバリアント

```tsx
// Single OK button
<HxInfoAlert id="info" message="Information message" confirm={close} />
<HxSuccessAlert id="success" message="Done!" confirm={close} />
<HxWarnAlert id="warn" message="Warning!" confirm={close} />
<HxErrorAlert id="error" message="Failed!" confirm={close} />

// Yes / No buttons
<HxQuestionAlert id="question" message="Are you sure?" yes={handleYes} no={handleNo} />
```

すべてのコールバックは `(event, $model, context)` を受け取り、コールバックの実行後にアラートは自動的に閉じます。`yes` は必須、`no` は任意です。

## Props

| Prop | 型 | デフォルト | 説明 |
|------|------|---------|-------------|
| `id` | `string` | — | **必須。** `show()` が使用するテンプレート id |
| `kind` | `'info' \| 'success' \| 'question' \| 'warn' \| 'error' \| ReactNode` | — | アラートの種類、またはカスタムアイコン要素 |
| `message` | `ReactNode` | — | アラートの本文メッセージ |
| `leadingFooter` | `ReactNode` | — | フッター左側の内容 |
| `tailingFooter` | `ReactNode` | — | フッター右側の内容 |

組み込みバリアントは次を追加します:

| バリアント | Prop | 型 |
|---------|------|------|
| `HxInfoAlert` / `HxSuccessAlert` / `HxWarnAlert` / `HxErrorAlert` | `confirm` | `(ev, $model, context) => void` |
| `HxQuestionAlert` | `yes`（必須）、`no` | `(ev, $model, context) => void` |

`HxAlertProps` はオーバーレイの props から `role`、`maxHeight`、`hideOnClickBackdrop`、`hideOnEscape`、`children` を省略します。`width` は型上受け付けられますが、常に `"sm"` に強制されます。背景クリックと Escape ではアラートは閉じません。

## 種類のマッピング

| `kind` | アイコン | 色 | ボタン |
|--------|------|--------|---------|
| `'info'` | `Info` | `info`（青） | 素の `HxAlert` ではなし; `HxInfoAlert` では OK |
| `'success'` | `Success` | `success`（緑） | `HxSuccessAlert` では OK |
| `'warn'` | `Exclamation` | `warn`（オレンジ） | `HxWarnAlert` では OK |
| `'error'` | `Error` | `danger`（赤） | `HxErrorAlert` では OK |
| `'question'` | `Question` | `info`（青） | `HxQuestionAlert` では Yes / No |

## 確認

#### Demo: advanced

```tsx
import {useRef} from 'react';
import {ERO} from '@hxbl/data';
import {HxAlert, HxButton, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	const handle = useRef<Parameters<ReturnType<typeof useHxOverlay>['hide']>[0] | null>(null);
	const close = () => handle.current && overlay.hide(handle.current, () => void 0);
	return <>
		<HxButton text="Delete record" color="danger" onClick={() => {
			overlay.show('demo-alert-confirm', model, instance => {
				handle.current = instance;
			});
		}}/>
		<HxAlert id="demo-alert-confirm" kind="question" message="Delete this record? This cannot be undone."
			tailingFooter={<>
				<HxButton text="Cancel" variant="outline" onClick={close}/>
				<HxButton text="Delete" color="danger" onClick={close}/>
			</>}/>
	</>;
};
```


#### Demo: basic

```tsx
import {useRef} from 'react';
import {ERO} from '@hxbl/data';
import {HxAlert, HxButton, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	const handle = useRef<Parameters<ReturnType<typeof useHxOverlay>['hide']>[0] | null>(null);
	return <>
		<HxButton text="Show alert" onClick={() => {
			overlay.show('demo-alert', model, instance => {
				handle.current = instance;
			});
		}}/>
		<HxAlert
			id="demo-alert"
			kind="info"
			message="Record saved successfully."
			tailingFooter={<HxButton text="OK" onClick={() => {
				handle.current && overlay.hide(handle.current, () => void 0);
			}}/>}
		/>
	</>;
};
```
