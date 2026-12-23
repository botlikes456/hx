# Hooks

`@hxbl/components` がエクスポートする React フック。

---

## useHxInputCompositionHandlers

入力の IME コンポジションイベントをラップし、CJK コンポジションがアクティブな間はテキストをバッファリングして、コンポジション途中でモデルが更新されないようにします。

```ts
import { useHxInputCompositionHandlers } from '@hxbl/components';

const { onCompositionStart, onCompositionEnd } = useHxInputCompositionHandlers({
  $model,
  context,
  compositionRef,      // { enabled, text }, shared with the value handlers
  onTextValueChange,   // receives the final text when composition ends
  onCompositionStart: onStart,   // optional, called after the built-in handling
  onCompositionEnd: onEnd        // optional, called after the built-in handling
});
```

`compositionRef.current.enabled` が `true` の間、テキストの変更はモデルに届かず `compositionRef.current.text` にバッファリングされます。`onCompositionEnd` はフラグをクリアし、最終テキストを `onTextValueChange` に転送します。

---

## useHxInputValueChangeAndCommit

入力の表示テキストを `@hxbl/data` モデルに接続し、2 つの更新戦略（デバウンス（デフォルト）とブラーのみ）を提供します。これは `HxInput`、`HxTextarea`、`HxFormatInput` の共有コアです; カスタム入力を構築している場合を除き、これらのコンポーネントを使用してください。

```ts
import { ERO } from '@hxbl/data';
import { useFuncResultRef, useHxInputValueChangeAndCommit } from '@hxbl/components';

const context = useHxContext();
const valueBeforeEmitRef = useFuncResultRef(() => ({
  $model,
  $field,
  value: fromModel(ERO.revoke(ERO.getValue($model, $field)), context)
}));
const compositionRef = useRef({ enabled: false, text: '' });

const { onTextValueChange, commitCurrentValue } = useHxInputValueChangeAndCommit({
  $model,
  $field,
  fromModelValue: fromModel,   // model value -> display string, required
  toModelValue: toModel,       // display string -> model value, identity when omitted
  emitChangeOnBlur,
  emitChangeDelay,
  context,
  valueBeforeEmitRef,
  compositionRef
});
```

- `onTextValueChange(text)` — すべての変更時と IME コンポジション終了時に呼び出します。
- `commitCurrentValue(text)` — フォーカスが外れたときと Enter 時に呼び出します: モデルを表示テキストと同期し、値が実際に変化したときに change イベントを発行します。

`emitChangeOnBlur` が戦略を選択します。`true` のとき、すべてのキー入力がモデルをサイレントに書き込み、フォーカスが外れたとき / Enter のみが発行します; `false` のとき、更新は `emitChangeDelay` ミリ秒の非アクティブ後に発行され、`0` は即座に発行します。

`valueBeforeEmitRef` は最後に発行された表示値と、それが属する `$model` / `$field` を保持する `MutableRefObject<ValueBeforeEmitRefType<T>>` です。フックはそのバインディングが変わると現在のモデル値から再導出するため、マウントされた入力の再バインドが誤った change イベントを発行しません。

---

## useSelectOptions

セレクト系コンポーネントのオプションリストを読み込み、ref に保持します。

```ts
import { useSelectOptions } from '@hxbl/components';

const optionsRef = useSelectOptions({
  $model,                       // required
  $field,                       // required
  captureValueChangeOnOptionsChange: true,  // default
  mainOptionsHolder: false      // true for the component that owns/loads the options
});

optionsRef.current; // { options: Array<HxSelectOption>, loaded: boolean }
```

フックはオプションの読み込み/変更イベントも購読し、`captureValueChangeOnOptionsChange` が true のとき新しい値を `$model` / `$field` を通じて書き戻します。低レベルのイベントコンテキスト（`askOptions`、`onOptionsLoad`、`onValueChange`、…）には `useHxSelectOptions()` を使用してください。

---

## useHxPopup

`HxPopupProvider` が提供するポップアップコンテキストにアクセスします。ポップアップを制御するためにポップアップ内容の内部で使用します。

```ts
import { useHxPopup } from '@hxbl/components';

function PopupContent() {
  const { hide, relayout, on, off, emit } = useHxPopup();
  return <HxButton text="Close" onClick={hide} />;
}
```

`show(triggerEl, options)` はトリガー要素とレンダリングオプションを必要とするため、通常はポップアップ内容ではなくトリガーコンポーネントによって開かれます。`on` / `off` / `emit` はトリガーとポップアップ内容の間で共有されるカスタムイベントチャネルを提供します。

---

## usePopupVisibleRef

`HxPopup` のトリガー側可視性マネージャーで、`useHxPopup` と組み合わせて使用するように設計されています。ポップアップのトリガーが常に必要とする 3 つをバンドルします:

