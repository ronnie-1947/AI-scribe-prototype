'use client'

import CallAPI from '@/components/auth/callAPI'
import { DeepgramContextProvider } from '@/context/deepgram-context-provider'
import MediaRecorderProvider from '@/context/media-recorder-provider'
import MicrophoneContextProvider from '@/context/microphone-context-provider'
import PopoverContextProvider from '@/context/reset-popover-context'
import store from '@/redux/store'
import { NextUIProvider } from '@nextui-org/system'
import { SessionProvider } from 'next-auth/react'
import { ThemeProvider as NextThemeProvider } from 'next-themes'
import { ThemeProviderProps } from 'next-themes/dist/types'
import React from 'react'
import { Provider as ReduxProvider } from 'react-redux'

interface ProviderProps {
  children: React.ReactNode
}

interface RootProviderProps extends ThemeProviderProps {
  
}

interface MediaProviderProps extends ProviderProps {
  deepgramKey: string
}

function RootProvider({ children }: RootProviderProps) {
  return (
    <SessionProvider>
      <ReduxProvider store={store}>
        <NextThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <NextUIProvider>
            <PopoverContextProvider>
              <CallAPI />
              {children}
            </PopoverContextProvider>
          </NextUIProvider>
        </NextThemeProvider>
      </ReduxProvider>
    </SessionProvider>
  )
}

export function MediaProvider({ children, deepgramKey }: MediaProviderProps) {
  return (
    <MicrophoneContextProvider>
      <DeepgramContextProvider>
        <MediaRecorderProvider deepgramKey={deepgramKey}>{children}</MediaRecorderProvider>
      </DeepgramContextProvider>
    </MicrophoneContextProvider>
  )
}

export default RootProvider
