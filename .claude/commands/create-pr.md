---
description: 現在のブランチの変更内容を確認してPull Requestを作成します
allowed-tools: Bash(git:*), Bash(gh:*)
---

## Pull Requestの作成

以下の手順でPRを作成してください：

### 1. 現在の状態を確認

並列で以下を実行:
- `git status` で未追跡・変更ファイルを確認
- `git diff` でステージされていない変更を確認
- `git log main..HEAD --oneline` または `git log origin/main..HEAD --oneline` でmainブランチからのコミット履歴を確認
- `git diff main...HEAD` でmainブランチからの全変更を確認

### 2. 変更内容を分析

すべてのコミットと変更内容を分析して:
- 変更の目的・概要を理解
- 主要な変更点を特定
- テスト対象を把握

### 3. 必要に応じてプッシュ

リモートブランチが最新でない場合は `git push -u origin HEAD` でプッシュ

### 4. PRを作成

`gh pr create` コマンドを使用:

```bash
gh pr create --title "PRタイトル" --body "$(cat <<'EOF'
## 概要
<変更の要約を1-3つの箇条書きで>

## 変更内容
<主な変更内容を箇条書きで>

## テスト計画
- [ ] テスト項目1
- [ ] テスト項目2

---
Generated with [Claude Code](https://claude.com/claude-code)
EOF
)"
```

### 注意事項

- PRタイトルは日本語で簡潔に記述
- 概要・変更内容・テスト計画はすべて日本語で記述
- 全てのコミットの内容を反映させる（最新コミットだけでなく、ブランチ内の全変更を含める）
- 完了後、PRのURLを表示
