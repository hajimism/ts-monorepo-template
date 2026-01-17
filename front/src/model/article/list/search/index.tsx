'use client'

import { useRouter } from 'next/navigation'
import { useQueryStates } from 'nuqs'
import type { FormEvent } from 'react'
import { useShallow } from 'zustand/react/shallow'

import { Button } from '@/common/components/form/button'

import { FreeWordInput } from './inputs/free-word'
import { articleSearchParams } from './params'
import { articleSearchFormToParams } from './store'
import { useArticleSearchStore } from './store/hook'

export const ArticleSearchForm = () => {
  const router = useRouter()
  const [, setParams] = useQueryStates(articleSearchParams)
  const getSearchFormValue = useArticleSearchStore(
    useShallow((s) => s.getSearchFormValue),
  )

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    await setParams({
      ...articleSearchFormToParams(getSearchFormValue()),
      page: 1,
    })
    router.refresh()
  }

  return (
    <form className="flex flex-wrap gap-4 items-end" onSubmit={handleSubmit}>
      <div className="w-80">
        <FreeWordInput />
      </div>
      <Button type="submit">検索</Button>
    </form>
  )
}
