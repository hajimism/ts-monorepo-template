'use client'

import { NotifySubscribersPreviewView } from '@/model/article/preview/notifySubscribers'

import { useArticleFormStore } from '../../store/hook'

export const NotifySubscribersPreview = () => {
  const notifySubscribers = useArticleFormStore((s) => s.notifySubscribers)
  return <NotifySubscribersPreviewView value={notifySubscribers} />
}