- 外部の `focusin` / `click` 検出 — 操作がトリガーとポップアップの両方の外に着地したときにポップアップを閉じます。
- 祖先の `scroll` / `resize` 検出 — ポップアップが開いている間 `relayout` を呼び出し、トリガーがビューの外へスクロールしたときに閉じます。
- ポップアップコンテキスト自体 — `context` として返されるため、トリガーが別途 `useHxPopup` を呼ぶ必要はありません。

```ts
import { usePopupVisibleRef } from '@hxbl/components';

const triggerRef = useRef<HTMLDivElement>(null);
const { context, visibleRef } = usePopupVisibleRef({
  elementRef: triggerRef,
  beforeHideByFocusInOrClickOutPopup: () => triggerRef.current?.removeAttribute('data-hx-focus'),
  onFocusInOrClickInPopup: () => triggerRef.current?.setAttribute('data-hx-focus', '')
});

visibleRef.current.show(disabled, {minWidth, maxHeight, position: 'bottom'});  // open
visibleRef.current.hide();                                                    // close
```

`visibleRef.current` は `show(disabled, options?)`、`hide()`、`isVisible()`、`clean()` を公開します。

`isVisible()` はポップアップポータルにライフサイクル状態（`useHxPopup().isVisible`）を問い合わせるため、トリガーとポップアップは常に一致します。ポップアップが表示された瞬間から閉じるアニメーションが完了するまで `true` を報告します。

`options` は `HxPopupRenderOptions` です — `position` / `alignTo` が配置を強制し、`minWidth` / `maxWidth` / `minHeight` / `maxHeight` がポップアップのサイズを設定します。祖先がスクロールまたはリサイズしてポップアップが再レイアウトするとき、同じオプションが再利用されます。

`context.show()` / `context.hide()` ではなく `visibleRef.current.show()` / `.hide()` を使用してください: `show` はすでに `context.show(elementRef.current, options)` を呼び出し、`hide` はすでに `context.hide()` を呼び出します。両方を呼ぶと `popup-hide` が 2 回発行されます。`clean()` はリスナーのみをアンインストールし、アンマウント時のクリーンアップ用です。

`disabled` 引数はポップアップが開くのを防ぎません — インストールされたリスナーが反応するかどうかを決めるだけです。呼び出しは独自の `!disabled` チェックでガードしてください。

オプションのコールバックは初回レンダリング時にキャプチャされ、再構築されません。そのため純粋に保つか、安定した refs のみを参照してください。`ignoreFocusIn` / `ignoreClick` はデフォルトチェックを拡張するのではなく置き換えます: 提供すると、組み込みの「ターゲットは `elementRef` 内にある」テストが実行されなくなるため、`false` を返すと「このイベントを無視しない」という意味になります。

---

## useHxTabHeader

囲んでいるタブヘッダーのイベント駆動コンテキストにアクセスします。リスナー登録のみを持ちます。パッケージの barrel からエクスポートされます。

```ts
import { useHxTabHeader } from './tab-header-provider';

const tabHeader = useHxTabHeader();
tabHeader.onCheckActive(listener);   // answer check requests
tabHeader.offCheckActive(listener);
tabHeader.onActive(listener);        // hear activation requests
tabHeader.offActive(listener);
```

---

## useHxTabBody

囲んでいるタブボディのイベント駆動コンテキストにアクセスします: `checkActive(callback)`、`checkActiveable(callback)`、`active({markOrIndex, activeCheck?, activeableCheck?})` — 最後のものはタブ内のコンポーネントが自身でタブをアクティブ化できます（`activeCheck` はすでにアクティブなターゲットをスキップし、`activeableCheck` は表示/無効を尊重し、どちらもデフォルトは `true`）。パッケージの barrel からエクスポートされます。タブのサブツリー外では `findClosestHxTabBody(useHxContext())` で取得します。

---

## useHxTabs

タブコンテナのイベント駆動コンテキストにアクセスします。`tabs` / `activeMark` / `switchToTab` フィールドはありません。パッケージの barrel からエクスポートされます。タブのサブツリー外では `findClosestHxTabs(useHxContext())` で取得します。

```ts
import { useHxTabs } from './tabs-provider';

const tabs = useHxTabs();
tabs.getActiveMarkAndIndex((index, mark) => { /* ... */ });
tabs.checkActive(markOrIndex, active => { /* ... */ });
tabs.checkActiveable(markOrIndex, activeable => { /* ... */ });
tabs.active(markOrIndex);        // request activation
tabs.doActive(index, mark);      // perform activation after validation
tabs.activeChanged(active, index, mark);
```

各メソッドには `on…` / `off…` リスナー対応メソッドがあります。完全な一覧は `HxTabsContext` を参照してください。

---

## useHxHierarchy

最も近い `HxHierarchyProvider` の階層コンテキストを読み取ります。コンポーネントコンテキスト（tabs、tab body、tab header、panel、overlay instance、table、table body、table row、table cell）は React ツリーを反映したチェーンにラップされるため、任意のコンポーネントが名前で祖先コンテキストに到達できます。ポータル内容は宣言場所の祖先に解決されます。

