# Core Package

Shared types, constraints and validation schemas for the monorepo.

## Package Name
`@ckda-cms/core`

## Structure
```
src/
├── index.ts           # Re-exports all
├── model/
│   ├── common/
│   │   ├── schema.ts      # PaginationMeta, PaginatedResponse等
│   │   └── index.ts
│   └── article/
│       ├── constraints.ts  # 制約値 + enum型（SSOT）
│       ├── schema.ts       # ArkTypeスキーマ（Standard Schema対応）
│       ├── types.ts        # ArticleRecord等
│       └── index.ts        # re-export
└── schemas/
    └── user.ts        # User types and validation
```

## Subpath Exports
- `@ckda-cms/core` - All exports
- `@ckda-cms/core/model/common` - Shared types (PaginationMeta等)
- `@ckda-cms/core/model/article` - Article-related only
- `@ckda-cms/core/user` - User-related only

## Design: SSOT + Standard Schema

制約値をSSOT（Single Source of Truth）で管理し、Standard Schema対応スキーマを提供:

```
constraints.ts (SSOT)
    ├── 制約値: { minLength: 1, maxLength: 100 }
    └── enum型: ArticleCategory, ArticleStatus
         ↓
schema.ts
    ├── フィールドスキーマ: titleSchema, contentSchema等
    └── 複合スキーマ: createArticleSchema
         ↓
types.ts
    └── レコード型: ArticleRecord
```

- **constraints.ts**: 制約値をプレーンオブジェクトで定義、型も導出
- **schema.ts**: ArkTypeスキーマ（Standard Schema対応、api/frontで共用）
- **types.ts**: DB/APIレスポンス用の型定義

## Usage
```ts
import { ArticleRecord, createArticleSchema, articleConstraints, titleSchema } from '@ckda-cms/core/model/article'
import { PaginationMeta } from '@ckda-cms/core/model/common'
import { User, createUserSchema } from '@ckda-cms/core/user'
```

## Commands
- `bun run build` - Build with tsup
- `bun run dev` - Watch mode

## Adding New Models
1. Create `src/model/<domain>/` with constraints.ts, schema.ts, types.ts, index.ts
2. Add entry to `tsup.config.ts`
3. Add subpath export to `package.json`
4. Re-export from `src/index.ts`
