'use client'

import {createClient, LiveClient, LiveConnectionState, LiveTranscriptionEvents, type LiveSchema} from '@deepgram/sdk'

import {useDeepgramContext} from '@/context/deepgram-context-provider'
import {useDispatch} from 'react-redux'
import { addTranscript } from '@/redux/reducers/transcript-slice'

interface DeepgramType {
  connectToDeepgram: (options: LiveSchema, callback: (connection: LiveClient) => void) => Promise<void>
  disconnectFromDeepgram: () => void
}

export default function useDeepgram(deepgramKey: string): DeepgramType {
  const {
    state: {connection: deepgramConn},
    dispatch
  } = useDeepgramContext()

  const transcriptDispatch = useDispatch()

  const connectToDeepgram = async (options: LiveSchema, callback: (connection: LiveClient) => void) => {
    const deepgram = createClient(deepgramKey)
    const conn = deepgram.listen.live(options)

    let interval: NodeJS.Timeout | null

    conn.addListener(LiveTranscriptionEvents.Open, () => {
      console.log('New deepgram connection initiated: ', conn)
      dispatch({type: 'deepgram/setConn', payload: {connection: conn, connectionState: LiveConnectionState.OPEN}})

      callback(conn)
    })

    conn.addListener(LiveTranscriptionEvents.Close, () => {
      console.log('closing deepgram conn...')
      if (interval) clearInterval(interval)
      dispatch({type: 'deepgram/init'})
    })

    conn.addListener(LiveTranscriptionEvents.Transcript, (data) =>{
      const transcript = data?.channel?.alternatives[0]?.transcript || ''
      transcriptDispatch(addTranscript(transcript))
    })
  }

  const disconnectFromDeepgram = () => {
    if (deepgramConn) {
      deepgramConn.finish()
      dispatch({type: 'deepgram/init'})
    }
  }

  return {connectToDeepgram, disconnectFromDeepgram}
}
