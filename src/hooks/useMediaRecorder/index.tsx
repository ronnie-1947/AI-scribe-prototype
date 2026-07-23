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
  setTime: React.Dispatch<React.SetStateAction<number>>
}

function UseMediaRecorder({ setTime }: UseMediaRecorderProps) {
  const { microphone, connectMicToDeepgram, setMicrophone, setupMicrophone } = useMicrophone()
  const { connectToDeepgram, disconnectFromDeepgram } = useDeepgram()
  const {state: {connection: deepgramConnection}} = useDeepgramContext() //prettier-ignore
  const dispatch = useDispatch()

  const togglePausePlay = () => {
    if (!microphone) return
    const { state } = microphone

    if (state === 'recording') microphone.pause()
    if (state === 'paused') microphone.resume()
    if (state === 'inactive') microphone.start()
  }

  // Start connecting mic to deepgram — asks for mic permission the first time it runs,
  // so it must only ever be called from a user gesture (never on mount)
  const connectMicrophone = useCallback(
    async (language?: string, pause: boolean = false) => {
      console.log('CONNECT MICROPHONE INITIATED')

      const activeMic = microphone ?? (await setupMicrophone())
      if (activeMic !== microphone) setMicrophone(activeMic)

      const options: LiveSchema = {
        model: 'nova-2-medical',
        smart_format: true,
        language: language || 'en',
        filler_words: true
      }

      await connectToDeepgram(options, async conn => {
        const finalMic = await connectMicToDeepgram(conn, activeMic, setTime)

        conn.keepAlive()
        finalMic.start(500)
        dispatch(setToRec())
        if (pause) finalMic.pause()
      })
    },
    [microphone, connectToDeepgram, dispatch, connectMicToDeepgram, setupMicrophone, setMicrophone, setTime]
  )

  const clearMicrophoneConn = async () => {
    // Stop the deepgram connection and hand the mic back to the browser
    disconnectFromDeepgram()
    microphone?.stop()
    microphone?.stream.getTracks().forEach(track => track.stop())
    setMicrophone(null)
  }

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
