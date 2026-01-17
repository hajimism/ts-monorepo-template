import { type } from 'arktype'

export const userSchema = type({
  id: 'string',
  name: 'string >= 1',
  email: 'string.email',
})

export type User = typeof userSchema.infer

export const createUserSchema = userSchema.omit('id')

export type CreateUser = typeof createUserSchema.infer
