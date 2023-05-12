import { configureStore } from '@reduxjs/toolkit'
import recoveryReducer from './features/recoverySlice'
import walletsSlice from './features/walletsSlice'
import { WalletsApi } from './api/WalletsApi'

export const store = configureStore({
    reducer: {
       password: recoveryReducer,
       wallets: walletsSlice,
       [WalletsApi.reducerPath]: WalletsApi.reducer,
    },

    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(WalletsApi.middleware)
})

