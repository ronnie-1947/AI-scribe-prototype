'use client'

import { cn } from '@/lib/utils'
import { useTheme } from 'next-themes'
import Image from 'next/image'
import type {CnProps} from "@/types/common_types";


interface LogoProps extends CnProps{
  width?: number
  height?: number
  fill?: boolean
  alt: string
}

function Logo({ className, width, height, fill, alt}: LogoProps) {
  const { resolvedTheme } = useTheme()

  return (
    <>
      <Image
        className={cn('', className)}
        src={resolvedTheme === 'dark' ? '/logo_dark.png' : '/logo_light.png'}
        {...(width && { width: width })}
        {...(height && { height: height })}
        {...(fill && { fill: fill })}
        alt={alt}
      />
    </>
  )
}

export default Logo
