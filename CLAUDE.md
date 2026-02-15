# CLAUDE.md

## プロジェクト概要

Next.js ボイラープレートテンプレート。TypeScript + Tailwind CSS v4 を基盤に、Biome / Stylelint / Markuplint / Vitest による包括的な開発環境を構築済み。

## 技術スタック

- **フレームワーク**: Next.js 16（App Router, Turbopack）
- **言語**: TypeScript
- **スタイリング**: Tailwind CSS v4
- **パッケージマネージャ**: pnpm 10（mise で管理）
- **ランタイム**: Node.js 24（mise で管理）

## コマンド一覧

```bash
pnpm dev            # 開発サーバー起動（Turbopack）
pnpm build          # プロダクションビルド
pnpm start          # プロダクションサーバー起動
pnpm test           # テスト実行（ウォッチモード）
pnpm test:ci        # テスト実行（CI 用、単発実行）
pnpm lint           # Biome による lint チェック
pnpm lint:fix       # Biome による lint 自動修正
pnpm format         # Biome によるフォーマット
pnpm format:check   # Biome によるフォーマットチェック
pnpm stylelint      # CSS lint チェック
pnpm stylelint:fix  # CSS lint 自動修正
pnpm markuplint     # TSX マークアップ lint
```

## ディレクトリ構成

```
src/
├── app/           # Next.js App Router のページとレイアウト
├── test/          # テストセットアップファイル
└── __tests__/     # テストファイル
```

## ツール構成

| ツール | 対象 | 役割 |
|--------|------|------|
| Biome | JS/TS/JSON/CSS | lint + フォーマット（CSS は formatter のみ） |
| Stylelint | CSS | lint（Tailwind CSS v4 対応） |
| Markuplint | TSX | HTML マークアップの検証 |
| Vitest + Testing Library | テスト | コンポーネント・ユニットテスト |
| Husky + lint-staged | Git | pre-commit フック |

## コーディング規約

- ソースコードは `src/` ディレクトリに配置
- インポートエイリアスは `@/*` → `src/*`
- CSS の lint は Stylelint が担当（Biome の CSS linter は無効）
- CSS のフォーマットは Biome が担当
- pre-commit 時に Biome check / 関連テスト / Stylelint / Markuplint が自動実行
