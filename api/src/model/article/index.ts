import { sValidator } from '@hono/standard-validator'
import { Hono } from 'hono'

import {
  createArticleSchema,
  updateArticleSchema,
} from '@ckda-cms/core/model/article'

import { notFoundError } from '../../common/error'
import { logger } from '../../logger'
import { createArticle } from './create'
import { getArticle } from './get'
import { listArticles } from './list'
import { removeArticle } from './remove'
import { updateArticle } from './update'

export const articleApi = new Hono()
  .get('/', (c) => {
    const q = c.req.query('q') ?? ''
    const page = Number(c.req.query('page')) || 1
    logger.debug`Listing articles: q=${q}, page=${page}`
    return c.json(listArticles({ q, page }))
  })
  .get('/:id', (c) => {
    const id = c.req.param('id')
    const article = getArticle(id)
    if (!article) {
      logger.warn`Article not found: ${id}`
      return c.json(notFoundError('Article not found'), 404)
    }
    return c.json(article)
  })
  .post('/', sValidator('json', createArticleSchema), (c) => {
    const data = c.req.valid('json')
    const article = createArticle(data)
    logger.info`Article created: ${article.id}`
    return c.json(article, 201)
  })
  .put('/:id', sValidator('json', updateArticleSchema), (c) => {
    const id = c.req.param('id')
    const article = updateArticle(id, c.req.valid('json'))
    if (!article) {
      logger.warn`Article not found for update: ${id}`
      return c.json(notFoundError('Article not found'), 404)
    }
    logger.info`Article updated: ${id}`
    return c.json(article)
  })
  .delete('/:id', (c) => {
    const id = c.req.param('id')
    const deleted = removeArticle(id)
    if (!deleted) {
      logger.warn`Article not found for deletion: ${id}`
      return c.json(notFoundError('Article not found'), 404)
    }
    logger.info`Article deleted: ${id}`
    return c.json({ success: true })
  })

export type ArticleApi = typeof articleApi
