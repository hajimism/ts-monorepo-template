import type { FC, PropsWithChildren } from 'react'

import { ContentFormTemplate } from '@/model/common/components/content-form-template'

import { FormFooter } from './footer'
import { FormHeader } from './header'

export const ArticleFormWrapper: FC<PropsWithChildren> = ({ children }) => (
  <ContentFormTemplate footer={<FormFooter />} header={<FormHeader />}>
    {children}
  </ContentFormTemplate>
)
