'use client'

import { cn } from '@/lib/utils'
import { buttonVariants } from '../ui/button'
import { usePopover } from '@/context/reset-popover-context'
import { useParams, usePathname, useRouter, useSearchParams } from 'next/navigation'

interface Props {
  children: React.ReactNode
  location: string
  className: string
}

function ButtonHardRefresh({ children, location, className }: Props) {
  const { openResetPopover } = usePopover()
  const currentPath = usePathname()
  const {cnsltId} = useParams()
  const searchParams = useSearchParams()
  const router = useRouter()

  const recordType = searchParams.get('recordtype')

  const clickHandler = () => {
    if (currentPath === `/consultation/${cnsltId}` && recordType?.includes('record')) openResetPopover(location) 
    else {
      if(location === '/'){
        window.location.href = location
      }else{
        router.push(location)
      }
    }
  }

  return (
    <button onClick={clickHandler} className={cn(buttonVariants({ variant: 'outline' }), className)}>
      {children}
    </button>
  )
}

export default ButtonHardRefresh
