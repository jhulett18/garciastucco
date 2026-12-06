'use client'

import dynamic from 'next/dynamic'

export const DevelopmentAgentation =
  process.env.NODE_ENV === 'development'
    ? dynamic(() => import('agentation').then(({ Agentation }) => Agentation), { ssr: false })
    : () => null
