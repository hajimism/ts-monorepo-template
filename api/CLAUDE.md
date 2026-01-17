# API Package

Hono + @hono/node-server on port 3001.

## Patterns
- Chain routes for RPC type inference: `new Hono().get(...).post(...)`
- Export `AppType` for front/
- Use `@hono/standard-validator` (sValidator) with @ckda-cms/core ArkType schemas
- Use `cors()` middleware for cross-origin

## Structure
```
src/
├── index.ts          # Entry point, server startup
├── app.ts            # Hono app definition (for hono request)
├── logger.ts         # LogTape configuration
├── common/           # Shared utilities
└── model/            # Domain layer
    ├── common/       # Shared across domains (pagination, etc.)
    └── article/      # Domain module (model-based cohesion)
        ├── index.ts      # Route definitions (articleApi)
        ├── repository.ts # Data layer (in-memory store)
        ├── create.ts
        ├── get.ts
        ├── list.ts
        ├── update.ts
        └── remove.ts
```

## Adding New Domains
1. Create `src/model/<domain>/` folder
2. Add `repository.ts` for data layer
3. Add CRUD operations as separate files
4. Export `<domain>Api` from `index.ts`
5. Mount in `src/index.ts`: `.route('/<domain>s', <domain>Api)`

## Testing
- bun test (no additional test libs)
- Extract testable logic to `common/` or `model/common/`
- Colocate tests: `foo.ts` → `foo.test.ts`
- Use `describe.concurrent` for pure function tests (no shared state/mocks)
- NO E2E, use `hono:request` for endpoint testing

## Error Handling

Global handler in `src/common/error.ts`:
- `.onError()` converts errors to `ApiError` format
- Use `notFoundError()`, `validationError()` helpers

## Logging
- Use LogTape (`@logtape/logtape`)
- `logger.info\`message\`` for structured logs (template literal syntax)
- `getModuleLogger('module')` for module-specific loggers
- Level: debug in dev, info in production

## Hono CLI

Use `hono` CLI for efficient development and testing. All commands run from api/ directory.

### Commands
- `bun run hono:request -- -P /path` - Test without starting server
- `bun run hono:docs -- /docs/api/context` - Read Hono docs
- `bun run hono:search -- <query>` - Search Hono docs

### Workflow
1. Search docs: `bun run hono:search -- middleware`
2. Read docs: `bun run hono:docs -- /docs/guides/middleware`
3. Test endpoint: `bun run hono:request -- -P /articles`

### Examples
```bash
# GET request
bun run hono:request -- -P /health

# POST with body (Content-Type header required)
bun run hono:request -- -P /users -X POST -H 'Content-Type: application/json' -d '{"name":"Alice","email":"alice@example.com"}'

# List articles
bun run hono:request -- -P /articles
```

