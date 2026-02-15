# Next.js ボイラープレートテンプレート

Next.js をベースにした開発テンプレート。モダンなツールチェーンを統合し、すぐに開発を始められる環境を提供します。

## 技術スタック

| カテゴリ | 技術 |
|----------|------|
| フレームワーク | Next.js 16（App Router, Turbopack） |
| 言語 | TypeScript |
| スタイリング | Tailwind CSS v4 |
| Linter / Formatter | Biome |
| CSS Linter | Stylelint |
| マークアップ Linter | Markuplint |
| テスト | Vitest + Testing Library |
| Git フック | Husky + lint-staged |
| バージョン管理 | mise（Node.js 24, pnpm 10） |

## セットアップ

### 前提条件

- [mise](https://mise.jdx.dev/) がインストールされていること

### インストール

```bash
# ツールのインストール（Node.js, pnpm）
mise install

# 依存パッケージのインストール
pnpm install
```

### 開発サーバーの起動

```bash
pnpm dev
```

http://localhost:3000 でアプリケーションが起動します。

## コマンド一覧

### 開発

```bash
pnpm dev              # 開発サーバー起動（Turbopack）
pnpm build            # プロダクションビルド
pnpm start            # プロダクションサーバー起動
```

### テスト

```bash
pnpm test             # テスト実行（ウォッチモード）
pnpm test:ci          # テスト実行（CI 用、単発実行）
```

### Lint / フォーマット

```bash
pnpm lint             # Biome による lint チェック（JS/TS/JSON）
pnpm lint:fix         # Biome による lint 自動修正
pnpm format           # Biome によるフォーマット
pnpm format:check     # Biome によるフォーマットチェック
pnpm stylelint        # Stylelint による CSS チェック
pnpm stylelint:fix    # Stylelint による CSS 自動修正
pnpm markuplint       # Markuplint による TSX チェック
```

## ディレクトリ構成

```
.
├── .husky/              # Git フック設定
├── biome.json           # Biome 設定
├── mise.toml            # mise ツールバージョン定義
├── postcss.config.mjs   # PostCSS 設定
├── stylelint.config.mjs # Stylelint 設定
├── vitest.config.ts     # Vitest 設定
├── .markuplintrc.json   # Markuplint 設定
├── .lintstagedrc.mjs    # lint-staged 設定
├── public/              # 静的ファイル
└── src/
    ├── app/             # App Router（ページ・レイアウト）
    ├── test/            # テストセットアップ
    └── __tests__/       # テストファイル
```

## ツール設計方針

### Biome

JS/TS/JSON の lint とフォーマットを担当。CSS はフォーマットのみ Biome で行い、lint は Stylelint に委譲しています。

### Stylelint

CSS の lint を担当。`@dreamsicle.io/stylelint-config-tailwindcss` により Tailwind CSS v4 のディレクティブを正しく認識します。

### Markuplint

TSX ファイルの HTML マークアップを検証。アクセシビリティや仕様準拠のチェックを行います。

### Pre-commit フック

コミット時に lint-staged が以下を自動実行します：

| 対象ファイル | 実行内容 |
|-------------|---------|
| `*.{ts,tsx,js,jsx}` | Biome check + 関連テスト実行 |
| `*.css` | Stylelint 修正 + Biome フォーマット |
| `*.json` | Biome check |
| `*.tsx` | Markuplint |
