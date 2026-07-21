# Clinical UI Philosophy

医療アプリは「情報量」より「視認性」を優先する。

## Card Design

白カードを乱用しない。

白カードは以下のような最重要情報のみに使う。

- 入力
- 診断結果
- Red Flag

説明文は背景へ直接配置する。

不要なカードは作らない。

## Typography

ダークテーマでは以下を基本とする。

- タイトル: White
- 本文: Slate200〜300
- 補足: Slate400

黒文字は使用しない。

## Layout

1画面内で以下が見えるようにする。

```text
Hero
↓
入力開始
↓
Step
```

Heroは縦方向を圧迫しない。

## Step

Step説明はカード化しない。

Stepバッジ、タイトル、説明だけで構成する。

余白で区切る。

## Character

キャラクターは案内役であり、主役ではない。

- 画面を占有しない。
- 背景透過にする。
- 世界観を補強する役割に留める。

## Design Principle

以下のような思想を参考にする。

- Apple HIG
- Linear
- Raycast
- Vercel Dashboard

優先する価値は以下とする。

- Minimal
- Readable
- Professional

装飾より視認性を優先する。

## Explainability

Explainabilityは「病名」ではなく、以下を短く表示する。

- なぜ考えるか
- 次に確認すること
- 見逃しポイント

必要時のみ展開する。

## Color & Contrast

背景色と文字色は必ず十分なコントラストを確保する。

- Dark Background → White Text
- Light Background → Dark Navy Text `#0F172A`

白文字を使用してよい背景は以下に限る。

- 濃紺
- 黒
- 濃い青
- 濃い緑

白文字を使用してはいけない背景は以下とする。

- 白
- 薄いグレー
- 水色
- 黄色
- ピンク
- 淡い緑

視認性を装飾より優先する。

WCAG AA以上を目標とする。

## Mobile First

モバイルファーストで設計する。

PCで美しいUIではなく、iPhone Safariで読みやすいことを優先する。

- 固定高さは避ける。
- 文字切れを許容しない。
- 余白は最小限にする。
- スクロール量を減らす。
