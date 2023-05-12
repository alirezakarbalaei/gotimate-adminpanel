import { createSlice } from '@reduxjs/toolkit';

const walletsSlice = createSlice({
  name: 'wallets',
  initialState: {
    currencies:{},
    fiats:{},
    gtm:{},
    isLoading: false,
    error: null,
  },
  reducers: {
    setCurrencies: (state, action) => {
        state.currencies = action.payload
    },
    setFiats: (state, action) => {
        state.fiats = action.payload
    },
    setGtm: (state, action) => {
        state.gtm = action.payload
    }
  },
 
});

export const {
    setCurrencies,
    setFiats,
    setGtm
} = walletsSlice.actions

export default walletsSlice.reducer;
