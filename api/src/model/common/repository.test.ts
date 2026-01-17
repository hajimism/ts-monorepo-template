import { createRepository } from './repository'
import { describe, expect, it } from 'bun:test'

type TestRecord = {
  id: string
  name: string
  value: number
  createdAt: string
  updatedAt: string
}

describe.concurrent('createRepository', () => {
  describe.concurrent('with empty initial state', () => {
    const createTestRepo = () => createRepository<TestRecord>()

    it('findMany returns empty array', () => {
      const repo = createTestRepo()
      expect(repo.findMany()).toEqual([])
    })

    it('findUnique returns null for non-existent id', () => {
      const repo = createTestRepo()
      expect(repo.findUnique('999')).toBeNull()
    })

    it('create adds record with auto-generated id and timestamps', () => {
      const repo = createTestRepo()
      const result = repo.create({ name: 'test', value: 42 })

      expect(result.id).toBe('1')
      expect(result.name).toBe('test')
      expect(result.value).toBe(42)
      expect(result.createdAt).toBeDefined()
      expect(result.updatedAt).toBeDefined()
      expect(result.createdAt).toBe(result.updatedAt)
    })

    it('create increments id for each record', () => {
      const repo = createTestRepo()
      const first = repo.create({ name: 'first', value: 1 })
      const second = repo.create({ name: 'second', value: 2 })

      expect(first.id).toBe('1')
      expect(second.id).toBe('2')
    })

    it('findUnique returns created record', () => {
      const repo = createTestRepo()
      const created = repo.create({ name: 'test', value: 42 })
      const found = repo.findUnique(created.id)

      expect(found).toEqual(created)
    })

    it('findMany returns all created records', () => {
      const repo = createTestRepo()
      repo.create({ name: 'first', value: 1 })
      repo.create({ name: 'second', value: 2 })

      const all = repo.findMany()
      expect(all).toHaveLength(2)
      expect(all.map((r) => r.name)).toEqual(['first', 'second'])
    })
  })

  describe.concurrent('update', () => {
    it('updates existing record and returns updated', () => {
      const repo = createRepository<TestRecord>()
      const created = repo.create({ name: 'original', value: 1 })

      const updated = repo.update(created.id, { name: 'modified' })

      expect(updated).not.toBeNull()
      expect(updated?.name).toBe('modified')
      expect(updated?.value).toBe(1) // unchanged
      expect(updated?.createdAt).toBe(created.createdAt) // unchanged
    })

    it('returns null for non-existent id', () => {
      const repo = createRepository<TestRecord>()
      const result = repo.update('999', { name: 'test' })
      expect(result).toBeNull()
    })

    it('persists update in store', () => {
      const repo = createRepository<TestRecord>()
      const created = repo.create({ name: 'original', value: 1 })
      repo.update(created.id, { value: 100 })

      const found = repo.findUnique(created.id)
      expect(found?.value).toBe(100)
    })
  })

  describe.concurrent('delete', () => {
    it('removes record and returns true', () => {
      const repo = createRepository<TestRecord>()
      const created = repo.create({ name: 'test', value: 1 })

      const result = repo.delete(created.id)
      expect(result).toBe(true)
      expect(repo.findUnique(created.id)).toBeNull()
    })

    it('returns false for non-existent id', () => {
      const repo = createRepository<TestRecord>()
      const result = repo.delete('999')
      expect(result).toBe(false)
    })
  })

  describe.concurrent('with initial data', () => {
    it('uses provided initial data', () => {
      const initialData = new Map<string, TestRecord>([
        [
          '100',
          {
            id: '100',
            name: 'existing',
            value: 50,
            createdAt: '2024-01-01T00:00:00.000Z',
            updatedAt: '2024-01-01T00:00:00.000Z',
          },
        ],
      ])

      const repo = createRepository<TestRecord>({ initialData })
      expect(repo.findMany()).toHaveLength(1)
      expect(repo.findUnique('100')?.name).toBe('existing')
    })

    it('uses provided nextId', () => {
      const repo = createRepository<TestRecord>({ nextId: 100 })
      const created = repo.create({ name: 'test', value: 1 })
      expect(created.id).toBe('100')
    })

    it('combines initialData and nextId', () => {
      const initialData = new Map<string, TestRecord>([
        [
          '50',
          {
            id: '50',
            name: 'existing',
            value: 1,
            createdAt: '2024-01-01T00:00:00.000Z',
            updatedAt: '2024-01-01T00:00:00.000Z',
          },
        ],
      ])

      const repo = createRepository<TestRecord>({ initialData, nextId: 51 })
      expect(repo.findMany()).toHaveLength(1)

      const created = repo.create({ name: 'new', value: 2 })
      expect(created.id).toBe('51')
      expect(repo.findMany()).toHaveLength(2)
    })
  })
})
