# Example Map Requirements Proposal / Example Map 追加要求仕様案

## User Requirement / ユーザー要件

Review the story's behavior by checking rules against examples and by inferring candidate rules from examples.

ストーリーの振る舞いについて、ルールを実例で確認し、実例の共通点や違いからルールを推定する。

## System Requirements / システム要件

| Function / 機能 |
|---|
| Display the story, individual rules, and their examples / ストーリー、個々のルール、対応する実例を表示する |
| Show relevant factors, levels, and expected outcomes per rule / ルールごとに関係する因子と水準、期待結果を示す |
| Let the reader inspect examples before revealing the rule / 実例を先に読み、対応するルールを後から確認できるようにする |

Place the yellow story card above the blue rule cards. Place green example cards with the rule they illustrate. Reuse the current model and its generated test conditions.

黄色のストーリーカードを上段に置き、青色のルールカードと、そのルールを説明する緑色の実例カードを並べる。現在のモデルと、そこから生成されたテスト条件を使う。

## Rule Scenarios / ルールシナリオ

| Context / 前提 | Action / 操作 | Outcome / 結果 |
|---|---|---|
| Shipping and points are governed by separate rules. / 送料とポイントには別々のルールがある。 | Read the shipping examples. / 送料の実例を読む。 | Show the purchase amount and shipping outcome. / 購入金額の水準と送料の期待結果を示す。 |
| A shipping rule depends on membership and purchase amount. / 送料の一つのルールに会員区分と購入金額が関係する。 | Read the examples for that rule. / そのルールの実例を読む。 | Show both factor levels together with the expected shipping outcome. / 両方の水準を送料の期待結果とともに示す。 |
| Examples contain both charged and free shipping. / 送料あり・送料無料の実例がある。 | Read examples first, infer a rule, then reveal it. / 実例からルールを推定して、対応するルールを開く。 | The reader can compare the inferred rule with the model rule. / 推定した内容をモデルのルールと照合できる。 |

## Prototype Scope / 試作範囲

Use the layout controls to compare the map in the graph area or in the decision-table panel. Open the app with `?sample=admission` to load the existing admission-fee model. The prototype uses one card per effect with a definition, and finds relevant input factors by following the definition through intermediate nodes. It projects the existing non-excluded test conditions onto those factors and the effect, and collapses identical projections. It shows examples with a determinate outcome. Story text is held in the page until reload.

表示切り替えで、グラフの位置にマップを出す案と、下段に出す案を比較する。アプリを `?sample=admission` 付きで開くと、既存の入場料モデルを読み込む。試作では定義を持つ結果ノードにつき青カードを1枚置き、その定義を中間ノードまでたどって入力因子を求める。除外されていない既存テスト条件から該当する因子と結果を取り出し、同じ表示になる実例は1枚にまとめる。期待結果が確定した実例を対象とする。ストーリーの入力はページの再読み込みまで保持する。

For the production design, determine how to represent multiple business rules for one effect, how to present cases whose outcomes are indeterminate, and how to persist the story with the model.

本実装では、一つの結果を定める業務ルールが複数ある場合の表現、期待結果が不定のケースの表現、モデルと一緒にストーリーを保存する方法を決める。
