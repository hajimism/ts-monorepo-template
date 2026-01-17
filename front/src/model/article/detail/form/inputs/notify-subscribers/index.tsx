'use client'

import { Switch } from '@/common/components/form/switch'

import { useNotifySubscribersInput } from './hook'

export const NotifySubscribersInput = () => {
  const { value, onChange, errors } = useNotifySubscribersInput()

  return (
    <Switch
      checked={value}
      errors={errors}
      id="notifySubscribers"
      label="購読者に通知する"
      onCheckedChange={onChange}
    />
  )
}
