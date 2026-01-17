// ========== 制約定義（SSOT）==========

export const articleConstraints = {
  title: { minLength: 1, maxLength: 100 },
  content: { maxLength: 10000 },
  priority: { min: 1, max: 10 },
  category: { values: ['news', 'tech', 'life', 'other'] as const },
  status: { values: ['draft', 'published'] as const },
} as const

// constraintsから型を導出（SSOT）
export type ArticleCategory =
  (typeof articleConstraints.category.values)[number]
export type ArticleStatus = (typeof articleConstraints.status.values)[number]
