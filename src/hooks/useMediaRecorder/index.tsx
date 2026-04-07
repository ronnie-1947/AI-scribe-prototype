'use client'

import { useDeepgramContext } from '@/context/deepgram-context-provider'
import React, { useCallback, useEffect } from 'react'
import useDeepgram from '../useDeepgram'
import { useDispatch } from 'react-redux'
import { useMicrophone } from '@/context/microphone-context-provider'
import { MicrophoneEvents } from '@/types/microphone_types'
import { LiveSchema } from '@deepgram/sdk'
import { newAudioData } from '@/redux/reducers/mic-slice'
import { setToRec } from '@/redux/reducers/app-slice'

interface UseMediaRecorderProps {
  deepgramKey: string
  setTime: React.Dispatch<React.SetStateAction<number>>
}

function UseMediaRecorder({ deepgramKey, setTime }: UseMediaRecorderProps) {
  const { microphone, connectMicToDeepgram, setMicrophone, setupMicrophone } = useMicrophone()
  const { connectToDeepgram, disconnectFromDeepgram } = useDeepgram(deepgramKey)
  const {state: {connection: deepgramConnection}} = useDeepgramContext() //prettier-ignore
  const dispatch = useDispatch()

  const togglePausePlay = () => {
    if (!microphone) return
    const { state } = microphone

    if (state === 'recording') microphone.pause()
    if (state === 'paused') microphone.resume()
    if (state === 'inactive') microphone.start()
  }

  // Start connecting mic to deepgram
  const connectMicrophone = useCallback(
    async (language?: string, pause: boolean = false) => {
      console.log('CONNECT MICROPHONE INITIATED')

      if (microphone) {
        const options: LiveSchema = {
          model: 'nova-2-medical',
          smart_format: true,
          language: language || 'en',
          filler_words: true
        }

        await connectToDeepgram(options, async conn => {
          const finalMic = await connectMicToDeepgram(conn, microphone, setTime)

          conn.keepAlive()
          finalMic.start(500)
          dispatch(setToRec())
          if (pause) finalMic.pause()
        })
      }
    },
    [microphone, connectToDeepgram, dispatch, connectMicToDeepgram, setTime]
  )

  const clearMicrophoneConn = async () => {
    // Stop microphone and deepgram connection
    disconnectFromDeepgram()
    microphone?.stop()
    if (!microphone) {
      const newMicrophone = await setupMicrophone()
      setMicrophone(newMicrophone)
    }
  }

  // Initiate microphone on start up
  useEffect(() => {
    (async function () {
      // Stop microphone and deepgram connection
      disconnectFromDeepgram()
      microphone?.stop()
      if (!microphone) {
        const newMicrophone = await setupMicrophone()
        setMicrophone(newMicrophone)
      }
    })()
  }, [])

  // Get microphone data
  useEffect(() => {
    if (!microphone) return
    if (microphone.state !== 'recording') return

    const onData = (e: BlobEvent) => {
      dispatch(newAudioData())
      deepgramConnection?.send(e.data)
    }

    microphone.addEventListener(MicrophoneEvents.DataAvailable, onData)
    return () => {
      microphone?.removeEventListener(MicrophoneEvents.DataAvailable, onData)
    }
  }, [microphone?.state, deepgramConnection, dispatch, microphone])

  return {
    connectMicrophone,
    togglePausePlay,
    clearMicrophoneConn,
    microphone
  }
}

export default UseMediaRecorder
