'use client'

import React, { useEffect, useState } from 'react'
import Popover from '../ui/popover'
import { Card, CardContent, CardFooter, CardHeader } from '../ui/card'
import { Button } from '../ui/button'
import { IconCheck, IconClose } from '../ui/icons'
import { useSelector } from 'react-redux'
import { RootState } from '@/redux/store'
import useLocalStorage from '@/hooks/localstorage'
import { createConsultation as saveConsultationAction } from '@/actions/consultation'
import { useFormState } from 'react-dom'
import { Language } from '@prisma/client'
import FormButton from './form-button'
import { usePathname, useSearchParams } from 'next/navigation'

interface Props {
  isOpen: boolean
  onClose: () => void
}

function FinishRecPopover({ isOpen, onClose }: Props) {
  const { transcript } = useSelector((state: RootState) => state.transcript)
  const [getStoredValue] = useLocalStorage()
  
  const [lang, setLang] = useState<string>('')
  const [template, setTemplate] = useState<string>('')
  const [petOwner, setPetOwner] = useState<string | undefined>('')
  const [petType, setPetType] = useState<string | undefined>('')
  const [petOwnerEmail, setpetOwnerEmail] = useState<string | undefined>('')
  const [closeNotice, setCloseNotice] = useState(false)
  
  useEffect(() => {
    setLang(getStoredValue('language') || Language.en)
    setTemplate(getStoredValue('template') || 'ly9rsbr4')
    setPetOwner(getStoredValue('petowner') || undefined)
    setpetOwnerEmail(getStoredValue('petowner_email') || undefined)
    setPetType(getStoredValue('pet_type') || undefined)
  }, [getStoredValue])

  const saveConsultationBind = saveConsultationAction.bind(
    null,
    JSON.stringify(transcript),
    lang,
    template,
    petOwner,
    petOwnerEmail,
    petType
  )
  const [formState, saveConsultation] = useFormState(saveConsultationBind, { errors: {} })
  
  const currentPath = usePathname()
  const searchParams = useSearchParams()
  const recordType = searchParams.get('recordtype')

  useEffect(() => {
    if (closeNotice && !recordType?.includes('record')) onClose()
    else setCloseNotice(true)
  }, [currentPath, closeNotice, onClose, recordType])

  return (
    <Popover isOpen={isOpen} onClose={onClose}>
      <Card className="max-w-md mx-auto shadow-lg rounded-lg" onClick={e => e.stopPropagation()}>
        <CardHeader>
          {formState?.errors?._form?.[0] ? (
            <h3 className="font-bold text-lg text-red-600">{formState?.errors?._form?.[0]}</h3>
          ) : (
            <h3 className="font-bold text-lg">Are you absolutely sure?</h3>
          )}
        </CardHeader>
        <CardContent>
          <p className="text-slate-700 dark:text-slate-300 text-sm">
            {formState?.errors?._form?.[0]
              ? formState?.errors?._form?.[1]
              : `We will start processing the transcript and generating the report on our servers. Are you sure you want to proceed?`}
          </p>
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button variant="default" color="primary" onClick={onClose}>
            <IconClose />
            <span className="ml-2">Cancel</span>
          </Button>
          {!formState?.errors?._form?.[0] && (
            <form action={saveConsultation}>
              <FormButton color="danger" icon={<IconCheck />}>
                <span>Finish</span>
              </FormButton>
            </form>
          )}
        </CardFooter>
      </Card>
    </Popover>
  )
}

export default FinishRecPopover
