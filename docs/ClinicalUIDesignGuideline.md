# Clinical UI Design Guideline

Version 5.0

Dr. Ito Medical Apps 全シリーズで共通して使用する Clinical UI Design Guideline です。

## 1. Brand Identity

Dr. Ito Medical Apps は「診断を支援するAI」ではなく、「診療を一緒に考える相棒」をコンセプトとする。

すべてのアプリは以下を採用する。

- 同じGuide Character
- 同じHero
- 同じStep Design
- 同じCard Design
- 同じTypography
- 同じColor Rule
- 同じExplainability

利用者がどのアプリを開いても、同じGuide Character、同じHero、同じStep Design、同じ配色、同じRed Flag、同じClinical Pearlを体験できるようにする。

Guide Character は Dr. Ito Medical Apps のブランドロゴに近い役割として扱う。

利用者がキャラクターを見るだけで Dr. Ito Medical Apps と認識できることを目標とする。

## 2. Guide Character as Brand Asset

Guide Character は Dr. Ito Medical Apps シリーズ共通のブランドアセットである。

新しいキャラクターは作成しない。

既存キャラクターを改変しない。

アプリごとに以下を変更しない。

- 表情
- 服装
- 色
- 装備
- シルエット

## 3. Standard Character

Guide Character は `fever-diagnostic-assistant` で採用したキャラクターを Dr. Ito Medical Apps の標準キャラクターとする。

以後、以下を含むすべてのアプリで同一キャラクター、同一デザインを使用する。

- 甲状腺クリーゼ
- 酸塩基異常
- 電解質異常
- 頻脈
- 神経診察
- その他すべてのアプリ

## 4. Implementation Rule

各アプリで新しいキャラクターを作成しない。

以下は禁止する。

- CSSやSVGで別キャラクターを生成する。
- 抽象的なアイコンへ置き換える。
- 既存キャラクターを再描画する。

可能であれば、`fever-diagnostic-assistant` の `GuideCharacter` コンポーネント、共通SVG、共通PNGをそのまま利用する。

## 5. Guide Character Implementation Rule

Guide Character は Dr. Ito Medical Apps 共通ブランドアセットである。

ただし、各アプリは独立したリポジトリで管理されているため、単に「共通キャラクターを使用する」と指示しても、対象リポジトリ内にコンポーネントや画像アセットが存在しない場合は表示されない。

そのため、新しいアプリや既存アプリへ適用する際は、発熱支援ツール `fever-diagnostic-assistant` で採用している GuideCharacter 関連実装を参照し、対象アプリ側へコピーして使用する。

### Copy Rule

- 他リポジトリは変更しない。
- ただし、`fever-diagnostic-assistant` の GuideCharacter 関連実装は参照・コピーしてよい。
- コピー先として変更してよいのは、現在開いている対象リポジトリのみ。
- 元リポジトリである `fever-diagnostic-assistant` は変更しない。

### Required Files / Elements

各アプリへGuide Characterを導入する際は、以下を確認する。

- GuideCharacter React Component
- 関連する SVG / PNG / WebP などの画像アセット
- 関連CSS
- import path
- assets 配置
- Hero内での表示
- 吹き出しとの位置関係
- iPhone Safariでの表示

### Prohibited

以下は禁止する。

- 新しいキャラクターを作成する。
- 抽象的なアイコンへ置き換える。
- 別デザインにする。
- キャラクターの色や装備を変える。
- 元リポジトリ `fever-diagnostic-assistant` を変更する。
- `medical-apps-developer-kit` を対象アプリ修正時に同時変更する。

### Allowed Customization

変更してよいのは以下のみ。

- 表示サイズ
- 配置位置
- 吹き出し文言
- 吹き出しの表示タイミング
- 軽微なアニメーション

キャラクター本体のデザインは変更しない。

### Standard Prompt Wording

今後、Codexへ各アプリにGuide Characterを適用する場合は、以下のように指示する。

```text
fever-diagnostic-assistant で使用している GuideCharacter 関連実装を参照し、
現在開いている対象リポジトリへコピーして使用してください。
fever-diagnostic-assistant は変更しないでください。
新しいキャラクターは作成しないでください。
```

### Future Direction

将来的には、GuideCharacter、Hero、StepHeader、RedFlagCard、ClinicalPearlCard などを共通Design Systemリポジトリまたはnpm packageとして管理することを検討する。

現時点では、`fever-diagnostic-assistant` を標準実装元として扱い、各アプリへ必要ファイルをコピーして使用する。

## 6. Character Design

キャラクターは以下の印象を持つ標準デザインを維持する。

- SF医療ガイド風
- 知的
- 安心感
- 親しみやすい
- 医療AIナビゲーター

キャラクターは主役ではない。診療の案内役である。

背景ルール:

- 完全透過
- 白背景禁止
- 白枠禁止
- 市松模様禁止
- 背景透過でない画像は禁止

Heroを圧迫しない。

サイズは80〜100px程度を目安とする。

## 7. Allowed Character Adjustments

変更してよいのは以下のみとする。

