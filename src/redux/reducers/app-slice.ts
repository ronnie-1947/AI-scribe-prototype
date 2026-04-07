import { createSlice } from '@reduxjs/toolkit'

export enum AppState {
  steady = 'STEADY',
  recording = 'RECORDING'
}

interface Action {
  type: string
  payload: string
}

const initialState: { appState: AppState; appKey: string | null } = {
  appState: AppState.steady,
  appKey: null
}

const appSlice = createSlice({
  initialState,
  name: 'app',
  reducers: {
    setToSteady(state) {
      state.appState = AppState.steady
    },
    setToRec(state) {
      state.appState = AppState.recording
    },
    setAppKey(state, action:Action){
      state.appKey = action.payload
    }
  }
})

export const { setToRec, setToSteady, setAppKey } = appSlice.actions
export default appSlice.reducer
