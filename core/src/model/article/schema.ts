import { type } from 'arktype'

import { articleConstraints as c } from './constraints'

// ========== フィールドスキーマ（Standard Schema対応）==========

export const titleSchema = type(
  `${c.title.minLength} <= string <= ${c.title.maxLength}`,
)
export const contentSchema = type(`string <= ${c.content.maxLength}`)
export const prioritySchema = type(
  `${c.priority.min} <= number <= ${c.priority.max}`,
)

// enumはtype.enumeratedで型情報を保持
export const categorySchema = type.enumerated(...c.category.values)
export const statusSchema = type.enumerated(...c.status.values)

// nullable/optional fields
export const thumbnailSchema = type('string | null')
export const publishedAtSchema = type('string | null')
export const notifySubscribersSchema = type('boolean')

// ========== 複合スキーマ ==========

export const createArticleSchema = type({
  title: titleSchema,
  content: contentSchema,
  status: statusSchema,
  priority: prioritySchema,
  category: categorySchema,
  thumbnail: thumbnailSchema,
  publishedAt: publishedAtSchema,
  notifySubscribers: notifySubscribersSchema,
})

export type CreateArticleInput = typeof createArticleSchema.infer

export const updateArticleSchema = createArticleSchema.partial()

export type UpdateArticleInput = typeof updateArticleSchema.infer
