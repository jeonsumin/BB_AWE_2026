declare global {
    declare type RootState = import('../src/store/store').RootState
    declare type AppDispatch = import('../src/store/store').AppDispatch
}
export {}
