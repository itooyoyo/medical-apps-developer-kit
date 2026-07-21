# Design System

Common UI and visual design rules for Dr. Ito medical applications.

## Shared Implementation

The reusable implementation lives in `src/medical-ui/`.

- `tokens.js`: shared design tokens.
- `styles.css`: shared CSS variables and component styles.
- `components.js`: reusable React components.
- `index.js`: public exports.

See [Medical UI Component Guide](ComponentGuide.md) for usage examples and component rules.

## Premium Medical Dashboard

Dr. Ito Medical Apps は、医療者が短時間で重症度・病態・次の行動を把握できる Premium Medical Dashboard として設計する。

## Visual Style

- ダークネイビー基調を基本とする。
- 重要情報が沈まないよう、白・淡いグレー・アクセントカラーでコントラストを確保する。
- Glassmorphismカードを使用し、情報ブロックを軽く分離する。
- 装飾よりも視認性、階層、スキャンしやすさを優先する。

## Color & Contrast

- Dark Background では White Text を使用する。
- Light Background では Dark Navy Text `#0F172A` を使用する。
- 白文字は濃紺、黒、濃い青、濃い緑の背景に限定する。
- 白、薄いグレー、水色、黄色、ピンク、淡い緑の背景では白文字を使用しない。
- 視認性を装飾より優先し、WCAG AA以上を目標とする。

## Core Cards

### Red Flagカード

- 生命危険や緊急対応が必要な情報を最上部に表示する。
- 背景色、枠線、アイコンなどで通常カードと明確に区別する。
- 条件と推奨アクションを短く表示する。

### Clinical Pearlカード

- 実臨床で見逃しやすいポイントを短く表示する。
- 1カード1メッセージを原則とする。
- 長い教科書的説明ではなく、診療で使える実用的な内容にする。

## Navigation

- Stepナビゲーションを使用し、入力、評価、診断候補、サマリーへ段階的に進める。
- 現在のStep、完了済みStep、次に進むStepが分かるようにする。
- 戻る操作で入力内容が失われないようにする。

## Mobile First

- スマホファーストで設計する。
- 片手操作でも主要入力と確認ができるようにする。
- 横幅が狭い画面では、カードを縦に積み、重要情報を上に置く。

## Input Design

- 1画面の入力数を減らす。
- 入力項目は診療思考の順番に並べる。
- 任意入力と必須入力を明確に分ける。
- 数値入力だけでなく、症候、Red Flag、臨床背景を入力しやすくする。
