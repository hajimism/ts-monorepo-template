# Monorepo Sample

bun workspaceを使用したフルスタックTypeScriptモノレポ。

## 構成

| パッケージ | 説明 | ポート |
|-----------|------|--------|
| `api/` | Hono APIサーバー | 3001 |
| `front/` | Next.js (App Router) | 3000 |
| `core/` | Valibotスキーマ・バリデーション | - |

## 必要環境

- Node.js 24+
- Bun

## セットアップ

```bash
# 依存関係インストール
bun install

# 全パッケージビルド（初回のみ）
bun run build
```

## 開発

```bash
# 全パッケージ同時起動
bun run dev
```

- API: http://localhost:3001
- Front: http://localhost:3000

## 個別起動

```bash
# APIのみ
turbo run dev --filter=api

# Frontのみ
turbo run dev --filter=front

# coreをwatch
turbo run dev --filter=@ckda-cms/core
```

## ビルド（Turborepo）

```bash
# 全パッケージビルド（キャッシュ有効）
bun run build

# 型チェック（インクリメンタル）
bun run typecheck

# lint
bun run lint

# テスト
bun test
```

## 技術スタック

- **API**: [Hono](https://hono.dev/) + @hono/node-server
- **Front**: [Next.js](https://nextjs.org/) 16 (App Router)
- **スキーマ**: [Valibot](https://valibot.dev/)
- **型共有**: Hono RPC (`hc` client)
- **ビルド**: tsup (core), Turborepo (task runner)

## API-Front間の型共有

```typescript
// api/src/index.ts
const app = new Hono()
  .get('/users', (c) => c.json([...]))

export type AppType = typeof app

// front/src/app/api/client.ts
import type { AppType } from 'api'
import { hc } from 'hono/client'

export const apiClient = hc<AppType>(
  process.env.API_URL ?? 'http://localhost:3001',
)

// 使用例（型安全）
const res = await apiClient.users.$get()
const users = await res.json() // User[] として推論
```

## ディレクトリ構成

```
.
├── api/
│   ├── src/
│   │   └── index.ts      # APIエントリーポイント
│   ├── package.json
│   └── tsconfig.json
├── front/
│   ├── src/
│   │   ├── app/          # App Router (api/client.ts = Hono RPC client)
│   │   └── model/        # Domain layer
│   ├── package.json
│   └── tsconfig.json
├── core/
│   ├── src/
│   │   ├── index.ts
│   │   └── schemas/      # Valibotスキーマ
│   ├── package.json
│   └── tsup.config.ts
├── package.json          # workspaces定義
├── tsconfig.json         # ベース設定 (Project References)
└── turbo.json            # Turborepo設定
```

## Claude Code ワークフロー

Claude Codeによるガイド付き開発フロー。

### 基本の流れ

```bash
# 1. 迷ったらガイドに聞く
claude --agent guide

# 2. 作業開始（自然言語でOK）
/branch ユーザープロフィール機能を追加したい

# 3. 複雑なタスクは計画から（Shift+Tab×2でPlan Mode）
> どう実装する？  # Plan Modeで計画 → そのまま実装へ

# 4. コーディング...（自動フォーマット付き）

# 5. コードレビュー（こまめに）
/code-review:code-review

# 6. 出荷（lint → test → commit → push → PR）
claude --agent ship

# 7. マージ前の最終レビュー（PR作成後）
/pr-review-toolkit:review-pr
```

### 利用可能なagent

| Agent | 用途 |
|-------|------|
| `guide` | 現在の状態を見て次のアクションを提案 |
| `ship` | lint/test → コミット → push → PR作成 |

### 公式レビュープラグイン

| Command | 用途 |
|---------|------|
| `/code-review:code-review` | CLAUDE.md準拠、git履歴を踏まえたバグ検出 |
| `/pr-review-toolkit:review` | テストカバレッジ、型設計、エラーハンドリング等の多角的チェック |

### 利用可能なcommand

| Command | 用途 |
|---------|------|
| `/branch <やりたいこと>` | 自然言語からブランチ作成 |
| `/commit` | Conventional Commitsでコミット |
| `/pr [base]` | PR作成 |