```ts
import { useHxContext, useHxHierarchy } from '@hxbl/components';

const hierarchy = useHxHierarchy();                    // or useHxContext().hierarchy
hierarchy?.closest('HxPanelContext');                 // nearest ancestor by registered name
hierarchy?.ancestors();                               // all React-tree ancestors, nearest first
```

`useHxHierarchyBound(ref)` は最も近い階層コンテキストを要素の存続期間にわたって DOM 要素にバインドします; 要素は登録された名前を持つ `data-hx-hierarchy-context` とシンボルキーのハンドルを保持します。素の DOM コードからも React なしで同じ情報に到達できます:

```ts
import { closestComponentContextOf, componentContexts, componentContextsAndNames } from '@hxbl/components';

// cast to the structural context type you expect
const panel = closestComponentContextOf(el, 'HxPanelContext') as PanelContextLike | undefined;
componentContexts(el);          // every DOM-bound ancestor context, innermost first
componentContextsAndNames(el);  // the same list as { name, context } pairs
```

DOM ウォークは DOM バインドされた祖先のみを収集します; それより上の React ツリーの祖先は各エントリから `closest()` / `ancestors()` を通じて到達できます。

---

## useHxUpload

アップロードのイベントコンテキストにアクセスします。ファイルリストは直接公開されません。**パッケージの barrel からエクスポートされません** — アップロード実装の内部用です。

```ts
import { useHxUpload } from './upload-provider';

const upload = useHxUpload();
upload.fileUploaded(oldDetails, newDetails);
upload.fileDeleted(file);
upload.clearError();
upload.raiseError(errorNode);
```

各メソッドには `on…` / `off…` リスナー対応メソッドがあります（`onFileUploaded`、`onFileDeleted`、`onClearError`、`onRaiseError`）。

---

## useAcceptCheck

ギャラリーモードのアップロードが画像の `accept` タイプを宣言しているかを確認し、宣言していない場合はコンソール警告/テーブルをログに記録します。何も返しません。**パッケージの barrel からエクスポートされません。**

```ts
import { useAcceptCheck } from './use-accept-check';

useAcceptCheck('gallery', ['image/jpeg', 'image/png']);
```

シグネチャは `useAcceptCheck(variant: HxUploadVariant, accept?: string | string[])` です。accept 文字列を正規化するには `computeAccept(accept)` を使用します — カンマ区切りの文字列または `undefined` を返し、述語ではありません。

---

## useFuncResultRef

`current` 値が `func` の結果となり、マウント時に一度だけ評価される ref を作成します。

```ts
import { useFuncResultRef } from '@hxbl/components';

const optionsRef = useFuncResultRef(() => createExpensiveOptions());
const options = optionsRef.current;
```

`useRef(func())` — 引数が毎回のレンダリングで再評価され結果が破棄される — とは異なり、ここの `func` は厳密に一度だけ実行されます（遅延 `useState` 初期化子として）。返されるオブジェクトはレンダリングをまたいで安定した同一性を保つため、effect の依存配列に入れることが安全です。

`func` は二度と呼ばれないため、変化する props や state に依存してはいけません; 後の変更は無視されます（`useRef` の初期化子引数と同じ）。

---

## 共有内部フック

同じ基盤の上でカスタムコンポーネントを構築するためにエクスポートされています。

| フック | シグネチャ / 結果 |
|------|--------------------|
| `useDataMonitor(options)` | コンポーネント props から `$visible` / `$disabled` / `$readonly` / `$change` を読み取り、モニターを購読します; `{visible, disabled, readonly}` を返します |
| `useCheckMonitor(options)` | 監視対象のフィールドが変化したときに `$check` ルールを実行し、手動ディスパッチ用に登録します; `{error?: HxCheckResultWithLevel}` を返します。`on` のないルールは `$supplyOn` を使用し、どちらもない場合は手動ディスパッチでのみ実行されます。`elementRef` はディスパッチに渡されるメッセージ要素の ref です |
| `computeMonitorPaths(on, $model, def)` | パスまたはパス配列をルートからの絶対パスに正規化します |
| `useForceUpdate()` | **呼び出し元のコンポーネントのみ**を再レンダリングするディスパッチを返します（他のコンポーネントやプロバイダーは再レンダリングしません） |
| `useDualRef(fRef)` | 要素に付ける ref を返し、転送された ref をそれと同期します: 要素がアタッチされたときに設定され、デタッチされたときにクリアされます |
| `useDelayedFunc(defaultTimeout = 100)` | `{delay(key, func, timeout?), clear(key?)}` を返します; 非同期関数は await され、エラーはログに記録されます |
| `usePropsToDomExpose(rest, $model, context, dataAttrs?)` | コンポーネントの属性コンピューターを実行し、消費した props を削除し、ツールチップのホバー配線を追加します |
