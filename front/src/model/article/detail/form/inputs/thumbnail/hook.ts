import { useArticleFormStore } from '@/model/article/detail/store/hook'

export const useThumbnailInput = () => {
  const thumbnail = useArticleFormStore((s) => s.thumbnail)
  const setThumbnail = useArticleFormStore((s) => s.setThumbnail)
  const getThumbnailErrorMessages = useArticleFormStore(
    (s) => s.getThumbnailErrorMessages,
  )
  const validationPhase = useArticleFormStore((s) => s.validationPhase)

  return {
    errors: getThumbnailErrorMessages(validationPhase),
    onChange: (file: File | null) => {
      if (file) {
        // 実際はアップロード処理が必要。ここでは仮URLを生成
        setThumbnail(URL.createObjectURL(file))
      } else {
        setThumbnail(null)
      }
    },
    value: thumbnail,
  }
}
