import {combineReducers} from "@reduxjs/toolkit";
import {layoutSlice} from "app/layout";
import {langSlice} from "app/store/slice/lang-slice.ts";
import {appSlice} from "app/store/slice/app-slice.ts";


export const RootReducer = combineReducers({
    layout: layoutSlice.reducer,
    lang: langSlice.reducer,
    app: appSlice.reducer,
})
