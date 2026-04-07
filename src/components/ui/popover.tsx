'use client'

import { cn } from '@/lib/utils'

interface Props {
  children: React.ReactNode
  isOpen: boolean
  onClose: ()=>void
}

const Popover = ({children, isOpen, onClose}:Props) => {

  if (!isOpen) return <></>

  return (
    <div
      className={cn(
        'fixed inset-0 z-[100] flex items-center justify-center',
        'bg-black bg-opacity-50 backdrop-blur-sm', // Blur for supported browsers
        'bg-black bg-opacity-50' // Fallback for unsupported browsers
      )}
      onClick={onClose}
    >
      {children}
    </div>
  )
}

export default Popover
