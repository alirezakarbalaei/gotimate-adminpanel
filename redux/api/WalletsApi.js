import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/dist/query/react';
import Cookies from 'js-cookie';

export const WalletsApi = createApi({
    reducerPath:'walletsApi',
    baseQuery: fetchBaseQuery({
        baseApiUrl: process.env.baseApiUrl,
        prepareHeaders: (headers) => {
            const token = Cookies.get('access_token');
            if (token) {
              headers.set('Authorization', `Bearer ${token}`);
            }
            return headers;
          },
    }),
    endpoints: (build) => ({
        getWallets: build.query({
            query: () => ({
                method:'POST',
                url: '/financials/wallets/balance',
                body: { type: 'all' },
              }),
        })
    })
})

export const { useGetWalletsQuery } = WalletsApi;