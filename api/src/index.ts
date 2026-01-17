import { serve } from '@hono/node-server'

import app from './app'
import { logger, setupLogger } from './logger'

export type { AppType } from './app'

const port = Number(process.env.API_PORT) || 3001

const main = async () => {
  await setupLogger()

  logger.info`Server starting on port ${port}`
  logger.debug`APP_NAME: ${process.env.APP_NAME}, APP_VERSION: ${process.env.APP_VERSION}`

  serve({ fetch: app.fetch, port })
}

main()
