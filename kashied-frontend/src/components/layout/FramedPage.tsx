import type { ReactNode } from 'react'

interface FramedPageProps {
  children: ReactNode
}

function FramedPage({ children }: FramedPageProps) {
  return <div className="flex min-h-screen flex-col bg-white">{children}</div>
}

export default FramedPage
