import { articleRepository } from './repository'

export const removeArticle = (id: string) => articleRepository.delete(id)
