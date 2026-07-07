# Test Suite Guide

Shared rules for planning and running tests in medical applications.

## Test Structure

- `test-cases/` で代表症例を管理する。
- `scripts/` に quality check を置く。
- Clinical Logic、UI、表示文言のテストを分けて管理する。
- ロジック変更時は代表症例、境界値、Red Flag症例を追加する。

## Quality Check Scripts

`scripts/` には、アプリごとのロジック品質確認スクリプトを置く。

例：

```bash
node scripts/fever-logic-quality-check.mjs
```

## UI修正時の確認

- UI修正後もロジックテストを実行する。
- デザイン変更で診断ロジック、計算式、医学的文言が変わっていないことを確認する。
- Red Flag、Clinical Pearl、Summary の表示順が維持されていることを確認する。

## npm scripts

必要に応じて `package.json` に用途別の test script を追加する。

```json
{
  "scripts": {
    "test:fever": "node scripts/fever-logic-quality-check.mjs"
  }
}
```

