import{t as e}from"./index-CXtlMkcC.js";var t=e(),n=void 0,r=`# もしデータが状態で、ページが DSL で、スタック全体が AI 志向だったら？

*useState のコピーもない。useEffect の同期もない。useRef の配線もない。あるのはリアクティブモデル、自動バインディング、ページ DSL — そして AI エージェントが読めるボキャブラリだけ。*

*[Medium](https://medium.com/@bradwoo8621/what-if-data-were-the-state-pages-were-a-dsl-and-the-whole-stack-was-ai-oriented-0b1f3763d6ad) にも公開しています。*

React のコンポーネントライブラリはすでにたくさんあります。美しく設計されたものもあれば、何百ものコンポーネントを備えたものもあり、必要なアクセシビリティのプリミティブをすべて提供するものもあります。もう 1 つ追加するには、「既存のものは自分たちの好みに合わなかった」よりも良い理由が必要です。

HX はその問いに対する私たちの答えです。**データが状態であり、ページが DSL である。** HX が存在する理由は 1 つです — **ほとんどの React コンポーネントライブラリは難しい部分をアプリケーションに残している。**

それらはボタン、入力、テーブル、ダイアログを提供します。そしてアプリケーションは、データをどこに置くか、フォームのフィールドがどうやってそこへ到達するか、バリデーションメッセージがどうやってフィールドへ届くか、無効なボタンがフォームが無効だとどうやって知るか、テーブルとフォームがどうやって同期を保つか、そして全体が \`useState\`、\`onChange\`、\`useEffect\` のフックの山にならないようにするにはどうするかを決めなければなりません。そのグルーコードこそが、ほとんどのエンタープライズ React アプリケーションが時間を費やす場所であり、ほとんどのバグが住み着く場所です。

HX はその問いを未解決のままにするのではなく、立場を取ります。単なるウィジェット集ではなく、つながり合った 4 つのアイデアからなる小さなスタックです。

1. **リアクティブモデル** — パスでアドレス指定する変更イベントを備えた、フレームワーク非依存のデータ層。
2. **自動バインディング** — コンポーネントは \`$model\` と \`$field\` を通じてモデルを読み書きします。
3. **ステートレス React** — ビジネスの状態はコンポーネントではなくモデルにあります。
4. **DSLilize** — ページ全体を読みやすいデータのツリーとして記述できます。

この 4 つのアイデアこそがライブラリが存在する理由です。それ以外のすべてはそこから従います — AI 志向の層も含めて。ページは出荷済みでテスト済みのボキャブラリを持つデータツリーであるため、人間もエージェントも同じ契約に対してページを生成し検証できます。この 4 つのアイデアは、エンタープライズチームが作業をどう分担するかも変えます。デザイナーやビジネスアナリストが、プログラマーが後からその場で深めることになるのと同じツリーでページを記述でき、書き直す必要がないのです。

## グルーコードの問題

典型的な React フォームがあります。すべての React 開発者が百回も書いてきたパターンです。

\`\`\`tsx
const [user, setUser] = useState({name: '', email: ''});

<Input
  value={user.name}
  onChange={event => setUser({...user, name: event.target.value})}
/>
<Input
  value={user.email}
  onChange={event => setUser({...user, email: event.target.value})}
/>
\`\`\`

最初は小さく始まります。やがてバリデーションを扱うフォームライブラリ、2 つのパネルを同期する共有ストア、フィールドが空のときにボタンを無効にする派生状態や \`useEffect\`、テーブル用の行データのコピー、そしてすべてのフィールドを覚えておく必要があるリセットアクションを追加します。状態のコピーはそれぞれ、値がずれる可能性のある場所になります。

これは React に対する批判ではありません。React の制御コンポーネントモデルはシンプルで予測可能です。しかしそのため、その上に構築されるすべてのコンポーネントライブラリは、同じ配線の問題をアプリケーションに返さなければなりません。

HX はデータ層でそれを解決します。

## 01 — リアクティブモデル

\`@hxbl/data\` は、**パスでアドレス指定する変更イベント**を持つプロキシベースのリアクティブモデルです。素のオブジェクトを作成し、\`reactive()\` でラップして、通常の JavaScript のように変更します。

\`\`\`ts
import {reactive, ERO} from '@hxbl/data';

const order = reactive({
  customer: {name: 'Ada Lovelace', email: 'ada@example.com'},
  amount: 1250.5
});

ERO.on(order, 'customer.name', event => {
  console.log(\`\${event.pathToRoot}: \${event.oldValue} -> \${event.newValue}\`);
});

order.customer.name = 'Grace Hopper';
\`\`\`

イベントはパス（\`customer.name\` や \`items.[0].quantity\`）、古い値、新しい値を持ちます。ワイルドカードも機能します。\`customer.*\` はサブツリー全体を監視し、\`*\` はすべてを監視します。配列もリアクティブであるため、\`push\`、\`splice\`、\`sort\` などが変更を発行します。

このレベルでは React の状態は関与しません。モデルは、イベントハンドラー、バリデーション関数、サービス、テストなど、どこからでも同期的に読み取れる可変ストアであり、現在の値を React に尋ねる必要はありません。

## 02 — 自動バインディング

コンポーネントはそのモデルに直接バインドします。

\`\`\`tsx
<HxInput $model={order} $field="customer.name" />
<HxLabel $model={order} $field="customer.name" />
\`\`\`

書くべき \`value\` / \`onChange\` のペアはありません。入力欄に入力するとプロキシを通じて書き込まれ、そのパスを購読しているすべてのコンポーネントが更新されます — 入力欄の隣にあっても、別のタブにあっても、テーブルのセルにあっても、それに依存するツールバーにあってもです。共有コンテキスト、イベントバス、親の再レンダリングは不要で、コンポーネント間の同期はモデルのイベントシステムから自然に得られます。

\`$model\` は**ツリーの下方向にも継承されます**。コンテナに一度設定すれば、子孫は \`$field\` だけが必要です。

\`\`\`tsx
<HxPanel $model={order} $field="customer">
  <HxInput $field="name" />
  <HxInput $field="email" />
</HxPanel>
\`\`\`

リアクティブ状態も同じバインディングの話の一部です。\`$visible\`、\`$disabled\`、\`$readonly\` は、真偽値、関数、または監視対象のパスが変化したときに再評価される \`{on, handle}\` モニターを受け付けます。ボタンは \`customer.name\` が空でないことに依存でき、\`order.locked\` が切り替わるとフィールドを読み取り専用にできます。バリデーションは \`$check\` で宣言され、同じリアクティブモデルを通じて実行されます。

その結果、1 つのモデル、1 つのバインディングスタイル、そしてそれらの間に配線層がありません。

## 03 — ステートレス React

これは人々がよく誤解するアイデアなので、正確に言っておく価値があります。**データが状態です**。

「ステートレス React」は、React アプリに状態がまったくないという意味ではありません。**ビジネスの状態がコンポーネントの状態の中に存在しない**という意味です。モデルがそれを所有します。コンポーネントは、表示するパスを購読し、編集するパスへ書き込む小さなレンダラーです。React の \`useState\` は、開いているポップアップやホバー中の行といった UI のみの関心事のために取っておきます。

それには実際的な帰結があります。

- フォームは、編集しているレコードのコピーを保持しません。
- テーブルは、レンダリングしている行のコピーを保持しません。
- ツールバーは、フォームが有効かどうかを知るためだけに 4 階層も props を掘り下げる必要がありません。
- リセットはモデルの変更であり、各コンポーネントのローカル状態を巡るツアーではありません。

ライブラリは通常どおり React を使用します。通常の React 18/19 コンポーネントで、React によってレンダリングされ、実装が必要とする場所でフックとコンテキストを使用します。違いは信頼できる情報源がどこにあるかです。React のレンダーモデルは変わりません。コンポーネントはパスを明示的に購読し、関心のあるパスが変化したときだけ更新します。

これによりモデルはテストしやすくなります。コンポーネントツリーをマウントせずに、モデルを変更し、バリデーターを呼び出し、結果をアサートできます。

## 04 — DSL 化（DSLilize）

データが状態なら、次の問いは自然です。ページ自体はなぜ手で配線した JSX である必要があるのでしょうか。

HX は 2 つ目のパッケージ \`@hxbl/page\` を提供し、ページを**読みやすい素のデータのツリー**として記述します。ページはページのように見えます。

\`\`\`ts
import {page, flex, grid, input, select, table, button, label, renderPage} from '@hxbl/page';

const tree = page.flex.vertical({gapY: 'md', $model: order}, [
  grid.c12({gapX: 'md'}, [
    input({$field: 'customer.name', $label: 'Customer', gridColumnSpan: 6}),
    select({$field: 'priority', $label: 'Priority', gridColumnSpan: 6, options: priorityOptions}),
    table({
      $field: 'items',
      gridColumnSpan: 12,
      headers: [{title: 'SKU'}, {title: 'Item'}, {title: 'Qty'}],
      columns: [
        {content: label({$field: 'sku'})},
        {content: label({$field: 'name'})},
        {content: label({$field: 'quantity'})}
      ]
    })
  ]),
  button('Submit', {color: 'primary', $events: {onClick: submit}})
]);

const element = renderPage(tree);
\`\`\`

コンポーネントライブラリですでに知っているのと同じ名前 — \`$model\`、\`$field\`、\`$visible\`、\`$disabled\`、\`$check\`、\`$change\` — がツリーレベルで機能します。コンストラクターは素のオブジェクトを返し、それ自体では何もレンダリングしません。ランタイムはツリーを検証し、同じ本物の \`@hxbl/components\` コンポーネントを通じてレンダリングします。

「DSLilize」はこれに使う私たちの動詞です。ページを読みやすくシリアライズ可能な記述に変えることです。依然として TypeScript であり、依然としてコンパイラーにチェックされ、内部は依然として React ですが、構成の層がデータなのです。

なぜそれが重要なのか。

- **ページは結果のように読めます。** レイアウト、フィールド、テーブル、アクションが、複数のコンポーネントファイルに散らばるのではなく、1 つのインデントされたツリーに見えます。
- **ページ全体が 1 つのモデルを共有します。** バインディング、バリデーション、リアクティブ状態、アクションはルートから継承されます。
- **データとして検査できます。** ツリーは素のオブジェクトであるため、ツールがそれを走査し、検証し、生成できます。
- **ツールが読めるように設計されています。** ツリーは素のデータであるため、検査、検証、シリアライズ、生成が可能で、AI エージェントによるものも含みます。次のセクションではその仕組みを説明します。

すべてのアプリケーションがページをツリーとして書くべきだと主張するつもりはありません。\`@hxbl/components\` は通常の React コンポーネントライブラリであり続け、DSL には任意の React コンポーネントやネイティブタグのためのエスケープハッチ（\`hxc\` / \`rc\`）があります。しかし、フォームが多くテーブルが多いエンタープライズページでは、ページをデータとして記述することでグルーの層がもう 1 つ取り除かれます。

## デザイナーや BA から本番まで、書き直しなしで

エンタープライズソフトウェアチームで最も高くつく引き継ぎの 1 つは、ビジネスのページを理解している人々と、それを実装する人々の間で起こります。

ビジネスアナリストやデザイナーは、注文画面に何が含まれるべきかを知っています。どのフィールドがまとまるか、送信後にどれが読み取り専用になるか、テーブルがフォームの下にどう配置されるか、どのアクションが確認ダイアログを開くか、顧客名が短すぎるときにどのバリデーションメッセージが表示されるか。彼らはそれをチケット、Figma のフレーム、スプレッドシート、または会議で表現します。そして開発者がそれを React に翻訳します。コンポーネントツリー、状態、ハンドラー、バリデーション、オーバーレイです。要件が変わり、Figma のフレームが変わり、チケットが更新され — React の実装が再び翻訳されます。翻訳のたびに詳細が失われ、ビジネスルールを気にかけている人々は、そのルールが住むコードを読めません。

HX はその引き継ぎの媒体を変えます。

ページは文書化されたノードからなる素のツリーであるため、デザイナーや BA はそれを直接記述できます — 手で、デザイン JSON の成果物を編集して、または出荷済みのボキャブラリを読む AI アシスタントとともに。彼らは実装が使うのと同じ概念で作業します。\`flex.vertical\`、\`grid.c12\`、\`$label\` 付きの \`input\`、列定義付きの \`table\`、\`$events\` がダイアログを開く \`button\`。その結果は、後で書き直さなければならないモックアップではありません。構造、ラベル、レイアウト、インタラクションの意図をすでに表現した、読みやすいページ記述です。

そしてプログラマーは同じツリーを受け取り、その場で深めます。

- ルートの \`$model\` をバインドし、\`$field\` パスを追加する。
- \`$check\` のバリデーション、\`$visible\` / \`$disabled\` / \`$readonly\` のルール、\`$change\` のモニターを追加する。
- \`$events\` と \`context\` API（\`overlay\`、\`checks\`、\`language\`、\`theme\`）を通じて実際のイベントハンドラーをアタッチする。
- プレースホルダーのオプションを動的なソースに置き換え、ページネーションをつなぎ、オーバーレイとトーストを配線する。
- カスタムの React コンポーネントが必要な場所に \`hxc\` / \`rc\` のエスケープハッチを追加する。

2 つの段階の間で捨てられるものは何もありません。「BA の記述」と「本番のページ」の差分は、ビジネスロジックそのもの — バインディング、バリデーション、ハンドラー、データ — であり、視覚的な成果物から別のプログラミングモデルへの書き直しではありません。プログラマーが終わった後でも、デザイナーはツリーを読めます。BA は、自分が求めたルールが本当に意図した場所にあるかをレビューできます。要件が変わったとき、変更は 1 つの読みやすい場所で行われ、\`validatePage(tree)\` がブラウザーを開く前に正確なノードパスで構造上の誤りを報告します。

この分担はデザイナーや開発者を置き換えることではありません。デザイナーは依然として視覚的なデザイン、インタラクションのニュアンス、デザインシステムを所有し、開発者は依然としてアーキテクチャ、データフロー、パフォーマンス、本番品質を所有します。消えるのは、「ページが何を意味するか」と「ページが何であるか」の間の、情報が失われる翻訳層です。ページツリーはその両方です。これは多くのエンタープライズチームが欠いてきた部分です。ビジネスの言葉から本番コードへの引き継ぎを生き延びる、共有された実行可能な画面の記述です。


## 設計から AI 志向

現在多くのライブラリが「AI サポート」を薄いラッパーとして追加しています。プロンプト、ドキュメントページ、あるいは MCP サーバーです。HX は AI エージェントを同じアーキテクチャの第一級の消費者として扱います。なぜなら、上記の 4 つのアイデアはすでに、エージェントが異常に得意とするものを生み出しているからです — **有限のボキャブラリと、レンダリング前に検証できるデータツリー。**

AI 向けの層は、単一の JSON アセットとして \`@hxbl/page\` の中に同梱され、\`@hxbl/page/ai/vocabulary.json\` でエクスポートされます。後から生成されたドキュメントの散文ではなく、テストが照合する契約です。そこには以下が含まれます。

- **\`nodes\`** — すべてのページノードとその正確なファクトリー、フィールド、型、デフォルト、バリデーションルール、コンテンツルール。
- **\`guide\`** — ツリーの読み方: ノードの形状、DOM グループ、\`$model\` の伝播、オーバーレイテンプレートと参照。
- **\`patterns\`** — タスクの形をしたレシピ（「X が必要なときは、このようにノードを組み合わせる」）。ユーザーの要望から検証済みのページまでのエンドツーエンドのワークフローも含みます。対象読者を調整し、デフォルト付きで明晰化の質問をし、まず構造化されたデザイン JSON を書き、ERO モデルとページツリーを導き、ローディング/空/エラーの状態とアクセシビリティをカバーし、最後にレンダリング結果をブラウザーで視覚的に検証します。
- **\`reference\`** — 正確な参照資料: トークン、間隔の指標、グリッドのルール、フィールドのセマンティクス、データモデルのルール、i18n、テーマ設定、ランタイムの動作、ネイティブホスト API。
- **\`page_examples\`** — リスト、詳細/編集、作成フォーム、ダッシュボードのページについて、構造化されたデザイン JSON と検証済みのページ DSL を組み合わせた完全な例。
- **\`skill_materialization\`** — パターンと参照エントリーをホストプロジェクトのスキルに変えるためのガイダンス。

それに加えて、パッケージはエージェントにまずボキャブラリを読むよう指示する \`AGENTS.md\` チェックリストを同梱し、最も間違えやすい落とし穴（\`gridColumnSpan\` は直接のグリッドの子のみ、モデル駆動の \`$visible\`/\`$disabled\` にはモニターオブジェクト、日付/時刻の \`valueFormat\` のルール、\`hxc\` と \`rc\` の違いなど）を列挙し、ページの検証方法を文書化します。

なぜこれは、エージェントに大きなコンポーネントライブラリを与えて祈るよりうまくいくのでしょうか。

1. **文法は閉じていて明示的です。** エージェントは、prop が \`paddingY\` か \`paddingT\` かを推測する必要がなく、値がトークンかピクセルの数値かを推測する必要がなく、どの \`data-hx-*\` 属性がライブラリ管理かを推測する必要がありません。ボキャブラリはすべてのノードについて受け付けるフィールドと有効な値を列挙します。
2. **ページはシリアライズ可能です。** ページは素のオブジェクトのツリーであるため、エージェントは構造化されたデザイン JSON を生成し、それをページツリーに変え、検証し、その選択を説明できます。画面上の形状はデータの形状のままです。
3. **エラーは構造化されており、例外ではありません。** \`validatePage(tree)\` は、\`.result()\` が \`{valid, errors}\` を返すコレクターを返します。\`renderPage\` / \`renderRoot\` は、ツリーが無効なときに番号付きの \`Path=..., Message=...\` リストをレンダリングし、エージェントを空白の画面やスタックトレースに残しません。バリデーションは本番環境以外ではデフォルトで有効で、明示的に切り替えられます。
4. **ランタイムはエージェントを信頼できる情報源へ導きます。** バリデーションやレンダリングのたびに、ボキャブラリとエージェントガイドを指す開発専用のガイダンスメッセージがログ出力されます（\`configHxPageAiGuidance\` で設定可能）。そのためエージェントは、インターネットを検索する代わりに、失敗したページから契約を発見できます。
5. **ボキャブラリは検証されており、願望ではありません。** \`test/ai-spec.test.ts\` は、フィールドテーブル、共有フィールド、DOM グループがランタイムノードと同期していること、すべてのパターンが正しい形であることをアサートします。受け入れ基準は明示的です。エージェントはすべてのノードを正しく使え、ネイティブの能力を発見し、試行錯誤なしでページをレイアウトし、\`vocabulary.json\` だけから配信ワークフローをたどれる必要があります。

バインディングも同じ方向に機能します。\`$model\` と \`$field\` は素のオブジェクトへのパスを運ぶ文字列（\`order.customer\`、\`items.[0].quantity\`）であるため、エージェントは通常の JSON 操作で同じモデルを読み書きでき、パスにバインドされたすべてのコンポーネントが自身を更新します。\`@hxbl/components\`、\`@hxbl/data\`、\`@hxbl/page\` にまたがる共有ボキャブラリのおかげで、エージェントはルールを一度学べば、入力、テーブル、ピッカー、レイアウトコンテナ、オーバーレイに同じように適用できます。

これは HX のページが「AI 生成」であることや、エージェントが開発者を置き換えることを意味しません。ライブラリが、暗黙的なコンポーネントの慣習の背後に振る舞いを隠すのではなく、機械可読な契約、決定的なバリデーション、合成可能なプリミティブの小さなセットを公開しているという意味です。それは馴染みのないコードベースを読む人間にとっても役立ちます。エージェントがページを正しく構築できるボキャブラリは、新しいチームメイトにページツリーを読みやすくするのと同じものなのです。


## 争わずにスタイリング

React の状態だけが、コンポーネントライブラリが摩擦を生む場所ではありません。スタイリングももう一つです。

HX は CSS-in-JS を使用しません。コンポーネントは素の DOM をレンダリングし、スタイリングの表面を \`data-hx-*\` 属性を通じて公開します。

\`\`\`html
<button
  data-hx-button
  data-hx-color="danger"
  data-hx-button-variant="solid"
  data-hx-disabled=""
>
  Delete
</button>
\`\`\`

ホバー、フォーカス、アクティブ、無効、チェック済みといった状態も属性であるため、CSS は状態にネイティブに反応します。同じルールがマウスフォーカスとキーボードフォーカスの両方をカバーします。

さらに 2 つの判断がオーバーライドを地味なものにします。

- **スロットのカスタムプロパティ。** すべての視覚的な値は \`--hx-*\` カスタムプロパティです。再スタイルは通常、詳細度の連鎖と格闘する代わりに、トークンやスロット（\`--hx-button-font-family\`、\`--hx-bg-color-this-default\`）を再定義することを意味します。
- **1 つのカスケードレイヤー。** すべての HX スタイルシートは \`@layer hx\` に存在します。レイヤー化されていないアプリケーション CSS は詳細度に関係なく常に勝ちます — \`!important\` も、\`:where()\` の技も、コード生成時の軍拡競争もありません。

ライブラリはまた、自分が所有するものだけをリセットします。\`box-sizing\` と \`position: relative\` は \`[data-hx-root]\` / \`[data-hx-portal-root]\` にスコープされ、\`html\` / \`body\` のリセットはオプトインです。HX を既存のアプリにドロップしても、ホストページのボックスモデルを黙って変えることはできません。

これらの選択は API の一部です。\`sx\` props とランタイムのスタイルオブジェクトを好むなら、HX は意見が強く低レベルに感じられるでしょう。devtools で読める予測可能な CSS を好むなら、安心に感じられるでしょう。

## パッケージ内容

スタックは現在 3 つのパッケージを提供しています。

- **\`@hxbl/data\`** — パスでアドレス指定する変更イベントを持ち、ランタイム依存関係のないリアクティブモデル。
- **\`@hxbl/components\`** — React コンポーネント: 入力と書式入力、チェックボックスとラジオボタン、セレクト、マルチカレンダーの日時ピッカー、ボタンとアクションバー、レイアウトプリミティブ、パネル、タブ、テーブルとページネーション、オーバーレイ（ダイアログ、ドロワー、アラート、トースト、ポップアップ）、アップロード、ツールチップ、フック、ユーティリティ。約 35 個のコンポーネントで、すべてが同じ props ボキャブラリ、\`data-hx-*\` 属性、カスケードレイヤーを使用しています。
- **\`@hxbl/page\`** — ページ DSL、ランタイムのバリデーション、オーバーレイとレイアウトのコンストラクター、そして AI ボキャブラリ。

いくつかの機能は特筆に値します。

- **マルチカレンダーの日時ピッカー。** グレゴリオ暦に加えて、ピッカーは日本の元号、仏暦、中国暦、ヘブライ暦、エチオピア暦、イスラム暦、ペルシャ暦などのカレンダープロバイダーをサポートし、カレンダーごとのヘッダー、月名、元号の扱いを備えています。各プロバイダーは明示的に有効化され、キーボードとポインターのナビゲーションは 1 つのハイライト状態を共有するため、マウスにキーボードが持たないインタラクション経路はありません。
- **モデルにバインドされるテーブル。** 行の配列、列の定義、セルは入力と同じ \`$field\` メカニズムでバインドされます。フォームのフィールドを編集し、別のパネルやテーブルに表示するのに同期コードは不要です。
- **型付きのデザイントークン。** props は CSS カスタムプロパティに 1:1 で対応するトークンのユニオン（\`paddingX="md"\`、\`color="primary"\`、\`borderRadius="md"\`）を使用します。アドホックなピクセル値はトークン API ではなく \`style\` を通じて渡します。
- **プロバイダーにスコープされたイベントチャネル。** ポップアップ、セレクト、ピッカー、アップロード、アクションは、状態をルートのプロバイダーへ持ち上げる代わりに、スコープされたイベントエミッターを通じて内部的に通信します。

## トレードオフ

HX は制御コンポーネントライブラリのドロップイン置換ではなく、そうしようともしていません。これを採用することは、その思想を採用することを意味します。

- **モデルには明確な思想があります。** HX は独自のデータ層とバインディングスタイルを提供します。アプリケーションにすでに気に入っている状態コンテナがある場合、HX はフォームライブラリがするようにはそれにプラグインしません。
- **モデルは React のレンダーサイクルの外に存在します。** モデルを変更してもツリーは自動的に再レンダリングされません。コンポーネントはパスを明示的に購読します。これにより更新が対象を絞れ、ロジックがテスト可能になりますが、\`useState\` とは異なるメンタルモデルです。
- **CSS は API の一部です。** 再スタイルは、文書化された属性とカスタムプロパティに対して CSS を書くことを意味します。フォールバックできる JavaScript のスタイリング prop はありません。
- **エコシステムは若いです。** HX はバージョン 0.1.x です。コンポーネントの範囲は相当なものですが、コミュニティとサードパーティの統合はまだ形成中です。
- **ウィジェット集ではなく、フルスタックです。** 4 つのアイデアは個別よりも組み合わせたときに有用です。ボタンだけが必要なら、より大きなエコシステムの方が良い選択かもしれません。

採用前にライセンスも読む価値があります。非商用利用は MIT の条件でライセンスされ、商用利用にはプロジェクトごとの無料の登録と認証が必要です。商用登録は無料です。正確な条件はリポジトリの \`LICENSE\` を参照してください。

## 誰のためのものか

HX は、React でデータの多い内部アプリケーションを書くチームのために作られています。注文管理、バックオフィスのフォーム、設定可能なテーブル、多段階のワークフロー、モデル・バリデーション・アクション・オーバーレイを組み合わせたページなどです。また、データ層、バインディングの契約、ページの記述が、3 つの別々のライブラリに後付けされるのではなく一緒に設計されたときに、コンポーネントライブラリがどう見えるかという実験でもあります。

また、デザイナー、ビジネスアナリスト、開発者が同じエンタープライズページで作業しなければならないチームのためのものでもあります。ページツリーは 3 者すべてが読め、開発者はスクリーンショットからやり直す代わりに、BA やデザイナーが記述したものを深められます。

フォームがレコードを編集できるようにするためだけにレコードを React の状態にコピーしたことがある人、フィールドに基づいてボタンを無効にするために \`useEffect\` を書いたことがある人、サードパーティのコンポーネントを再スタイルするために \`!important\` と格闘したことがある人にとって、HX は一見の価値があります。

## リンク

- **ランディングページ:** [https://hxbl.vercel.app/](https://hxbl.vercel.app/)
- **ドキュメント:** [https://botlikes456.github.io/hx/](https://botlikes456.github.io/hx/)
- **Storybook（コンポーネント）:** [https://hxbl-storybook.vercel.app/components/](https://hxbl-storybook.vercel.app/components/)
- **Storybook（ページ DSL）:** [https://hxbl-storybook.vercel.app/page/](https://hxbl-storybook.vercel.app/page/)
- **GitHub:** [https://github.com/botlikes456/hx](https://github.com/botlikes456/hx)
- **npm:** [\`@hxbl/data\`](https://www.npmjs.com/package/@hxbl/data) · [\`@hxbl/components\`](https://www.npmjs.com/package/@hxbl/components) · [\`@hxbl/page\`](https://www.npmjs.com/package/@hxbl/page)

\`\`\`bash
npm install @hxbl/components
\`\`\`
`;function i(e){let n={a:`a`,code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h1,{id:`もしデータが状態でページが-dsl-でスタック全体が-ai-志向だったら`,children:`もしデータが状態で、ページが DSL で、スタック全体が AI 志向だったら？`}),`
`,(0,t.jsx)(n.p,{children:(0,t.jsx)(n.em,{children:`useState のコピーもない。useEffect の同期もない。useRef の配線もない。あるのはリアクティブモデル、自動バインディング、ページ DSL — そして AI エージェントが読めるボキャブラリだけ。`})}),`
`,(0,t.jsx)(n.p,{children:(0,t.jsxs)(n.em,{children:[(0,t.jsx)(n.a,{href:`https://medium.com/@bradwoo8621/what-if-data-were-the-state-pages-were-a-dsl-and-the-whole-stack-was-ai-oriented-0b1f3763d6ad`,children:`Medium`}),` にも公開しています。`]})}),`
`,(0,t.jsx)(n.p,{children:`React のコンポーネントライブラリはすでにたくさんあります。美しく設計されたものもあれば、何百ものコンポーネントを備えたものもあり、必要なアクセシビリティのプリミティブをすべて提供するものもあります。もう 1 つ追加するには、「既存のものは自分たちの好みに合わなかった」よりも良い理由が必要です。`}),`
`,(0,t.jsxs)(n.p,{children:[`HX はその問いに対する私たちの答えです。`,(0,t.jsx)(n.strong,{children:`データが状態であり、ページが DSL である。`}),` HX が存在する理由は 1 つです — `,(0,t.jsx)(n.strong,{children:`ほとんどの React コンポーネントライブラリは難しい部分をアプリケーションに残している。`})]}),`
`,(0,t.jsxs)(n.p,{children:[`それらはボタン、入力、テーブル、ダイアログを提供します。そしてアプリケーションは、データをどこに置くか、フォームのフィールドがどうやってそこへ到達するか、バリデーションメッセージがどうやってフィールドへ届くか、無効なボタンがフォームが無効だとどうやって知るか、テーブルとフォームがどうやって同期を保つか、そして全体が `,(0,t.jsx)(n.code,{children:`useState`}),`、`,(0,t.jsx)(n.code,{children:`onChange`}),`、`,(0,t.jsx)(n.code,{children:`useEffect`}),` のフックの山にならないようにするにはどうするかを決めなければなりません。そのグルーコードこそが、ほとんどのエンタープライズ React アプリケーションが時間を費やす場所であり、ほとんどのバグが住み着く場所です。`]}),`
`,(0,t.jsx)(n.p,{children:`HX はその問いを未解決のままにするのではなく、立場を取ります。単なるウィジェット集ではなく、つながり合った 4 つのアイデアからなる小さなスタックです。`}),`
`,(0,t.jsxs)(n.ol,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`リアクティブモデル`}),` — パスでアドレス指定する変更イベントを備えた、フレームワーク非依存のデータ層。`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`自動バインディング`}),` — コンポーネントは `,(0,t.jsx)(n.code,{children:`$model`}),` と `,(0,t.jsx)(n.code,{children:`$field`}),` を通じてモデルを読み書きします。`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`ステートレス React`}),` — ビジネスの状態はコンポーネントではなくモデルにあります。`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`DSLilize`}),` — ページ全体を読みやすいデータのツリーとして記述できます。`]}),`
`]}),`
`,(0,t.jsx)(n.p,{children:`この 4 つのアイデアこそがライブラリが存在する理由です。それ以外のすべてはそこから従います — AI 志向の層も含めて。ページは出荷済みでテスト済みのボキャブラリを持つデータツリーであるため、人間もエージェントも同じ契約に対してページを生成し検証できます。この 4 つのアイデアは、エンタープライズチームが作業をどう分担するかも変えます。デザイナーやビジネスアナリストが、プログラマーが後からその場で深めることになるのと同じツリーでページを記述でき、書き直す必要がないのです。`}),`
`,(0,t.jsx)(n.h2,{id:`グルーコードの問題`,children:`グルーコードの問題`}),`
`,(0,t.jsx)(n.p,{children:`典型的な React フォームがあります。すべての React 開発者が百回も書いてきたパターンです。`}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` [`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`user`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`setUser`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`] `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` useState`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({name: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`''`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, email: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`''`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`Input`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  value`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{user.name}`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  onChange`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =>`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` setUser`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`...`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`user, name: event.target.value})}`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`/>`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`Input`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  value`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{user.email}`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  onChange`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =>`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` setUser`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`...`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`user, email: event.target.value})}`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`/>`})})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`最初は小さく始まります。やがてバリデーションを扱うフォームライブラリ、2 つのパネルを同期する共有ストア、フィールドが空のときにボタンを無効にする派生状態や `,(0,t.jsx)(n.code,{children:`useEffect`}),`、テーブル用の行データのコピー、そしてすべてのフィールドを覚えておく必要があるリセットアクションを追加します。状態のコピーはそれぞれ、値がずれる可能性のある場所になります。`]}),`
`,(0,t.jsx)(n.p,{children:`これは React に対する批判ではありません。React の制御コンポーネントモデルはシンプルで予測可能です。しかしそのため、その上に構築されるすべてのコンポーネントライブラリは、同じ配線の問題をアプリケーションに返さなければなりません。`}),`
`,(0,t.jsx)(n.p,{children:`HX はデータ層でそれを解決します。`}),`
`,(0,t.jsx)(n.h2,{id:`01--リアクティブモデル`,children:`01 — リアクティブモデル`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`@hxbl/data`}),` は、`,(0,t.jsx)(n.strong,{children:`パスでアドレス指定する変更イベント`}),`を持つプロキシベースのリアクティブモデルです。素のオブジェクトを作成し、`,(0,t.jsx)(n.code,{children:`reactive()`}),` でラップして、通常の JavaScript のように変更します。`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {reactive, ERO} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` '@hxbl/data'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` order`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` reactive`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  customer: {name: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Ada Lovelace'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, email: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'ada@example.com'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`},`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  amount: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`1250.5`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`ERO`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`on`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(order, `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'customer.name'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =>`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  console.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`${"}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`pathToRoot`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"}: ${"}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`oldValue`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"} -> ${"}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`newValue`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"}`"}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`order.customer.name `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` 'Grace Hopper'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`イベントはパス（`,(0,t.jsx)(n.code,{children:`customer.name`}),` や `,(0,t.jsx)(n.code,{children:`items.[0].quantity`}),`）、古い値、新しい値を持ちます。ワイルドカードも機能します。`,(0,t.jsx)(n.code,{children:`customer.*`}),` はサブツリー全体を監視し、`,(0,t.jsx)(n.code,{children:`*`}),` はすべてを監視します。配列もリアクティブであるため、`,(0,t.jsx)(n.code,{children:`push`}),`、`,(0,t.jsx)(n.code,{children:`splice`}),`、`,(0,t.jsx)(n.code,{children:`sort`}),` などが変更を発行します。`]}),`
`,(0,t.jsx)(n.p,{children:`このレベルでは React の状態は関与しません。モデルは、イベントハンドラー、バリデーション関数、サービス、テストなど、どこからでも同期的に読み取れる可変ストアであり、現在の値を React に尋ねる必要はありません。`}),`
`,(0,t.jsx)(n.h2,{id:`02--自動バインディング`,children:`02 — 自動バインディング`}),`
`,(0,t.jsx)(n.p,{children:`コンポーネントはそのモデルに直接バインドします。`}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxInput`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{order} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`$field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"customer.name"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxLabel`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{order} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`$field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"customer.name"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`書くべき `,(0,t.jsx)(n.code,{children:`value`}),` / `,(0,t.jsx)(n.code,{children:`onChange`}),` のペアはありません。入力欄に入力するとプロキシを通じて書き込まれ、そのパスを購読しているすべてのコンポーネントが更新されます — 入力欄の隣にあっても、別のタブにあっても、テーブルのセルにあっても、それに依存するツールバーにあってもです。共有コンテキスト、イベントバス、親の再レンダリングは不要で、コンポーネント間の同期はモデルのイベントシステムから自然に得られます。`]}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`$model`}),` は`,(0,t.jsx)(n.strong,{children:`ツリーの下方向にも継承されます`}),`。コンテナに一度設定すれば、子孫は `,(0,t.jsx)(n.code,{children:`$field`}),` だけが必要です。`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxPanel`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{order} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`$field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"customer"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxInput`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"name"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxInput`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"email"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`</`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxPanel`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`リアクティブ状態も同じバインディングの話の一部です。`,(0,t.jsx)(n.code,{children:`$visible`}),`、`,(0,t.jsx)(n.code,{children:`$disabled`}),`、`,(0,t.jsx)(n.code,{children:`$readonly`}),` は、真偽値、関数、または監視対象のパスが変化したときに再評価される `,(0,t.jsx)(n.code,{children:`{on, handle}`}),` モニターを受け付けます。ボタンは `,(0,t.jsx)(n.code,{children:`customer.name`}),` が空でないことに依存でき、`,(0,t.jsx)(n.code,{children:`order.locked`}),` が切り替わるとフィールドを読み取り専用にできます。バリデーションは `,(0,t.jsx)(n.code,{children:`$check`}),` で宣言され、同じリアクティブモデルを通じて実行されます。`]}),`
`,(0,t.jsx)(n.p,{children:`その結果、1 つのモデル、1 つのバインディングスタイル、そしてそれらの間に配線層がありません。`}),`
`,(0,t.jsx)(n.h2,{id:`03--ステートレス-react`,children:`03 — ステートレス React`}),`
`,(0,t.jsxs)(n.p,{children:[`これは人々がよく誤解するアイデアなので、正確に言っておく価値があります。`,(0,t.jsx)(n.strong,{children:`データが状態です`}),`。`]}),`
`,(0,t.jsxs)(n.p,{children:[`「ステートレス React」は、React アプリに状態がまったくないという意味ではありません。`,(0,t.jsx)(n.strong,{children:`ビジネスの状態がコンポーネントの状態の中に存在しない`}),`という意味です。モデルがそれを所有します。コンポーネントは、表示するパスを購読し、編集するパスへ書き込む小さなレンダラーです。React の `,(0,t.jsx)(n.code,{children:`useState`}),` は、開いているポップアップやホバー中の行といった UI のみの関心事のために取っておきます。`]}),`
`,(0,t.jsx)(n.p,{children:`それには実際的な帰結があります。`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsx)(n.li,{children:`フォームは、編集しているレコードのコピーを保持しません。`}),`
`,(0,t.jsx)(n.li,{children:`テーブルは、レンダリングしている行のコピーを保持しません。`}),`
`,(0,t.jsx)(n.li,{children:`ツールバーは、フォームが有効かどうかを知るためだけに 4 階層も props を掘り下げる必要がありません。`}),`
`,(0,t.jsx)(n.li,{children:`リセットはモデルの変更であり、各コンポーネントのローカル状態を巡るツアーではありません。`}),`
`]}),`
`,(0,t.jsx)(n.p,{children:`ライブラリは通常どおり React を使用します。通常の React 18/19 コンポーネントで、React によってレンダリングされ、実装が必要とする場所でフックとコンテキストを使用します。違いは信頼できる情報源がどこにあるかです。React のレンダーモデルは変わりません。コンポーネントはパスを明示的に購読し、関心のあるパスが変化したときだけ更新します。`}),`
`,(0,t.jsx)(n.p,{children:`これによりモデルはテストしやすくなります。コンポーネントツリーをマウントせずに、モデルを変更し、バリデーターを呼び出し、結果をアサートできます。`}),`
`,(0,t.jsx)(n.h2,{id:`04--dsl-化dslilize`,children:`04 — DSL 化（DSLilize）`}),`
`,(0,t.jsx)(n.p,{children:`データが状態なら、次の問いは自然です。ページ自体はなぜ手で配線した JSX である必要があるのでしょうか。`}),`
`,(0,t.jsxs)(n.p,{children:[`HX は 2 つ目のパッケージ `,(0,t.jsx)(n.code,{children:`@hxbl/page`}),` を提供し、ページを`,(0,t.jsx)(n.strong,{children:`読みやすい素のデータのツリー`}),`として記述します。ページはページのように見えます。`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {page, flex, grid, input, select, table, button, label, renderPage} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` '@hxbl/page'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` tree`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` page.flex.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`vertical`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({gapY: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'md'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, $model: order}, [`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  grid.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`c12`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({gapX: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'md'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}, [`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    input`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({$field: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'customer.name'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, $label: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Customer'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, gridColumnSpan: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`6`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}),`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    select`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({$field: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'priority'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, $label: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Priority'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, gridColumnSpan: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`6`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, options: priorityOptions}),`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    table`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      $field: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'items'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      gridColumnSpan: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`12`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      headers: [{title: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'SKU'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}, {title: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Item'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}, {title: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Qty'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}],`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      columns: [`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        {content: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`label`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({$field: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'sku'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})},`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        {content: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`label`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({$field: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'name'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})},`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        {content: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`label`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({$field: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'quantity'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})}`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      ]`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    })`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ]),`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  button`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Submit'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, {color: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'primary'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, $events: {onClick: submit}})`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`]);`})}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` element`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` renderPage`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(tree);`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`コンポーネントライブラリですでに知っているのと同じ名前 — `,(0,t.jsx)(n.code,{children:`$model`}),`、`,(0,t.jsx)(n.code,{children:`$field`}),`、`,(0,t.jsx)(n.code,{children:`$visible`}),`、`,(0,t.jsx)(n.code,{children:`$disabled`}),`、`,(0,t.jsx)(n.code,{children:`$check`}),`、`,(0,t.jsx)(n.code,{children:`$change`}),` — がツリーレベルで機能します。コンストラクターは素のオブジェクトを返し、それ自体では何もレンダリングしません。ランタイムはツリーを検証し、同じ本物の `,(0,t.jsx)(n.code,{children:`@hxbl/components`}),` コンポーネントを通じてレンダリングします。`]}),`
`,(0,t.jsx)(n.p,{children:`「DSLilize」はこれに使う私たちの動詞です。ページを読みやすくシリアライズ可能な記述に変えることです。依然として TypeScript であり、依然としてコンパイラーにチェックされ、内部は依然として React ですが、構成の層がデータなのです。`}),`
`,(0,t.jsx)(n.p,{children:`なぜそれが重要なのか。`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`ページは結果のように読めます。`}),` レイアウト、フィールド、テーブル、アクションが、複数のコンポーネントファイルに散らばるのではなく、1 つのインデントされたツリーに見えます。`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`ページ全体が 1 つのモデルを共有します。`}),` バインディング、バリデーション、リアクティブ状態、アクションはルートから継承されます。`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`データとして検査できます。`}),` ツリーは素のオブジェクトであるため、ツールがそれを走査し、検証し、生成できます。`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`ツールが読めるように設計されています。`}),` ツリーは素のデータであるため、検査、検証、シリアライズ、生成が可能で、AI エージェントによるものも含みます。次のセクションではその仕組みを説明します。`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`すべてのアプリケーションがページをツリーとして書くべきだと主張するつもりはありません。`,(0,t.jsx)(n.code,{children:`@hxbl/components`}),` は通常の React コンポーネントライブラリであり続け、DSL には任意の React コンポーネントやネイティブタグのためのエスケープハッチ（`,(0,t.jsx)(n.code,{children:`hxc`}),` / `,(0,t.jsx)(n.code,{children:`rc`}),`）があります。しかし、フォームが多くテーブルが多いエンタープライズページでは、ページをデータとして記述することでグルーの層がもう 1 つ取り除かれます。`]}),`
`,(0,t.jsx)(n.h2,{id:`デザイナーや-ba-から本番まで書き直しなしで`,children:`デザイナーや BA から本番まで、書き直しなしで`}),`
`,(0,t.jsx)(n.p,{children:`エンタープライズソフトウェアチームで最も高くつく引き継ぎの 1 つは、ビジネスのページを理解している人々と、それを実装する人々の間で起こります。`}),`
`,(0,t.jsx)(n.p,{children:`ビジネスアナリストやデザイナーは、注文画面に何が含まれるべきかを知っています。どのフィールドがまとまるか、送信後にどれが読み取り専用になるか、テーブルがフォームの下にどう配置されるか、どのアクションが確認ダイアログを開くか、顧客名が短すぎるときにどのバリデーションメッセージが表示されるか。彼らはそれをチケット、Figma のフレーム、スプレッドシート、または会議で表現します。そして開発者がそれを React に翻訳します。コンポーネントツリー、状態、ハンドラー、バリデーション、オーバーレイです。要件が変わり、Figma のフレームが変わり、チケットが更新され — React の実装が再び翻訳されます。翻訳のたびに詳細が失われ、ビジネスルールを気にかけている人々は、そのルールが住むコードを読めません。`}),`
`,(0,t.jsx)(n.p,{children:`HX はその引き継ぎの媒体を変えます。`}),`
`,(0,t.jsxs)(n.p,{children:[`ページは文書化されたノードからなる素のツリーであるため、デザイナーや BA はそれを直接記述できます — 手で、デザイン JSON の成果物を編集して、または出荷済みのボキャブラリを読む AI アシスタントとともに。彼らは実装が使うのと同じ概念で作業します。`,(0,t.jsx)(n.code,{children:`flex.vertical`}),`、`,(0,t.jsx)(n.code,{children:`grid.c12`}),`、`,(0,t.jsx)(n.code,{children:`$label`}),` 付きの `,(0,t.jsx)(n.code,{children:`input`}),`、列定義付きの `,(0,t.jsx)(n.code,{children:`table`}),`、`,(0,t.jsx)(n.code,{children:`$events`}),` がダイアログを開く `,(0,t.jsx)(n.code,{children:`button`}),`。その結果は、後で書き直さなければならないモックアップではありません。構造、ラベル、レイアウト、インタラクションの意図をすでに表現した、読みやすいページ記述です。`]}),`
`,(0,t.jsx)(n.p,{children:`そしてプログラマーは同じツリーを受け取り、その場で深めます。`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[`ルートの `,(0,t.jsx)(n.code,{children:`$model`}),` をバインドし、`,(0,t.jsx)(n.code,{children:`$field`}),` パスを追加する。`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.code,{children:`$check`}),` のバリデーション、`,(0,t.jsx)(n.code,{children:`$visible`}),` / `,(0,t.jsx)(n.code,{children:`$disabled`}),` / `,(0,t.jsx)(n.code,{children:`$readonly`}),` のルール、`,(0,t.jsx)(n.code,{children:`$change`}),` のモニターを追加する。`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.code,{children:`$events`}),` と `,(0,t.jsx)(n.code,{children:`context`}),` API（`,(0,t.jsx)(n.code,{children:`overlay`}),`、`,(0,t.jsx)(n.code,{children:`checks`}),`、`,(0,t.jsx)(n.code,{children:`language`}),`、`,(0,t.jsx)(n.code,{children:`theme`}),`）を通じて実際のイベントハンドラーをアタッチする。`]}),`
`,(0,t.jsx)(n.li,{children:`プレースホルダーのオプションを動的なソースに置き換え、ページネーションをつなぎ、オーバーレイとトーストを配線する。`}),`
`,(0,t.jsxs)(n.li,{children:[`カスタムの React コンポーネントが必要な場所に `,(0,t.jsx)(n.code,{children:`hxc`}),` / `,(0,t.jsx)(n.code,{children:`rc`}),` のエスケープハッチを追加する。`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`2 つの段階の間で捨てられるものは何もありません。「BA の記述」と「本番のページ」の差分は、ビジネスロジックそのもの — バインディング、バリデーション、ハンドラー、データ — であり、視覚的な成果物から別のプログラミングモデルへの書き直しではありません。プログラマーが終わった後でも、デザイナーはツリーを読めます。BA は、自分が求めたルールが本当に意図した場所にあるかをレビューできます。要件が変わったとき、変更は 1 つの読みやすい場所で行われ、`,(0,t.jsx)(n.code,{children:`validatePage(tree)`}),` がブラウザーを開く前に正確なノードパスで構造上の誤りを報告します。`]}),`
`,(0,t.jsx)(n.p,{children:`この分担はデザイナーや開発者を置き換えることではありません。デザイナーは依然として視覚的なデザイン、インタラクションのニュアンス、デザインシステムを所有し、開発者は依然としてアーキテクチャ、データフロー、パフォーマンス、本番品質を所有します。消えるのは、「ページが何を意味するか」と「ページが何であるか」の間の、情報が失われる翻訳層です。ページツリーはその両方です。これは多くのエンタープライズチームが欠いてきた部分です。ビジネスの言葉から本番コードへの引き継ぎを生き延びる、共有された実行可能な画面の記述です。`}),`
`,(0,t.jsx)(n.h2,{id:`設計から-ai-志向`,children:`設計から AI 志向`}),`
`,(0,t.jsxs)(n.p,{children:[`現在多くのライブラリが「AI サポート」を薄いラッパーとして追加しています。プロンプト、ドキュメントページ、あるいは MCP サーバーです。HX は AI エージェントを同じアーキテクチャの第一級の消費者として扱います。なぜなら、上記の 4 つのアイデアはすでに、エージェントが異常に得意とするものを生み出しているからです — `,(0,t.jsx)(n.strong,{children:`有限のボキャブラリと、レンダリング前に検証できるデータツリー。`})]}),`
`,(0,t.jsxs)(n.p,{children:[`AI 向けの層は、単一の JSON アセットとして `,(0,t.jsx)(n.code,{children:`@hxbl/page`}),` の中に同梱され、`,(0,t.jsx)(n.code,{children:`@hxbl/page/ai/vocabulary.json`}),` でエクスポートされます。後から生成されたドキュメントの散文ではなく、テストが照合する契約です。そこには以下が含まれます。`]}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`nodes`})}),` — すべてのページノードとその正確なファクトリー、フィールド、型、デフォルト、バリデーションルール、コンテンツルール。`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`guide`})}),` — ツリーの読み方: ノードの形状、DOM グループ、`,(0,t.jsx)(n.code,{children:`$model`}),` の伝播、オーバーレイテンプレートと参照。`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`patterns`})}),` — タスクの形をしたレシピ（「X が必要なときは、このようにノードを組み合わせる」）。ユーザーの要望から検証済みのページまでのエンドツーエンドのワークフローも含みます。対象読者を調整し、デフォルト付きで明晰化の質問をし、まず構造化されたデザイン JSON を書き、ERO モデルとページツリーを導き、ローディング/空/エラーの状態とアクセシビリティをカバーし、最後にレンダリング結果をブラウザーで視覚的に検証します。`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`reference`})}),` — 正確な参照資料: トークン、間隔の指標、グリッドのルール、フィールドのセマンティクス、データモデルのルール、i18n、テーマ設定、ランタイムの動作、ネイティブホスト API。`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`page_examples`})}),` — リスト、詳細/編集、作成フォーム、ダッシュボードのページについて、構造化されたデザイン JSON と検証済みのページ DSL を組み合わせた完全な例。`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`skill_materialization`})}),` — パターンと参照エントリーをホストプロジェクトのスキルに変えるためのガイダンス。`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`それに加えて、パッケージはエージェントにまずボキャブラリを読むよう指示する `,(0,t.jsx)(n.code,{children:`AGENTS.md`}),` チェックリストを同梱し、最も間違えやすい落とし穴（`,(0,t.jsx)(n.code,{children:`gridColumnSpan`}),` は直接のグリッドの子のみ、モデル駆動の `,(0,t.jsx)(n.code,{children:`$visible`}),`/`,(0,t.jsx)(n.code,{children:`$disabled`}),` にはモニターオブジェクト、日付/時刻の `,(0,t.jsx)(n.code,{children:`valueFormat`}),` のルール、`,(0,t.jsx)(n.code,{children:`hxc`}),` と `,(0,t.jsx)(n.code,{children:`rc`}),` の違いなど）を列挙し、ページの検証方法を文書化します。`]}),`
`,(0,t.jsx)(n.p,{children:`なぜこれは、エージェントに大きなコンポーネントライブラリを与えて祈るよりうまくいくのでしょうか。`}),`
`,(0,t.jsxs)(n.ol,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`文法は閉じていて明示的です。`}),` エージェントは、prop が `,(0,t.jsx)(n.code,{children:`paddingY`}),` か `,(0,t.jsx)(n.code,{children:`paddingT`}),` かを推測する必要がなく、値がトークンかピクセルの数値かを推測する必要がなく、どの `,(0,t.jsx)(n.code,{children:`data-hx-*`}),` 属性がライブラリ管理かを推測する必要がありません。ボキャブラリはすべてのノードについて受け付けるフィールドと有効な値を列挙します。`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`ページはシリアライズ可能です。`}),` ページは素のオブジェクトのツリーであるため、エージェントは構造化されたデザイン JSON を生成し、それをページツリーに変え、検証し、その選択を説明できます。画面上の形状はデータの形状のままです。`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`エラーは構造化されており、例外ではありません。`}),` `,(0,t.jsx)(n.code,{children:`validatePage(tree)`}),` は、`,(0,t.jsx)(n.code,{children:`.result()`}),` が `,(0,t.jsx)(n.code,{children:`{valid, errors}`}),` を返すコレクターを返します。`,(0,t.jsx)(n.code,{children:`renderPage`}),` / `,(0,t.jsx)(n.code,{children:`renderRoot`}),` は、ツリーが無効なときに番号付きの `,(0,t.jsx)(n.code,{children:`Path=..., Message=...`}),` リストをレンダリングし、エージェントを空白の画面やスタックトレースに残しません。バリデーションは本番環境以外ではデフォルトで有効で、明示的に切り替えられます。`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`ランタイムはエージェントを信頼できる情報源へ導きます。`}),` バリデーションやレンダリングのたびに、ボキャブラリとエージェントガイドを指す開発専用のガイダンスメッセージがログ出力されます（`,(0,t.jsx)(n.code,{children:`configHxPageAiGuidance`}),` で設定可能）。そのためエージェントは、インターネットを検索する代わりに、失敗したページから契約を発見できます。`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`ボキャブラリは検証されており、願望ではありません。`}),` `,(0,t.jsx)(n.code,{children:`test/ai-spec.test.ts`}),` は、フィールドテーブル、共有フィールド、DOM グループがランタイムノードと同期していること、すべてのパターンが正しい形であることをアサートします。受け入れ基準は明示的です。エージェントはすべてのノードを正しく使え、ネイティブの能力を発見し、試行錯誤なしでページをレイアウトし、`,(0,t.jsx)(n.code,{children:`vocabulary.json`}),` だけから配信ワークフローをたどれる必要があります。`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`バインディングも同じ方向に機能します。`,(0,t.jsx)(n.code,{children:`$model`}),` と `,(0,t.jsx)(n.code,{children:`$field`}),` は素のオブジェクトへのパスを運ぶ文字列（`,(0,t.jsx)(n.code,{children:`order.customer`}),`、`,(0,t.jsx)(n.code,{children:`items.[0].quantity`}),`）であるため、エージェントは通常の JSON 操作で同じモデルを読み書きでき、パスにバインドされたすべてのコンポーネントが自身を更新します。`,(0,t.jsx)(n.code,{children:`@hxbl/components`}),`、`,(0,t.jsx)(n.code,{children:`@hxbl/data`}),`、`,(0,t.jsx)(n.code,{children:`@hxbl/page`}),` にまたがる共有ボキャブラリのおかげで、エージェントはルールを一度学べば、入力、テーブル、ピッカー、レイアウトコンテナ、オーバーレイに同じように適用できます。`]}),`
`,(0,t.jsx)(n.p,{children:`これは HX のページが「AI 生成」であることや、エージェントが開発者を置き換えることを意味しません。ライブラリが、暗黙的なコンポーネントの慣習の背後に振る舞いを隠すのではなく、機械可読な契約、決定的なバリデーション、合成可能なプリミティブの小さなセットを公開しているという意味です。それは馴染みのないコードベースを読む人間にとっても役立ちます。エージェントがページを正しく構築できるボキャブラリは、新しいチームメイトにページツリーを読みやすくするのと同じものなのです。`}),`
`,(0,t.jsx)(n.h2,{id:`争わずにスタイリング`,children:`争わずにスタイリング`}),`
`,(0,t.jsx)(n.p,{children:`React の状態だけが、コンポーネントライブラリが摩擦を生む場所ではありません。スタイリングももう一つです。`}),`
`,(0,t.jsxs)(n.p,{children:[`HX は CSS-in-JS を使用しません。コンポーネントは素の DOM をレンダリングし、スタイリングの表面を `,(0,t.jsx)(n.code,{children:`data-hx-*`}),` 属性を通じて公開します。`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`button`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  data-hx-button`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  data-hx-color`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"danger"`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  data-hx-button-variant`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"solid"`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  data-hx-disabled`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`""`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  Delete`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`</`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`button`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]})]})})}),`
`,(0,t.jsx)(n.p,{children:`ホバー、フォーカス、アクティブ、無効、チェック済みといった状態も属性であるため、CSS は状態にネイティブに反応します。同じルールがマウスフォーカスとキーボードフォーカスの両方をカバーします。`}),`
`,(0,t.jsx)(n.p,{children:`さらに 2 つの判断がオーバーライドを地味なものにします。`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`スロットのカスタムプロパティ。`}),` すべての視覚的な値は `,(0,t.jsx)(n.code,{children:`--hx-*`}),` カスタムプロパティです。再スタイルは通常、詳細度の連鎖と格闘する代わりに、トークンやスロット（`,(0,t.jsx)(n.code,{children:`--hx-button-font-family`}),`、`,(0,t.jsx)(n.code,{children:`--hx-bg-color-this-default`}),`）を再定義することを意味します。`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`1 つのカスケードレイヤー。`}),` すべての HX スタイルシートは `,(0,t.jsx)(n.code,{children:`@layer hx`}),` に存在します。レイヤー化されていないアプリケーション CSS は詳細度に関係なく常に勝ちます — `,(0,t.jsx)(n.code,{children:`!important`}),` も、`,(0,t.jsx)(n.code,{children:`:where()`}),` の技も、コード生成時の軍拡競争もありません。`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`ライブラリはまた、自分が所有するものだけをリセットします。`,(0,t.jsx)(n.code,{children:`box-sizing`}),` と `,(0,t.jsx)(n.code,{children:`position: relative`}),` は `,(0,t.jsx)(n.code,{children:`[data-hx-root]`}),` / `,(0,t.jsx)(n.code,{children:`[data-hx-portal-root]`}),` にスコープされ、`,(0,t.jsx)(n.code,{children:`html`}),` / `,(0,t.jsx)(n.code,{children:`body`}),` のリセットはオプトインです。HX を既存のアプリにドロップしても、ホストページのボックスモデルを黙って変えることはできません。`]}),`
`,(0,t.jsxs)(n.p,{children:[`これらの選択は API の一部です。`,(0,t.jsx)(n.code,{children:`sx`}),` props とランタイムのスタイルオブジェクトを好むなら、HX は意見が強く低レベルに感じられるでしょう。devtools で読める予測可能な CSS を好むなら、安心に感じられるでしょう。`]}),`
`,(0,t.jsx)(n.h2,{id:`パッケージ内容`,children:`パッケージ内容`}),`
`,(0,t.jsx)(n.p,{children:`スタックは現在 3 つのパッケージを提供しています。`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`@hxbl/data`})}),` — パスでアドレス指定する変更イベントを持ち、ランタイム依存関係のないリアクティブモデル。`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`@hxbl/components`})}),` — React コンポーネント: 入力と書式入力、チェックボックスとラジオボタン、セレクト、マルチカレンダーの日時ピッカー、ボタンとアクションバー、レイアウトプリミティブ、パネル、タブ、テーブルとページネーション、オーバーレイ（ダイアログ、ドロワー、アラート、トースト、ポップアップ）、アップロード、ツールチップ、フック、ユーティリティ。約 35 個のコンポーネントで、すべてが同じ props ボキャブラリ、`,(0,t.jsx)(n.code,{children:`data-hx-*`}),` 属性、カスケードレイヤーを使用しています。`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`@hxbl/page`})}),` — ページ DSL、ランタイムのバリデーション、オーバーレイとレイアウトのコンストラクター、そして AI ボキャブラリ。`]}),`
`]}),`
`,(0,t.jsx)(n.p,{children:`いくつかの機能は特筆に値します。`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`マルチカレンダーの日時ピッカー。`}),` グレゴリオ暦に加えて、ピッカーは日本の元号、仏暦、中国暦、ヘブライ暦、エチオピア暦、イスラム暦、ペルシャ暦などのカレンダープロバイダーをサポートし、カレンダーごとのヘッダー、月名、元号の扱いを備えています。各プロバイダーは明示的に有効化され、キーボードとポインターのナビゲーションは 1 つのハイライト状態を共有するため、マウスにキーボードが持たないインタラクション経路はありません。`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`モデルにバインドされるテーブル。`}),` 行の配列、列の定義、セルは入力と同じ `,(0,t.jsx)(n.code,{children:`$field`}),` メカニズムでバインドされます。フォームのフィールドを編集し、別のパネルやテーブルに表示するのに同期コードは不要です。`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`型付きのデザイントークン。`}),` props は CSS カスタムプロパティに 1:1 で対応するトークンのユニオン（`,(0,t.jsx)(n.code,{children:`paddingX="md"`}),`、`,(0,t.jsx)(n.code,{children:`color="primary"`}),`、`,(0,t.jsx)(n.code,{children:`borderRadius="md"`}),`）を使用します。アドホックなピクセル値はトークン API ではなく `,(0,t.jsx)(n.code,{children:`style`}),` を通じて渡します。`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`プロバイダーにスコープされたイベントチャネル。`}),` ポップアップ、セレクト、ピッカー、アップロード、アクションは、状態をルートのプロバイダーへ持ち上げる代わりに、スコープされたイベントエミッターを通じて内部的に通信します。`]}),`
`]}),`
`,(0,t.jsx)(n.h2,{id:`トレードオフ`,children:`トレードオフ`}),`
`,(0,t.jsx)(n.p,{children:`HX は制御コンポーネントライブラリのドロップイン置換ではなく、そうしようともしていません。これを採用することは、その思想を採用することを意味します。`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`モデルには明確な思想があります。`}),` HX は独自のデータ層とバインディングスタイルを提供します。アプリケーションにすでに気に入っている状態コンテナがある場合、HX はフォームライブラリがするようにはそれにプラグインしません。`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`モデルは React のレンダーサイクルの外に存在します。`}),` モデルを変更してもツリーは自動的に再レンダリングされません。コンポーネントはパスを明示的に購読します。これにより更新が対象を絞れ、ロジックがテスト可能になりますが、`,(0,t.jsx)(n.code,{children:`useState`}),` とは異なるメンタルモデルです。`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`CSS は API の一部です。`}),` 再スタイルは、文書化された属性とカスタムプロパティに対して CSS を書くことを意味します。フォールバックできる JavaScript のスタイリング prop はありません。`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`エコシステムは若いです。`}),` HX はバージョン 0.1.x です。コンポーネントの範囲は相当なものですが、コミュニティとサードパーティの統合はまだ形成中です。`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`ウィジェット集ではなく、フルスタックです。`}),` 4 つのアイデアは個別よりも組み合わせたときに有用です。ボタンだけが必要なら、より大きなエコシステムの方が良い選択かもしれません。`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`採用前にライセンスも読む価値があります。非商用利用は MIT の条件でライセンスされ、商用利用にはプロジェクトごとの無料の登録と認証が必要です。商用登録は無料です。正確な条件はリポジトリの `,(0,t.jsx)(n.code,{children:`LICENSE`}),` を参照してください。`]}),`
`,(0,t.jsx)(n.h2,{id:`誰のためのものか`,children:`誰のためのものか`}),`
`,(0,t.jsx)(n.p,{children:`HX は、React でデータの多い内部アプリケーションを書くチームのために作られています。注文管理、バックオフィスのフォーム、設定可能なテーブル、多段階のワークフロー、モデル・バリデーション・アクション・オーバーレイを組み合わせたページなどです。また、データ層、バインディングの契約、ページの記述が、3 つの別々のライブラリに後付けされるのではなく一緒に設計されたときに、コンポーネントライブラリがどう見えるかという実験でもあります。`}),`
`,(0,t.jsx)(n.p,{children:`また、デザイナー、ビジネスアナリスト、開発者が同じエンタープライズページで作業しなければならないチームのためのものでもあります。ページツリーは 3 者すべてが読め、開発者はスクリーンショットからやり直す代わりに、BA やデザイナーが記述したものを深められます。`}),`
`,(0,t.jsxs)(n.p,{children:[`フォームがレコードを編集できるようにするためだけにレコードを React の状態にコピーしたことがある人、フィールドに基づいてボタンを無効にするために `,(0,t.jsx)(n.code,{children:`useEffect`}),` を書いたことがある人、サードパーティのコンポーネントを再スタイルするために `,(0,t.jsx)(n.code,{children:`!important`}),` と格闘したことがある人にとって、HX は一見の価値があります。`]}),`
`,(0,t.jsx)(n.h2,{id:`リンク`,children:`リンク`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`ランディングページ:`}),` `,(0,t.jsx)(n.a,{href:`https://hxbl.vercel.app/`,children:`https://hxbl.vercel.app/`})]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`ドキュメント:`}),` `,(0,t.jsx)(n.a,{href:`https://botlikes456.github.io/hx/`,children:`https://botlikes456.github.io/hx/`})]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Storybook（コンポーネント）:`}),` `,(0,t.jsx)(n.a,{href:`https://hxbl-storybook.vercel.app/components/`,children:`https://hxbl-storybook.vercel.app/components/`})]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Storybook（ページ DSL）:`}),` `,(0,t.jsx)(n.a,{href:`https://hxbl-storybook.vercel.app/page/`,children:`https://hxbl-storybook.vercel.app/page/`})]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`GitHub:`}),` `,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx`,children:`https://github.com/botlikes456/hx`})]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`npm:`}),` `,(0,t.jsx)(n.a,{href:`https://www.npmjs.com/package/@hxbl/data`,children:(0,t.jsx)(n.code,{children:`@hxbl/data`})}),` · `,(0,t.jsx)(n.a,{href:`https://www.npmjs.com/package/@hxbl/components`,children:(0,t.jsx)(n.code,{children:`@hxbl/components`})}),` · `,(0,t.jsx)(n.a,{href:`https://www.npmjs.com/package/@hxbl/page`,children:(0,t.jsx)(n.code,{children:`@hxbl/page`})})]}),`
`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsx)(n.code,{children:(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`npm`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` install`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` @hxbl/components`})]})})})})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}export{a as default,n as frontmatter,r as source};