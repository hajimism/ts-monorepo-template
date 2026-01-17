import {
  createInputSlice,
  type InputSliceShape,
} from '@/model/common/lib/slice-factory'

export type NotifySubscribersSlice = InputSliceShape<
  'notifySubscribers',
  boolean
>

export const createNotifySubscribersSlice = createInputSlice<
  'notifySubscribers',
  boolean
>('notifySubscribers')
