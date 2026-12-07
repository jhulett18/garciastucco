'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'

export function MetaPixelPageView() {
  const pathname = usePathname()
  const lastPath = useRef<string | null>(null)

  useEffect(() => {
    const { fbq } = window as Window & { fbq?: (...args: string[]) => void }
    if (!fbq || !pathname || lastPath.current === pathname) return

    fbq('track', 'PageView')
    lastPath.current = pathname
  }, [pathname])

  return null
}
