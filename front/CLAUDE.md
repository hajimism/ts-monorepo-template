# Front Package

Next.js 16 with App Router.

## Patterns
- Use `hc<AppType>` from hono/client for type-safe API calls
- Server Components by default, add "use client" only when needed
- Import types from @ckda-cms/core, not api (except AppType)

## Structure (app-common-model)

```
src/
├── app/       # Next.js App Router (pages, layouts, routes)
├── common/    # Framework-agnostic utilities (no domain logic)
│   ├── components/  # Reusable UI components (shadcn + custom)
│   ├── hooks/       # Reusable hooks
│   └── lib/         # result, pattern, cn, etc.
└── model/     # Domain layer (ooui object based)
    └── common/  # Shared across domains (validation, pagination, etc.)
```

- **app/**: Presentation layer. Route handlers, pages, layouts. Thin as possible.
- **common/**: Pure utilities independent of domain. Can be extracted to a package.
- **model/**: Domain models, API clients, business logic. Grouped by feature when needed.

## Coding Style
- File names: kebab-case (e.g. `a-component.tsx`, `rpc-client.ts`)
- Prefer functional programming style with expression-oriented code
- Use `Result` from `@/common/lib/result` for error handling (no throw)
- Use `match` from `@/common/lib/pattern` for pattern matching
- Use remeda via semantic re-exports: `@/common/lib/pipe`, `@/common/lib/array`, etc.
- Keep it simple: avoid over-abstraction and deep pipe chains

## UI Components
- `common/components/`: Reusable UI components (shadcn + custom)
- Use `cn()` from `@/common/lib/cn` for class merging

## Testing
- bun test + falso (mock data)
- Extract testable logic to `common/lib/` or `model/common/`
- Colocate tests: `foo.ts` → `foo.test.ts`
- Use `describe.concurrent` for pure function tests (no shared state/mocks)
- NO component/hook tests, NO E2E

## Browser Testing with agent-browser

Use agent-browser for browser verification. Run from front directory.

```bash
# Start dev server (in separate terminal)
bun run dev

# Browser commands (run from front/)
bun run browser:open http://localhost:3000  # Open page
bun run browser:snapshot                     # Get elements with refs
bun run browser:click @e1                    # Click element
bun run browser:close                        # Close browser

# Additional commands
bun run browser fill @e2 "text"              # Fill form input
bun run browser screenshot path.png          # Take screenshot
bun run browser wait --load networkidle      # Wait for page load
```

Workflow:
1. `browser:open` to navigate
2. `browser:snapshot` to get element refs
3. Interact using refs (click, fill, etc.)
4. Re-snapshot after actions to verify state
