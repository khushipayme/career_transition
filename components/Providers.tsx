'use client'

import { ProgressProvider } from './ProgressProvider'

export default function Providers({ children }: { children: React.ReactNode }) {
  return <ProgressProvider>{children}</ProgressProvider>
}








