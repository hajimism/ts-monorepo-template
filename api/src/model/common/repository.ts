type BaseRecord = {
  id: string
  createdAt: string
  updatedAt: string
}

type CreateInput<T extends BaseRecord> = Omit<
  T,
  'id' | 'createdAt' | 'updatedAt'
>
type UpdateInput<T extends BaseRecord> = Partial<CreateInput<T>>

type Repository<T extends BaseRecord> = {
  findMany: () => T[]
  findUnique: (id: string) => T | null
  create: (data: CreateInput<T>) => T
  update: (id: string, data: UpdateInput<T>) => T | null
  delete: (id: string) => boolean
}

type CreateRepositoryOptions<T extends BaseRecord> = {
  initialData?: Map<string, T>
  nextId?: number
}

export const createRepository = <T extends BaseRecord>(
  options: CreateRepositoryOptions<T> = {},
): Repository<T> => {
  const store = options.initialData ?? new Map<string, T>()
  let nextId = options.nextId ?? 1

  return {
    findMany: () => Array.from(store.values()),

    findUnique: (id) => store.get(id) ?? null,

    create: (data) => {
      const now = new Date().toISOString()
      const record = {
        ...data,
        id: String(nextId++),
        createdAt: now,
        updatedAt: now,
      } as T
      store.set(record.id, record)
      return record
    },

    update: (id, data) => {
      const record = store.get(id)
      if (!record) return null
      const updated = {
        ...record,
        ...data,
        updatedAt: new Date().toISOString(),
      }
      store.set(id, updated)
      return updated
    },

    delete: (id) => store.delete(id),
  }
}
