import { createSlice } from '@reduxjs/toolkit'

export enum AppState {
  steady = 'STEADY',
  recording = 'RECORDING'
}

const initialState: { appState: AppState } = {
  appState: AppState.steady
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
    }
  }
})

export const { setToRec, setToSteady } = appSlice.actions
export default appSlice.reducer
