import {createSlice, PayloadAction} from "@reduxjs/toolkit";

const initialState = {
    state: {}
}

export const appSlice = createSlice({
    name: 'app',
    initialState,
    reducers: {
        setState: (state:any, action: PayloadAction<any>) => {
            state.state = {...state.state, ...action.payload}
        }
    }
})


export const appStateSelector = (state: RootState) => state.app.state;
export const { setState } = appSlice.actions;
