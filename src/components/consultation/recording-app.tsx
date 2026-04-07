'use client'

import React, { useEffect, useState } from 'react'
import MediaBoxRecording from '../media-recorder/mediabox-recording'
import { IconMessages, IconRecording } from '../ui/icons'
import { Button } from '@nextui-org/button'
import Transcript from './transcript'
import { useMediaRecorder } from '@/context/media-recorder-provider'
import { formatTime } from '@/lib/utils'
import { useMicrophone } from '@/context/microphone-context-provider'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '@/redux/store'
import BlobAnimation from '../ui/siri-wave-animation'
import { usePathname } from 'next/navigation'
import { useDeepgramContext } from '@/context/deepgram-context-provider'
import useLocalStorage from '@/hooks/localstorage'
import { replaceTranscript } from '@/redux/reducers/transcript-slice'
import { Language } from '@prisma/client'
import { AppState } from '@/redux/reducers/app-slice'

function RecordingScreen() {
  const [showTranscript, setShowTranscript] = useState(false)
  const { time } = useMediaRecorder()
  const { microphone } = useMicrophone()
  const currentPath = usePathname()
  const [getLocalValue] = useLocalStorage()
  const dispatch = useDispatch()
  const { appState } = useSelector((state: RootState) => state.app)
  
  const [lang, setLang] = useState<Language>(Language.en)

  const { transcript } = useSelector((state: RootState) => state.transcript)

  // if accidently refreshed
  useEffect(() => {
    const recordingPath = getLocalValue('recording_path')
    const transcript = getLocalValue('transcript')
    const language = getLocalValue('language')

    if (appState === AppState.recording) return
    
    if(Language[language as keyof typeof Language]){
      setLang(Language[language as keyof typeof Language])
    }    

    if (recordingPath === currentPath && microphone && appState === AppState.steady) {
      if (transcript) {
        dispatch(replaceTranscript(transcript))
      }
    }
  }, [microphone, appState , currentPath, dispatch, getLocalValue])

  return (
    <div className="flex flex-1 flex-col relative">
      <div className="flex-1 px-3 flex flex-col">
        <div className="flex mt-3 justify-between">
          <Button
            variant="solid"
            onClick={() => setShowTranscript(!showTranscript)}
            color={showTranscript ? 'primary' : 'secondary'}
          >
            <IconMessages /> <span className="pl-2">{showTranscript ? 'Hide' : 'Show'} Transcript</span>
          </Button>
          <div className="flex gap-2 text-sm items-center">
            <IconRecording className={`size-8 ${microphone?.state === 'recording' && 'heartbeat'}`} />
            <span className="min-w-9">{formatTime(time)}</span>
          </div>
        </div>
        {showTranscript ? (
          <Transcript transcript={transcript} />
        ) : (
          <div className="flex max-h-[calc(100vh_-118px-_theme(spacing.20))] flex-1 items-center justify-center">
            <div className="flex justify-center items-center size-48">
              <BlobAnimation />
            </div>
          </div>
        )}
      </div>
      <MediaBoxRecording language={lang}/>
    </div>
  )
}

export default RecordingScreen
