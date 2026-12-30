import { configureStore } from "@reduxjs/toolkit";
import blogReducer from "./../slices/blogSlice"

const store = configureStore({
    reducer : {
        blogs : blogReducer
    }
})

export type RootStyle = ReturnType<typeof store.getState>
export default store