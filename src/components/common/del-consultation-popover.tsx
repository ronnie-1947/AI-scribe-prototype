import React, { useEffect, useState } from 'react'
import Popover from '../ui/popover'
import { Card, CardContent, CardFooter, CardHeader } from '../ui/card'
import { Button } from '../ui/button'
import { IconClose, IconTrash } from '../ui/icons'
import { removeConsultation } from '@/actions/consultation'
import { usePathname } from 'next/navigation'
import FormButton from './form-button'

interface Props {
  isOpen: boolean
  onClose: () => void
  consultationId: string
}

function DeleteConsultationPopover({ isOpen, onClose, consultationId }: Props) {
  const currentPath = usePathname()
  const [closeNotice, setCloseNotice] = useState(false)

  useEffect(() => {
    if (closeNotice && currentPath === '/') {onClose()}
    else setCloseNotice(true)
  }, [currentPath, onClose, closeNotice])

  const delConsultationHandler = async () => {
    await removeConsultation(consultationId)
  }

  return (
    <Popover isOpen={isOpen} onClose={onClose}>
      <Card className="max-w-[98%] xsm:max-w-md mx-auto shadow-lg rounded-lg" onClick={e => e.stopPropagation()}>
        <CardHeader className="p-3">
          <h3 className="font-bold text-lg">Are you absolutely sure?</h3>
        </CardHeader>
        <CardContent className="px-3">
          <p className="text-slate-700 dark:text-slate-300 text-sm">
            By proceeding, you will permanently lose this consultation and all associated data.
          </p>
        </CardContent>
        <CardFooter className="flex justify-between px-3">
          <Button variant="default" color="primary" onClick={onClose}>
            <IconClose />
            <span className="ml-2">Cancel</span>
          </Button>
          <form action={delConsultationHandler}>
            <FormButton color="danger" icon={<IconTrash />}>
              <span>Delete</span>
            </FormButton>
          </form>
        </CardFooter>
      </Card>
    </Popover>
  )
}

export default DeleteConsultationPopover
