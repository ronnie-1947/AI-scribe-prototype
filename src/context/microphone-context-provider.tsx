'use client'

import { createContext, useContext, useState, ReactNode } from 'react'
import { MicrophoneType, MicrophoneState } from '@/types/microphone_types'
import { useDispatch } from 'react-redux'
import { changeMicStatus } from '@/redux/reducers/mic-slice'
import { LiveClient } from '@deepgram/sdk'

interface MicrophoneContextProviderProps {
  children: ReactNode
}

type SetState = React.Dispatch<React.SetStateAction<number>>

const MicrophoneContext = createContext<MicrophoneType | undefined>(undefined)

const MicrophoneContextProvider = ({ children }: MicrophoneContextProviderProps) => {
  const dispatch = useDispatch()
  const [microphone, setMicrophone] = useState<MediaRecorder | null>(null)

  let keepAliveInterval: NodeJS.Timeout | null = null
  let timeInterval: NodeJS.Timeout | null = null

  // Prompts for mic permission — only call this from a user gesture, never on mount
  const setupMicrophone = async () => {
    dispatch(changeMicStatus(MicrophoneState.SettingUp))

    try {
      const userMedia = await navigator.mediaDevices.getUserMedia({
        audio: {
          noiseSuppression: true,
          echoCancellation: true
        }
      })

      const microphone = new MediaRecorder(userMedia)
      dispatch(changeMicStatus(MicrophoneState.Ready))
      return microphone
    } catch (err) {
      dispatch(changeMicStatus(MicrophoneState.Error))
      throw err
    }
  }

  const connectMicToDeepgram = async (connection: LiveClient, microphone: MediaRecorder, setTime: SetState) => {
    try {
      if (!microphone) throw new Error('No microphone detected')

      microphone.onstart = () => {
        dispatch(changeMicStatus(MicrophoneState.Open))
        timeInterval = setInterval(() => {
          setTime(prevTime => prevTime + 1)
        }, 1000)
      }

      microphone.onpause = () => {
        dispatch(changeMicStatus(MicrophoneState.Paused))
        connection?.keepAlive()

        if (timeInterval) clearInterval(timeInterval)
        keepAliveInterval = setInterval(() => {
          console.log('sending keep alive')
          connection?.keepAlive()
        }, 4000)
      }

      microphone.onresume = () => {
        dispatch(changeMicStatus(MicrophoneState.Open))
        if (keepAliveInterval) clearInterval(keepAliveInterval)
        timeInterval = setInterval(() => {
          setTime(prevTime => prevTime + 1)
        }, 1000)
      }

      microphone.onstop = () => {
        dispatch(changeMicStatus(MicrophoneState.Stopped))
        if (timeInterval) clearInterval(timeInterval)
        setTime(0)
      }

      return microphone
    } catch (err: any) {
      console.error(err)
      throw err
    }
  }

  return (
    <MicrophoneContext.Provider
      value={{
        microphone,
        connectMicToDeepgram,
        setMicrophone,
        setupMicrophone
      }}
    >
      {children}
    </MicrophoneContext.Provider>
  )
}

export function useMicrophone(): MicrophoneType {
  const context = useContext(MicrophoneContext)

  if (context === undefined) {
    throw new Error('useMicrophone must be used within a MicrophoneContextProvider')
  }

  return context
}

export default MicrophoneContextProvider
