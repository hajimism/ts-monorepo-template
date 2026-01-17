'use client'

import { Toaster as Sonner, type ToasterProps } from 'sonner'

export const Toaster = (props: ToasterProps) => (
  <Sonner
    className="toaster group"
    style={
      {
        '--normal-bg': 'var(--popover)',
        '--normal-border': 'var(--border)',
        '--normal-text': 'var(--popover-foreground)',
      } as React.CSSProperties
    }
    {...props}
  />
)
