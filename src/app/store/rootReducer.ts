import {combineReducers} from "@reduxjs/toolkit";
import {layoutSlice} from "app/layout";
import {langSlice} from "app/store/slice/lang-slice";
import {appSlice} from "app/store/slice/app-slice";


export const RootReducer = combineReducers({
    layout: layoutSlice.reducer,
    lang: langSlice.reducer,
    app: appSlice.reducer,
})
