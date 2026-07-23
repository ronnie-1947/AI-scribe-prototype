'use client'

import React from 'react'
import { useSelector } from 'react-redux'
import type { RootState } from '@/redux/store'
import { MicrophoneState } from '@/types/microphone_types'
import { Button } from '../ui/button'
import { IconCheck, IconPause, IconPlay, IconReset } from '../ui/icons'
import { useMediaRecorder } from '@/context/media-recorder-provider'
import { usePopover } from '@/context/reset-popover-context'
import { LiveConnectionState, useDeepgramContext } from '@/context/deepgram-context-provider'
import { Language } from '@prisma/client'

interface Props {
  language?: Language
}

function MediaBoxRecording({ language }: Props) {
  const { togglePausePlay, connectMicrophone } = useMediaRecorder()
  const { openResetPopover, toggleFinishRecPopover } = usePopover()
  const {state: {connectionState}} = useDeepgramContext() //prettier-ignore
  const micStatus = useSelector((state: RootState) => state.mic.micStatus)

  const playButtonHandler = async () => {
    if (connectionState === LiveConnectionState.CLOSED) {
      connectMicrophone(language)
    } else {
      togglePausePlay()
    }
  }
  
  const finishBtnHandler = async ()=>{
    togglePausePlay()
    toggleFinishRecPopover()
  }

  const isRecording = micStatus === MicrophoneState.Open

  return (
    <div className="w-full flex justify-center items-center">
      <div className="flex  m-2">
        <div className="flex relative size-16 items-center text-sm text-slate-600 dark:text-slate-300">
          <span className="absolute text-center text-xs">
            <Button
              onClick={() => openResetPopover('/')}
              variant={'default'}
              className="mb-2 rounded-full size-11 transition-all hover:size-12 p-0 "
            >
              <IconReset className="size-6" />
            </Button>
            Reset
          </span>
        </div>
        <div className="flex relative size-16 items-center text-sm text-slate-600 dark:text-slate-300">
          <span className="absolute text-center text-xs">
            <Button
              onClick={playButtonHandler}
              variant={'default'}
              className="mb-2 rounded-full size-11 transition-all hover:size-12 p-0"
            >
              {isRecording ? <IconPause className="size-6" /> : <IconPlay className="size-5" />}
            </Button>
            {isRecording ? 'Pause' : 'Play'}
          </span>
        </div>
        <div className="flex relative size-16 items-center text-sm text-slate-600 dark:text-slate-300">
          <span className="absolute text-center text-xs">
            <Button
              onClick={finishBtnHandler}
              variant={'default'}
              className="mb-2 rounded-full size-11 transition-all hover:size-12 p-0"
            >
              <IconCheck className="size-6" />
            </Button>
            Finish
          </span>
        </div>
      </div>
    </div>
  )
}

export default MediaBoxRecording
