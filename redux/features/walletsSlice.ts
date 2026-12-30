import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import {
  mockWalletCurrencies,
  mockWalletFiats,
  mockWalletGtm,
} from "@/lib/mockData";
import type { WalletCurrency } from "@/lib/types";

interface WalletsState {
  currencies: WalletCurrency[];
  fiats: WalletCurrency[];
  gtm: WalletCurrency[];
  isLoading: boolean;
  error: string | null;
}

const initialState: WalletsState = {
  currencies: mockWalletCurrencies,
  fiats: mockWalletFiats,
  gtm: mockWalletGtm,
  isLoading: false,
  error: null,
};

const walletsSlice = createSlice({
  name: "wallets",
  initialState,
  reducers: {
    setCurrencies: (state, action: PayloadAction<WalletCurrency[]>) => {
      state.currencies = action.payload;
    },
    setFiats: (state, action: PayloadAction<WalletCurrency[]>) => {
      state.fiats = action.payload;
    },
    setGtm: (state, action: PayloadAction<WalletCurrency[]>) => {
      state.gtm = action.payload;
    },
  },
});

export const { setCurrencies, setFiats, setGtm } = walletsSlice.actions;

export default walletsSlice.reducer;
