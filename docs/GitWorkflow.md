# Git Workflow

Shared Git workflow guidance for Dr. Ito medical app repositories.

## Codex修正後の確認

Codex が修正した後は、可能な範囲で以下を確認する。

1. lint
2. build
3. test
4. git status

## 基本フロー

問題がなければ、通常は以下の順で反映する。

```bash
git status
git add .
git commit
git push
```

## Vercel

- Vercel は GitHub 連携で自動デプロイする。
- 原則として Codex が直接 Vercel デプロイを実行しない。
- デプロイ結果は GitHub / Vercel 側で確認する。

## 注意事項

- ユーザーから明示された場合を除き、Codex は git commit / git push を実行しない。
- 医学ロジック変更時は、commit 前に test-cases と quality check を確認する。

