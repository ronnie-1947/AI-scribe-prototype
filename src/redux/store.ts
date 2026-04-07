import { configureStore } from "@reduxjs/toolkit"
import sidebarSlice from "./reducers/sidebar-slice"
import micSlice from "./reducers/mic-slice"
import transcriptSlice from "./reducers/transcript-slice"
import appSlice from "./reducers/app-slice"

const store = configureStore({
  reducer: {
    sidebar: sidebarSlice,
    mic: micSlice,
    transcript: transcriptSlice,
    app: appSlice
  }
})

export default store


// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch