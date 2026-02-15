---
description: git diffを読み取り、日本語でコミットメッセージを作成してコミット
allowed-tools: Bash(git:*)
---

# Git コミット作成

## 現在の状態を確認

以下のコマンドを実行して、変更内容を把握してください：

1. `git status` - 変更されたファイルの一覧
2. `git diff` - ステージされていない変更の詳細
3. `git diff --cached` - ステージされた変更の詳細
4. `git log --oneline -5` - 最近のコミット履歴（スタイル参考用）

## タスク

1. 上記のコマンドを実行して変更内容を確認
2. 変更内容を分析し、適切な日本語のコミットメッセージを作成
3. 未ステージのファイルがあれば `git add` でステージング
4. `git commit` でコミットを作成

## コミットメッセージのルール

- **日本語**で記述
- 1行目: 変更の要約（50文字以内推奨）
- 空行
- 3行目以降: 変更の詳細（必要に応じて）
- 末尾に以下を追加:

```
🤖 Generated with [Claude Code](https://claude.com/claude-code)

Co-Authored-By: Claude Opus 4.5 <noreply@anthropic.com>
```

## コミットメッセージの例

```
機能追加: ユーザー認証機能を実装

- ログイン/ログアウト機能を追加
- セッション管理を実装
- 認証ミドルウェアを追加

🤖 Generated with [Claude Code](https://claude.com/claude-code)

Co-Authored-By: Claude Opus 4.5 <noreply@anthropic.com>
```

## 注意事項

- .env や credentials.json などの機密ファイルはコミットしない
- 変更がない場合はコミットしない
- コミット前に `git status` で最終確認
