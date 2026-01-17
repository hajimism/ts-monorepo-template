import { sValidator } from '@hono/standard-validator'
import { honoLogger } from '@logtape/hono'
import { Hono } from 'hono'
import { cors } from 'hono/cors'

import { createUserSchema, type User } from '@ckda-cms/core/user'

import { handleError } from './common/error'
import { logger } from './logger'
import { articleApi } from './model/article'

const app = new Hono()
  .use('*', cors())
  .use(
    '*',
    honoLogger({
      category: ['api', 'http'],
      skip: (c) => c.req.path === '/health',
    }),
  )
  .onError((err, c) => {
    const { error, status } = handleError(err)
    return c.json(error, status as 400)
  })
  .get('/health', (c) => c.json({ status: 'ok' }))
  .get('/users', (c) => {
    const users: User[] = [
      { id: '1', name: 'Alice', email: 'alice@example.com' },
      { id: '2', name: 'Bob', email: 'bob@example.com' },
    ]
    return c.json(users)
  })
  .post('/users', sValidator('json', createUserSchema), (c) => {
    const data = c.req.valid('json')
    const newUser: User = { id: crypto.randomUUID(), ...data }
    logger.info`User created: ${newUser.id}`
    return c.json(newUser, 201)
  })
  .route('/articles', articleApi)

export type AppType = typeof app

export default app
