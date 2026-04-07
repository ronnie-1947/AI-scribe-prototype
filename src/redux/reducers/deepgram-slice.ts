import { createSlice } from '@reduxjs/toolkit'

import { LiveClient, LiveConnectionState } from '@deepgram/sdk'

interface StateType {
  connection: LiveClient | null
  connectionState: LiveConnectionState
}

interface Action {
  type: string
  payload: LiveClient
}

const initialState: StateType = {
  connection: null,
  connectionState: LiveConnectionState.CLOSED
}

const deepgramSlice = createSlice({
  initialState,
  name: 'deepgram',
  reducers: {
    openLiveConn(state) {
      state.connectionState = LiveConnectionState.OPEN
    },
    closeLiveConn(state) {
      state.connectionState = LiveConnectionState.CLOSED
    },
    setConn(state, action: Action) {
      state.connection = action?.payload || null
    }
  }
})

export const { openLiveConn, closeLiveConn, setConn } = deepgramSlice.actions
export default deepgramSlice.reducer
