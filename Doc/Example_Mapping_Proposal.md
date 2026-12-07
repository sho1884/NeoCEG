# Example Map Requirements Proposal / Example Map 追加要求仕様案

## User Requirement / ユーザー要件

Review the story's behavior by checking rules against examples and by inferring candidate rules from examples.

ストーリーの振る舞いについて、ルールを実例で確認し、実例の共通点や違いからルールを推定する。

## System Requirements / システム要件

| Function / 機能 |
|---|
| Display the story, individual rules, and their examples / ストーリー、個々のルール、対応する実例を表示する |
| Show relevant factors, levels, and expected outcomes per rule / ルールごとに関係する因子と水準、期待結果を示す |
| Show one rule for each intermediate and effect node / 中間ノードと結果ノードごとにルールを1件表示する |

Place the yellow story card above the blue rule cards. Place green example cards beneath their corresponding blue card. Reuse the current model and its generated test conditions.

黄色のストーリーカードを上段に置き、青色のルールカードをその下に並べ、各青カードの下に対応する緑色の実例カードを置く。現在のモデルと、そこから生成されたテスト条件を使う。

## Rule Scenarios / ルールシナリオ

| Context / 前提 | Action / 操作 | Outcome / 結果 |
|---|---|---|
| Shipping and points are governed by separate rules. / 送料とポイントには別々のルールがある。 | Read the shipping examples. / 送料の実例を読む。 | Show the purchase amount and shipping outcome. / 購入金額の水準と送料の期待結果を示す。 |
| A shipping rule depends on membership and purchase amount. / 送料の一つのルールに会員区分と購入金額が関係する。 | Read the examples for that rule. / そのルールの実例を読む。 | Show both factor levels together with the expected shipping outcome. / 両方の水準を送料の期待結果とともに示す。 |
| Examples contain both charged and free shipping. / 送料あり・送料無料の実例がある。 | Compare the examples under the same blue card. / 同じ青カードの下にある実例を見比べる。 | The reader can compare the inferred rule with the model rule. / 推定した内容をモデルのルールと照合できる。 |

## Prototype Scope / 試作範囲

Use the layout controls to compare the map in the graph area or in the decision-table panel. Open the app with `?sample=admission` to load the existing admission-fee model. The map is a viewer. Each intermediate or effect node with a definition has one blue card. Green cards show the levels of the factors referenced directly in that definition, together with the node's outcome. The viewer uses existing non-excluded test conditions with determinate outcomes and collapses identical projections. Display an example when an existing example differs in exactly one definite factor and has the opposite outcome.

表示切り替えで、グラフの位置にマップを出す案と、下段に出す案を比較する。アプリを `?sample=admission` 付きで開くと、既存の入場料モデルを読み込む。マップは閲覧用とする。青カードは定義を持つ中間ノード・結果ノードごとに1枚とし、緑カードにはその定義が直接参照する因子の水準と、対象ノードの結果を示す。除外されていない既存テスト条件のうち、結果が確定しているものを使い、同じ表示になる実例は1枚にまとめる。確定した水準が一つだけ異なり、結果が逆になる既存の実例と対にできるものを表示する。
