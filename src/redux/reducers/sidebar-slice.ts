import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  open: true
}

const sidebarSlice = createSlice({
  initialState,
  name: 'sidebar',
  reducers: {
    toggle(state) {
      state.open = !state.open
    }
  }
})

export const {toggle} = sidebarSlice.actions
export default sidebarSlice.reducer