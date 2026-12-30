import { createSlice } from "@reduxjs/toolkit";
import {
  mockWalletCurrencies,
  mockWalletFiats,
  mockWalletGtm,
} from "@/lib/mockData";

const walletsSlice = createSlice({
  name: "wallets",
  initialState: {
    currencies: mockWalletCurrencies,
    fiats: mockWalletFiats,
    gtm: mockWalletGtm,
    isLoading: false,
    error: null,
  },
  reducers: {
    setCurrencies: (state, action) => {
      state.currencies = action.payload;
    },
    setFiats: (state, action) => {
      state.fiats = action.payload;
    },
    setGtm: (state, action) => {
      state.gtm = action.payload;
    },
  },
});

export const { setCurrencies, setFiats, setGtm } = walletsSlice.actions;

export default walletsSlice.reducer;