- 表示サイズ
- 配置位置
- 吹き出しの文言
- 吹き出しの表示タイミング
- 軽微なアニメーション

キャラクター本体は変更しない。

## 8. Prohibited Character Changes

以下は禁止する。

- アプリごとに別キャラクターを作る。
- キャラクターの色を変える。
- 服装や装備を変える。
- 抽象的な記号やアイコンへ置き換える。
- 白背景や白枠を付ける。
- 市松模様の背景を表示する。
- 背景透過でない画像を使用する。

## 9. Character Personality

キャラクターは診断を断定しない。

役割:

- 入力を案内する。
- Red Flagへ誘導する。
- 次に見るべき項目を教える。
- 安心感を与える。
- 診断思考を整理する。

## 10. Character Dialogue

キャラクターの発言内容のみ、アプリの内容に応じて変更してよい。

ただし、以下を守る。

- 診断を断定しない。
- 長文にしない。
- 1〜2文で短く案内する。

例:

- 発熱アプリ: 「まずRed Flagを確認しましょう。」
- 酸塩基アプリ: 「pHだけでなく、HCO3、PaCO2、AGも確認しましょう。」
- 甲状腺クリーゼアプリ: 「スコアとRed Flagを順番に確認しましょう。」

標準Step発話:

- Step0: 「まずRed Flagを確認しましょう。」
- Step1: 「症状と背景を整理しましょう。」
- Step2: 「当てはまる所見を選択してください。」
- Step3: 「必要な検査を整理します。」
- Step4: 「見逃しやすい疾患も確認しましょう。」
- Step5: 「診断は参考情報です。臨床所見と合わせて判断してください。」

## 11. Developer Guidance

今後Codexへ指示する場合は、「Guide Characterを作成してください」ではなく、「`fever-diagnostic-assistant` で採用しているGuide Characterをそのまま再利用してください」と指示する。

## 12. Explainability

病名だけ表示しない。

必ず以下を表示する。

- なぜ考えるか
- 次に確認すること
- 見逃しポイント

キャラクターも診断ではなく、次に考えることを案内する。

## 13. Micro Interaction

許可するもの:

- フェードイン
- フェードアウト
- 吹き出し表示
- 軽い上下移動
- ボタンホバー
- 小さなチェックアニメーション

禁止するもの:

- 歩く
- ジャンプ
- 常時揺れる
- 音
- 派手なエフェクト

アニメーションは200〜300ms程度とする。

## 14. Hero

Heroには以下のみ配置する。

- タイトル
- Guide Character
- 短い説明
- 開始ボタン

Heroは画面を圧迫しない。

## 15. Step Design

Stepはカード化しない。

表示は以下のみとする。

- Stepバッジ
- タイトル
- 説明

余白で区切る。

## 16. Card Rule

白カードは以下のみに使用する。

- 入力
- 診断結果
- Red Flag

説明カードは極力作らない。

説明は背景へ直接配置する。

## 17. Visual Hierarchy

情報整理は以下の順で行う。

1. 余白
2. 見出し
3. 文字サイズ
4. 色
5. 区切り線
6. カード

カードを増やして整理しない。余白で整理する。

## 18. Border Rule

不要な枠線は禁止。

Borderを使うのは以下程度に限る。

- 入力欄
- 診断結果
- Red Flag

Guide、Step、説明は背景と余白のみで構成する。

## 19. Typography

- Dark Background → White Text
- White Card → Dark Navy Text `#0F172A`

黒文字は禁止。

## 20. Color Rule

背景色に応じて文字色を変更する。

- Dark → White
- White → Navy
- Yellow → Navy
- Blue → Navy
- Pink → Navy
- Green → Navy

禁止:

- 白背景＋白文字
- 水色＋白文字
- 黄色＋白文字
- ピンク＋白文字
- 淡い緑＋白文字
- ダーク背景＋黒文字

## 21. Design Token

| Token | Value |
| --- | --- |
| Primary | `#2563EB` |
| Danger | `#DC2626` |
| Success | `#16A34A` |
| Warning | `#D97706` |
| Background | `#0F172A` |
| White Card | `#FFFFFF` |
| Primary Text | `#0F172A` |
| Secondary Text | `#475569` |
| Light Text | `#CBD5E1` |
| Radius | `16px` |
| Spacing | `8px Grid` |
| Shadow | 最小限 |

## 22. Mobile First

PCではなく、iPhone Safariを最優先する。

確認項目:

- 文字切れ
- 横スクロール禁止
- safe-area対応
- 固定ボタンが本文を隠さない
- 44px以上のタップ領域

## 23. Clinical UX

医療アプリはゲームではない。

装飾より以下を優先する。

- 可読性
- 入力速度
- 判断速度

## 24. Design Philosophy

以下を参考とする。

- Apple Human Interface Guidelines
- Linear
- Notion
- Raycast
- Vercel Dashboard

装飾より、情報整理、余白、可読性を優先する。

## 25. Golden Rule

迷ったら、カードを増やすのではなく、カードを1枚減らす。

迷ったら、キャラクターを目立たせるのではなく、入力欄を目立たせる。

迷ったら、演出を増やすのではなく、可読性を上げる。
