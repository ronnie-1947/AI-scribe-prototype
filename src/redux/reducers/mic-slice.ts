import { createSlice } from '@reduxjs/toolkit'
import {MicrophoneState} from "@/types/microphone_types";

// LocalType for dispatch action
interface Action {
  type: string
  payload: MicrophoneState
}

const initialState = {
  micStatus: MicrophoneState.NotSetup,
  data: Date.now()
}

const micSlice = createSlice({
  initialState,
  name: 'mic',
  reducers: {
    changeMicStatus(state, action: Action){
      state.micStatus = action.payload
    },
    newAudioData(state){
      state.data = Date.now()
    }
  }
})

export const {changeMicStatus, newAudioData} = micSlice.actions
export default micSlice.reducer
