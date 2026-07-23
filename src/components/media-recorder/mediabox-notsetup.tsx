'use client'

import React, { FormEvent, useEffect, useState } from 'react'
import { IconMicrophone } from '../ui/icons'
import { Button } from '../ui/button'
import uniqid from 'uniqid'

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select'
import { languages } from '@/lib/data'
import { Language } from '@prisma/client'
import { LiveConnectionState } from '@deepgram/sdk'
import { useMediaRecorder } from '@/context/media-recorder-provider'
import { useRouter } from 'next/navigation'
import { useDeepgramContext } from '@/context/deepgram-context-provider'
import { TemplateIntro } from '@/app/(application)/consultation/[cnsltId]/page'
import useLocalStorage from '@/hooks/localstorage'
import { useDispatch } from 'react-redux'
import { setToRec } from '@/redux/reducers/app-slice'
import { Input } from '@nextui-org/input'

interface Props {
  templates: TemplateIntro[]
  recordingsReached?: boolean
}

const langObj = {
  en: 'EN-CA',
  fr_CA: 'FR-CA'
}

function MediaBoxNotSetup({ templates, recordingsReached = false }: Props) {
  const [lang, setLang] = useState<Language>(Language.en)
  const [template, setTemplate] = useState<string>(templates?.[0]?.id || '')
  const [petOwner, setPetOwner] = useState<string>('')
  const [petType, setPetType] = useState<string>('')
  const [petOwnerEmail, setpetOwnerEmail] = useState<string>('')
  const [micError, setMicError] = useState<string>('')
  const { togglePausePlay, connectMicrophone } = useMediaRecorder()
  const [_, setLocalValue, removeLocalValue] = useLocalStorage()
  const dispatch = useDispatch()

  const { state: { connectionState }} = useDeepgramContext() //prettier-ignore
  const router = useRouter()

  useEffect(() => {
    //Clear everything from localstorage
    removeLocalValue('transcript')
    removeLocalValue('language')
    removeLocalValue('template')
    removeLocalValue('petowner')
    removeLocalValue('petowner_email')
    removeLocalValue('pet_type')
    removeLocalValue('recording_path')
  }, [removeLocalValue])

  const toggleMic = async (e: FormEvent) => {
    e.preventDefault()
    if (recordingsReached) {
      setMicError("You've reached the demo limit of recordings for this account.")
      return
    }
    if (connectionState === LiveConnectionState.CLOSED) {
      const consultationId = uniqid.process()

      setMicError('')
      try {
        // Asks for microphone permission here — on the click, not on page load
        await connectMicrophone(lang.replace('_', '-'))
      } catch (err) {
        console.error(err)
        setMicError('We could not access your microphone. Allow microphone access in your browser and try again.')
        return
      }

      dispatch(setToRec()) // Set the app state to recording

      // Set value to local storage
      setLocalValue('recording_path', `/consultation/${consultationId}`) //Set recording path in local storage
      setLocalValue('language', lang)
      setLocalValue('template', template)
      setLocalValue('petowner', petOwner)
      setLocalValue('petowner_email', petOwnerEmail)
      setLocalValue('pet_type', petType)

      // Redirect
      router.replace(`/consultation/${consultationId}?recordtype=record`) // Reload the new url
    } else {
      togglePausePlay()
    }
  }

  return (
    <>
      <form onSubmit={toggleMic} className=" w-full xsm:w-96 flex-col flex justify-center items-center">
        <Button
          type="submit"
          variant="default"
          disabled={recordingsReached}
          className="p-4 h-16 w-16 sm:p-5 sm:h-20 sm:w-20 rounded-full disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <IconMicrophone />
        </Button>
        <p className="text-slate-500 pt-2">
          {recordingsReached ? 'Demo recording limit reached' : 'Start a new consultation'}
        </p>
        {micError && <p className="text-red-600 text-sm text-center pt-2 px-4">{micError}</p>}

        <div className="w-[98%] xsm:w-full flex flex-col gap-5 p-2 xsm:p-3 border rounded m-5">
          <div className="flex justify-between items-center w-full">
            <label className="text-slate-600 dark:text-white">
              Language <span className="text-red-600">*</span>
            </label>
            <Select
              onValueChange={v => {
                setLang(Language[v as keyof typeof Language])
              }}
              value={lang}
              defaultValue={lang}
            >
              <SelectTrigger className="w-1/2">
                <SelectValue placeholder="Select language" />
              </SelectTrigger>

              <SelectContent>
                {languages.map(lang => (
                  <SelectItem key={lang} value={lang}>
                    {langObj?.[lang] || lang}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex justify-between items-center w-full">
            <label className="text-slate-600 dark:text-white">
              Preffered Template <span className="text-red-600">*</span>
            </label>
            <Select
              onValueChange={t => {
                setTemplate(t)
              }}
              value={template}
              defaultValue={template}
            >
              <SelectTrigger className="w-1/2">
                <SelectValue placeholder="Select template" />
              </SelectTrigger>

              <SelectContent>
                {templates.map(template => (
                  <SelectItem key={template.id} value={template.id}>
                    {template.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex justify-between items-center w-full">
            <label className="text-slate-600 dark:text-white pr-2 text-nowrap">PetOwner Name</label>
            <Input placeholder="John Doe" value={petOwner} onChange={e => setPetOwner(e.target.value)} minLength={2} />
          </div>
          <div className="flex justify-between items-center w-full">
            <label className="text-slate-600 dark:text-white pr-2 text-nowrap">PetOwner Email</label>
            <Input
              placeholder="johnDoe@example.com"
              value={petOwnerEmail}
              onChange={e => setpetOwnerEmail(e.target.value)}
              type="email"
              fullWidth
            />
          </div>
          <div className="flex justify-between items-center w-full">
            <label className="text-slate-600 dark:text-white pr-2 text-nowrap">Pet Type</label>
            <Input
              placeholder="Dog/Cat"
              value={petType}
              onChange={e => setPetType(e.target.value)}
              type="text"
              minLength={2}
              fullWidth
            />
          </div>
        </div>
      </form>
    </>
  )
}

export default MediaBoxNotSetup
