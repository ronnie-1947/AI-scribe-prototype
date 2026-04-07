'use client'

import DeleteConsultationPopover from '@/components/common/del-consultation-popover'
import FinishRecPopover from '@/components/common/finish-rec-popover'
import ResetToLocation from '@/components/common/reset-popover-warning'
import { createContext, useContext, useState } from 'react'

interface PopoverContextProps {
  children: React.ReactNode
}

interface PopoverContextType {
  openResetPopover: (redirectTo: string) => void
  openDelConsultationPopover: (redirectTo: string) => void
  toggleFinishRecPopover: () => void
  onClose: () => void
}

const PopoverContext = createContext<undefined | PopoverContextType>(undefined)

function PopoverContextProvider({ children }: PopoverContextProps) {
  const [resetPopover, setResetPopover] = useState(false)
  const [delConsultation, setDelConsultation] = useState(false)
  const [finishRecPopover, setFinishRecPopover] = useState(false)
  const [redirectTo, setRedirectTo] = useState<string>('')
  const [consultationId, setConsultationId] = useState<string>('')

  const openResetPopover = (redirectTo: string) => {
    setResetPopover(!resetPopover)
    setRedirectTo(redirectTo)
  }
  const toggleFinishRecPopover = () => {
    setFinishRecPopover(!finishRecPopover)
  }

  const openDelConsultationPopover = (id: string) =>{
    setDelConsultation(true)
    setConsultationId(id)
  }

  const onClose = () => {
    setResetPopover(false)
    setFinishRecPopover(false)
    setDelConsultation(false)
    setRedirectTo('')
    setConsultationId('')
  }

  return (
    <PopoverContext.Provider value={{ openResetPopover, toggleFinishRecPopover, openDelConsultationPopover, onClose }}>
      {resetPopover && <ResetToLocation isOpen={resetPopover} onClose={onClose} to={redirectTo} />}
      {finishRecPopover && <FinishRecPopover isOpen={finishRecPopover} onClose={toggleFinishRecPopover} />}
      {delConsultation && <DeleteConsultationPopover isOpen={delConsultation} onClose={onClose} consultationId={consultationId} />}
      {children}
    </PopoverContext.Provider>
  )
}

export function usePopover(): PopoverContextType {
  const context = useContext(PopoverContext)

  if (context === undefined) {
    throw new Error('usePopover should be inside PopoverContextProvider')
  }

  return context
}

export default PopoverContextProvider
