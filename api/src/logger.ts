import { configure, getConsoleSink, getLogger } from '@logtape/logtape'

export const setupLogger = async () => {
  await configure({
    sinks: {
      console: getConsoleSink(),
    },
    loggers: [
      {
        category: ['api'],
        lowestLevel: process.env.NODE_ENV === 'production' ? 'info' : 'debug',
        sinks: ['console'],
      },
      {
        category: ['api', 'http'],
        lowestLevel: 'info',
        sinks: ['console'],
      },
    ],
  })
}

export const logger = getLogger(['api'])
export const getModuleLogger = (module: string) => getLogger(['api', module])
