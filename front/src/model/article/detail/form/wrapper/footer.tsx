'use client'

import { toast } from 'sonner'
import { useShallow } from 'zustand/shallow'

import { Button } from '@/common/components/form/button'
import { Result } from '@/common/lib/result'

import { updateArticle } from '../../../actions'
import { useArticleFormStore } from '../../store/hook'

export const FormFooter = () => {
  const { id, setValidationPhase, getFormIsValid, getFormValues } =
    useArticleFormStore(
      useShallow((s) => ({
        getFormIsValid: s.getFormIsValid,
        getFormValues: s.getFormValues,
        id: s.id,
        setValidationPhase: s.setValidationPhase,
      })),
    )

  const handleSave = async () => {
    setValidationPhase('onConfirmedSubmit')

    if (!getFormIsValid()) {
      toast.error('入力内容を確認してください')
      return
    }

    const result = await updateArticle(id, getFormValues())
    if (Result.isSuccess(result)) {
      toast.success('保存しました')
    } else {
      console.error('[FormFooter] 記事の更新に失敗:', result.error)
      toast.error(result.error.message)
    }
  }

  return (
    <footer className="border-t px-4 py-3">
      <Button className="w-full" onClick={handleSave}>
        保存
      </Button>
    </footer>
  )
}
