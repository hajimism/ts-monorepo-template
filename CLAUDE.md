# Monorepo

bun workspace with 3 packages:
- api/: Hono API server (port 3001)
- front/: Next.js 16 App Router (port 3000)
- core/: Shared types & ArkType schemas (@ckda-cms/core)

## Type sharing
- Hono RPC: front imports `AppType` from api
- ArkType schemas: `@ckda-cms/core/model/article`, `@ckda-cms/core/user`

## Commands (Turborepo)
- `bun run dev` - run all (turbo parallel)
- `bun run build` - build all (cached, dependency-order)
- `bun run typecheck` - type check all
- `turbo run dev --filter=<pkg>` - run one package

## Rules
- Functional style, expression-oriented
- Use shared schemas for validation

## Self-improvement
When you discover a useful pattern, fix a recurring issue, or learn something valuable during this session:
1. Consider if it's generic enough to help future sessions
2. If yes, propose adding it to the relevant AGENTS.md (root or package-specific)
3. Keep additions concise and actionable
4. Don't duplicate existing rules
