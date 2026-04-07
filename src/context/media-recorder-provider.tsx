'use client'
import UseMediaRecorderHook from '@/hooks/useMediaRecorder'
import React, {createContext, useContext, useState} from 'react'

interface MediaRecorderProps {
  children: React.ReactNode
  deepgramKey: string
}

interface MediaRecorderContextType {
  connectMicrophone: (language?: string | undefined, pause ?: boolean) => Promise<void>
  clearMicrophoneConn: () => Promise<void>
  togglePausePlay: () => void
  time: number
}

const MediaRecorderContext = createContext<undefined | MediaRecorderContextType>(undefined)

function MediaRecorderProvider({children, deepgramKey}: MediaRecorderProps) {
  const [time, setTime] = useState(0)
  const {connectMicrophone, clearMicrophoneConn, togglePausePlay} = UseMediaRecorderHook({deepgramKey, setTime})

  return (
    <MediaRecorderContext.Provider value={{connectMicrophone, clearMicrophoneConn, togglePausePlay, time}}>
      {children}
    </MediaRecorderContext.Provider>
  )
}

export function useMediaRecorder(): MediaRecorderContextType {
  const context = useContext(MediaRecorderContext)

  if (context === undefined) {
    throw new Error('useMediaRecorder should be inside a MediaRecorderContextProvider')
  }

  return context
}

export default MediaRecorderProvider
