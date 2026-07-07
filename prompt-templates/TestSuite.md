【重要】
現在開いているリポジトリのみ変更してください。
他リポジトリは変更しないでください。
git commit / git push / Vercelデプロイは行わないでください。

# Test Suite Prompt

医療アプリの test-cases と test scripts を作成・更新してください。

## 目的

- Clinical Logic の正常系、異常系、境界値を検証する
- UI 変更や不具合修正で既存ロジックが壊れていないことを確認する
- `npm run test:xxx` で用途別に実行できるテストを整備する

## 作成するもの

- `test-cases/`: 医学的入力例、期待される判定、期待される表示文言を整理する
- `scripts/`: test-cases を読み込み、実装結果を検証するスクリプトを置く
- `package.json`: 必要に応じて `npm run test:xxx` を追加する

## 推奨する test-cases 形式

```text
入力値
期待される病態
期待される鑑別
次に確認すること
Red Flag の有無
期待される表示
```

## npm scripts の追加例

```json
{
  "scripts": {
    "test:clinical": "node scripts/test-clinical.js",
    "test:ui": "node scripts/test-ui.js"
  }
}
```

## 作業手順

1. 既存の Clinical Logic と出力仕様を確認する
2. `test-cases/` に代表例、境界値、Red Flag 例を追加する
3. `scripts/` に検証スクリプトを追加する
4. `package.json` に `npm run test:xxx` を追加する
5. 追加したテストを実行する
6. npm run build を実行する
7. npm run lint が存在する場合は実行する

## 注意事項

- テストのために本体ロジックを不自然に変更しない
- 医学的期待値は test-cases 側に明示する
- UI テストと Clinical Logic テストを混同しない
- 既存の npm scripts を壊さない

## 報告内容

- 変更したファイル名
- 追加した test-cases / scripts / npm scripts
- ビルド結果

