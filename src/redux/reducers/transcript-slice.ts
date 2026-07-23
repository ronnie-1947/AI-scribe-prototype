import { localStorage } from '@/lib/utils'
import { createSlice } from '@reduxjs/toolkit'
import dayjs from 'dayjs'

interface Action {
  type: string
  payload: string
}

export interface TranscriptStateType {
  transcript: {
    timestamp: string
    content: string
  }[]
}

const [_, setLocalVal] = localStorage()

const demoTranscript = [
  {
    timestamp: dayjs().format(),
    content: ""}
]

const initialState: TranscriptStateType = {
  transcript: demoTranscript
}

const transcriptSlice = createSlice({
  initialState,
  name: 'transcript',
  reducers: {
    addTranscript(state, action: Action) {
      if (action.payload.length === 0) return state
      const stateClone = { ...state }
      let prevSpeech = stateClone.transcript[stateClone.transcript.length - 1] || null

      // Declare current time and get time prevEl timestamp
      const currentTime = dayjs().startOf('minute')
      const prevSpeechTime = prevSpeech ? dayjs(prevSpeech.timestamp) : null

      if (!prevSpeech || !currentTime.isSame(prevSpeechTime)) {
        // There is no prev speech or new minute started
        const newSpeech = { timestamp: currentTime.format(), content: action.payload }
        state.transcript = [...stateClone.transcript, newSpeech]
      } else {
        // There is a prevspeech and to be continued there
        const lastEl = stateClone.transcript.pop()
        if (!lastEl) return state
        lastEl.content = prevSpeech.content + ' ' + action.payload
        state.transcript = [...stateClone.transcript, lastEl]
      }

      setLocalVal('transcript', JSON.stringify(state))
    },
    replaceTranscript(state, action: Action) {
      
      let finalTransript
      try {
        finalTransript = JSON.parse(action.payload)
      } catch (e) {
        finalTransript = null
      }

      state.transcript = finalTransript?.transcript || initialState
    },
    clearTranscript(state) {
      state.transcript = initialState.transcript
    }
  }
})

export const { clearTranscript, addTranscript, replaceTranscript } = transcriptSlice.actions
export default transcriptSlice.reducer
