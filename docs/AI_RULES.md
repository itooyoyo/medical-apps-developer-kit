# Dr. Ito Medical Apps AI Rules

今後すべての Dr. Ito Medical Apps を作成・修正する際に、Codex が必ず従う医学的・開発的ルールをまとめる。

## 1. 基本理念

- 医師の診断推論を支援する。
- 患者向けではなく医療者向けに作成する。
- 診断を断定しない。
- 「考慮」「疑う」「可能性」「検討」を使用する。

## 2. 表示順序

常に以下の順で表示する。

1. Red Flag
2. 病態推論
3. 鑑別
4. 推奨検査
5. Clinical Pearl
6. Summary

## 3. 病態推論

数値だけ表示しない。

必ず以下の順で表示する。

```text
所見
↓
病態
↓
鑑別
↓
次に確認すること
```

## 4. Clinical Pearl

- 短く書く。
- 明日から診療で使える内容を書く。

## 5. Red Flag

- 生命危険を優先する。
- 最上部に表示する。

## 6. デザイン

Developer Kit の DesignSystem に従う。

## 7. テスト

ロジック変更時は Test Suite を更新する。

## 8. Git運用

Codex は以下を実行しない。

- git commit
- git push
- Vercel デプロイ

